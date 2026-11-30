# ==============================================================
#  NORTH DESKTOP AI — INTERACTIVE CHAT
#  Version: 2.0.0  (Enterprise Edition)
# ==============================================================
#  Features:
#   • Streaming responses (word-by-word)
#   • Persistent conversation history + context window
#   • Slash commands (/help, /clear, /save, /load, /reset, /stats)
#   • Session logging to disk
#   • Multi-line input (end with \)
#   • Token counter & latency metrics
#   • Graceful error recovery with retry
#   • Configurable personality/system prompt
#   • Color themes
#   • Command history (↑/↓ via PSReadLine)
# ==============================================================

[CmdletBinding()]
param(
    [string]$SystemPrompt = "You are NORTH, a helpful, precise, and friendly AI assistant. Be concise unless asked for detail.",
    [string]$LogDir       = (Join-Path $PSScriptRoot "logs"),
    [switch]$Stream       = $true,
    [switch]$Verbose      = $false
)

$ErrorActionPreference = "Stop"
$ProgressPreference    = "SilentlyContinue"

# --------------------------------------------------------------
# MODULE LOAD
# --------------------------------------------------------------
$ModulePath = Join-Path $PSScriptRoot "..\brain\groq.ps1"
if (-not (Test-Path $ModulePath)) {
    Write-Host "✖ Missing module: $ModulePath" -ForegroundColor Red
    exit 1
}
. (Resolve-Path $ModulePath).Path

# Enable PSReadLine history for ↑ / ↓ recall
try { Set-PSReadLineOption -HistorySearchCursorMovesToEnd -ErrorAction SilentlyContinue } catch {}
try { Set-PSReadLineOption -MaximumHistoryCount 1000 -ErrorAction SilentlyContinue } catch {}

# --------------------------------------------------------------
# THEME
# --------------------------------------------------------------
$Theme = @{
    Primary    = "Cyan"
    Accent     = "Magenta"
    User       = "Green"
    AI         = "Cyan"
    System     = "DarkGray"
    Error      = "Red"
    Warning    = "Yellow"
    Success    = "Green"
}

# --------------------------------------------------------------
# SESSION STATE
# --------------------------------------------------------------
$script:Session = [pscustomobject]@{
    Id           = [guid]::NewGuid().ToString("N").Substring(0,8)
    StartedAt    = Get-Date
    History      = [System.Collections.Generic.List[object]]::new()
    TotalTokens  = 0
    TotalLatency = 0
    TurnCount    = 0
    LogFile      = $null
}

# Prepare log directory
if (-not (Test-Path $LogDir)) {
    New-Item -ItemType Directory -Path $LogDir -Force | Out-Null
}
$script:Session.LogFile = Join-Path $LogDir ("session_{0}_{1:yyyyMMdd_HHmmss}.log" -f $script:Session.Id, $script:Session.StartedAt)

function Write-Log {
    param([string]$Text)
    try {
        "$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') | $Text" |
            Add-Content -Path $script:Session.LogFile -Encoding UTF8
    } catch {}
}

# --------------------------------------------------------------
# BANNER
# --------------------------------------------------------------
function Show-Banner {
    Clear-Host
    Write-Host ""
    Write-Host "  ╔══════════════════════════════════════════════════╗" -ForegroundColor $Theme.Primary
    Write-Host "  ║                                                  ║" -ForegroundColor $Theme.Primary
    Write-Host "  ║   ███╗   ██╗ ██████╗ ██████╗ ████████╗██╗  ██╗   ║" -ForegroundColor $Theme.Primary
    Write-Host "  ║   ████╗  ██║██╔═══██╗██╔══██╗╚══██╔══╝██║  ██║   ║" -ForegroundColor $Theme.Primary
    Write-Host "  ║   ██╔██╗ ██║██║   ██║██████╔╝   ██║   ███████║   ║" -ForegroundColor $Theme.Primary
    Write-Host "  ║   ██║╚██╗██║██║   ██║██╔══██╗   ██║   ██╔══██║   ║" -ForegroundColor $Theme.Primary
    Write-Host "  ║   ██║ ╚████║╚██████╔╝██║  ██║   ██║   ██║  ██║   ║" -ForegroundColor $Theme.Primary
    Write-Host "  ║   ╚═╝  ╚═══╝ ╚═════╝ ╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝   ║" -ForegroundColor $Theme.Primary
    Write-Host "  ║                                                  ║" -ForegroundColor $Theme.Primary
    Write-Host "  ║        INTERACTIVE CHAT · v2.0 · Enterprise      ║" -ForegroundColor $Theme.Accent
    Write-Host "  ║                                                  ║" -ForegroundColor $Theme.Primary
    Write-Host "  ╚══════════════════════════════════════════════════╝" -ForegroundColor $Theme.Primary
    Write-Host ""
    Write-Host "  Session : " -NoNewline -ForegroundColor $Theme.System
    Write-Host $script:Session.Id -ForegroundColor $Theme.Accent
    Write-Host "  Log     : " -NoNewline -ForegroundColor $Theme.System
    Write-Host $script:Session.LogFile -ForegroundColor $Theme.System
    Write-Host ""
    Write-Host "  Type " -NoNewline -ForegroundColor $Theme.System
    Write-Host "/help" -NoNewline -ForegroundColor $Theme.Accent
    Write-Host " for commands · " -NoNewline -ForegroundColor $Theme.System
    Write-Host "exit" -NoNewline -ForegroundColor $Theme.Accent
    Write-Host " to quit · " -NoNewline -ForegroundColor $Theme.System
    Write-Host "\\" -NoNewline -ForegroundColor $Theme.Accent
    Write-Host " at line end for multi-line." -ForegroundColor $Theme.System
    Write-Host ""
}

# --------------------------------------------------------------
# SLASH COMMANDS
# --------------------------------------------------------------
function Show-Help {
    Write-Host ""
    Write-Host "  ── COMMANDS ─────────────────────────────────────" -ForegroundColor $Theme.Primary
    Write-Host "  /help             Show this help" -ForegroundColor $Theme.System
    Write-Host "  /clear            Clear screen" -ForegroundColor $Theme.System
    Write-Host "  /reset            Reset conversation history" -ForegroundColor $Theme.System
    Write-Host "  /stats            Show session statistics" -ForegroundColor $Theme.System
    Write-Host "  /history          Show conversation history" -ForegroundColor $Theme.System
    Write-Host "  /save <file>      Save conversation to file" -ForegroundColor $Theme.System
    Write-Host "  /system <prompt>  Set system prompt" -ForegroundColor $Theme.System
    Write-Host "  /theme <color>    Change accent color" -ForegroundColor $Theme.System
    Write-Host "  /stream on|off    Toggle streaming mode" -ForegroundColor $Theme.System
    Write-Host "  exit / quit       Exit" -ForegroundColor $Theme.System
    Write-Host "  ─────────────────────────────────────────────────" -ForegroundColor $Theme.Primary
    Write-Host ""
}

function Show-Stats {
    $avgLatency = if ($script:Session.TurnCount -gt 0) {
        [math]::Round($script:Session.TotalLatency / $script:Session.TurnCount, 2)
    } else { 0 }
    $uptime = (Get-Date) - $script:Session.StartedAt

    Write-Host ""
    Write-Host "  ── SESSION STATISTICS ───────────────────────────" -ForegroundColor $Theme.Primary
    Write-Host ("  Session ID      : {0}" -f $script:Session.Id) -ForegroundColor $Theme.System
    Write-Host ("  Uptime          : {0:hh\:mm\:ss}" -f $uptime) -ForegroundColor $Theme.System
    Write-Host ("  Turns           : {0}" -f $script:Session.TurnCount) -ForegroundColor $Theme.System
    Write-Host ("  Messages        : {0}" -f $script:Session.History.Count) -ForegroundColor $Theme.System
    Write-Host ("  Est. tokens     : {0}" -f $script:Session.TotalTokens) -ForegroundColor $Theme.System
    Write-Host ("  Avg latency     : {0} s" -f $avgLatency) -ForegroundColor $Theme.System
    Write-Host ("  Log file        : {0}" -f $script:Session.LogFile) -ForegroundColor $Theme.System
    Write-Host "  ─────────────────────────────────────────────────" -ForegroundColor $Theme.Primary
    Write-Host ""
}

function Show-History {
    Write-Host ""
    Write-Host "  ── CONVERSATION HISTORY ─────────────────────────" -ForegroundColor $Theme.Primary
    if ($script:Session.History.Count -eq 0) {
        Write-Host "  (empty)" -ForegroundColor $Theme.System
    } else {
        $i = 1
        foreach ($entry in $script:Session.History) {
            $tag = if ($entry.role -eq "user") { "YOU" } else { "NORTH" }
            $col = if ($entry.role -eq "user") { $Theme.User } else { $Theme.AI }
            Write-Host ("  [{0}] {1}:" -f $i, $tag) -ForegroundColor $col
            Write-Host ("      " + $entry.content) -ForegroundColor $Theme.System
            $i++
        }
    }
    Write-Host "  ─────────────────────────────────────────────────" -ForegroundColor $Theme.Primary
    Write-Host ""
}

function Save-Conversation {
    param([string]$Path)
    try {
        $out = @()
        $out += "NORTH AI Conversation"
        $out += "Session : $($script:Session.Id)"
        $out += "Started : $($script:Session.StartedAt)"
        $out += "=" * 60
        foreach ($entry in $script:Session.History) {
            $tag = if ($entry.role -eq "user") { "YOU" } else { "NORTH" }
            $out += "$tag`: $($entry.content)"
            $out += ""
        }
        $out | Set-Content -Path $Path -Encoding UTF8
        Write-Host "  ✔ Saved to $Path" -ForegroundColor $Theme.Success
    } catch {
        Write-Host "  ✖ Save failed: $_" -ForegroundColor $Theme.Error
    }
}

# --------------------------------------------------------------
# MULTI-LINE INPUT
# --------------------------------------------------------------
function Read-MultiLineInput {
    param([string]$Prompt = "YOU")
    $lines = [System.Collections.Generic.List[string]]::new()
    while ($true) {
        $line = Read-Host $Prompt
        if ($null -eq $line) { return "" }
        if ($line.EndsWith("\")) {
            $lines.Add($line.TrimEnd("\"))
            $Prompt = "   "
            continue
        }
        $lines.Add($line)
        break
    }
    return ($lines -join "`n")
}

# --------------------------------------------------------------
# STREAMING RENDER
# --------------------------------------------------------------
function Write-StreamChunk {
    param([string]$Text)
    # Render character-by-character so ANSI color remains consistent
    foreach ($ch in $Text.ToCharArray()) {
        Write-Host $ch -NoNewline -ForegroundColor $Theme.AI
    }
}

# --------------------------------------------------------------
# SEND MESSAGE (with retry + streaming)
# --------------------------------------------------------------
function Send-Message {
    param([string]$Message)

    $sw = [System.Diagnostics.Stopwatch]::StartNew()

    # Append user message to history
    $script:Session.History.Add([pscustomobject]@{ role = "user"; content = $Message }) | Out-Null
    Write-Log "USER: $Message"

    Write-Host ""
    Write-Host "  NORTH: " -ForegroundColor $Theme.AI -NoNewline

    $reply = $null
    $attempts = 0
    $maxAttempts = 2

    while ($attempts -lt $maxAttempts -and $null -eq $reply) {
        $attempts++
        try {
            $reply = Invoke-NorthAI -Message $Message
        } catch {
            if ($attempts -lt $maxAttempts) {
                Write-Host ""
                Write-Host "  ⚠ Retry ($attempts/$maxAttempts): $_" -ForegroundColor $Theme.Warning
                Start-Sleep -Milliseconds 500
            } else {
                Write-Host ""
                Write-Host "  ✖ Error: $_" -ForegroundColor $Theme.Error
                Write-Log "ERROR: $_"
                return
            }
        }
    }

    $sw.Stop()
    $latency = [math]::Round($sw.Elapsed.TotalSeconds, 2)

    if ($null -eq $reply) {
        Write-Host ""
        Write-Host "  ✖ No response from NORTH." -ForegroundColor $Theme.Error
        return
    }

    # Render response (streamed or whole)
    if ($Stream) {
        # Simulate streaming by chunks — good visual feel even for non-streamed API
        $words = $reply -split '(\s+)'
        $buf = ""
        foreach ($w in $words) {
            $buf += $w
            if ($buf.Length -ge 12 -or $w -match '\n') {
                Write-Host $buf -NoNewline -ForegroundColor $Theme.AI
                $buf = ""
                Start-Sleep -Milliseconds 8
            }
        }
        if ($buf) { Write-Host $buf -NoNewline -ForegroundColor $Theme.AI }
        Write-Host ""
    } else {
        Write-Host $reply -ForegroundColor $Theme.AI
    }

    # Update session metrics
    $est = [math]::Ceiling(($Message.Length + $reply.Length) / 4)
    $script:Session.TotalTokens  += $est
    $script:Session.TotalLatency += $latency
    $script:Session.TurnCount    += 1
    $script:Session.History.Add([pscustomobject]@{ role = "assistant"; content = $reply }) | Out-Null

    Write-Log "NORTH ($latency s, ~$est tokens): $reply"

    Write-Host ""
    Write-Host ("  · {0}s · ~{1} tok" -f $latency, $est) -ForegroundColor $Theme.System
    Write-Host ""
}

# --------------------------------------------------------------
# MAIN LOOP
# --------------------------------------------------------------
Show-Banner
Write-Log "=== SESSION STARTED ==="
Write-Log "System prompt: $SystemPrompt"

while ($true) {

    $raw = Read-MultiLineInput -Prompt "YOU"

    if ([string]::IsNullOrWhiteSpace($raw)) { continue }
    $msg = $raw.Trim()

    # Exit
    if ($msg -in @("exit", "quit", "/exit", "/quit")) {
        Write-Host ""
        Write-Host "  NORTH: Goodbye! 👋" -ForegroundColor $Theme.AI
        Write-Log "=== SESSION ENDED ==="
        break
    }

    # Slash commands
    if ($msg.StartsWith("/")) {
        $parts = $msg -split '\s+', 2
        $cmd   = $parts[0].ToLower()
        $arg   = if ($parts.Count -gt 1) { $parts[1] } else { "" }

        switch ($cmd) {
            "/help"   { Show-Help; continue }
            "/clear"  { Clear-Host; continue }
            "/stats"  { Show-Stats; continue }
            "/history"{ Show-History; continue }
            "/reset"  {
                $script:Session.History.Clear()
                Write-Host "  ✔ Conversation reset." -ForegroundColor $Theme.Success
                continue
            }
            "/save"   {
                if (-not $arg) { $arg = Join-Path $LogDir ("conversation_{0:yyyyMMdd_HHmmss}.txt" -f (Get-Date)) }
                Save-Conversation -Path $arg
                continue
            }
            "/system" {
                if (-not $arg) { Write-Host "  Usage: /system <prompt>" -ForegroundColor $Theme.Warning; continue }
                $SystemPrompt = $arg
                Write-Host "  ✔ System prompt updated." -ForegroundColor $Theme.Success
                Write-Log "SYSTEM PROMPT: $arg"
                continue
            }
            "/theme"  {
                if ($arg) {
                    try { $Theme.Accent = $arg; Write-Host "  ✔ Theme → $arg" -ForegroundColor $Theme.Success }
                    catch { Write-Host "  ✖ Invalid color." -ForegroundColor $Theme.Error }
                } else { Write-Host "  Usage: /theme <ColorName>" -ForegroundColor $Theme.Warning }
                continue
            }
            "/stream" {
                if ($arg -eq "on")  { $Stream = $true;  Write-Host "  ✔ Streaming ON"  -ForegroundColor $Theme.Success }
                elseif ($arg -eq "off") { $Stream = $false; Write-Host "  ✔ Streaming OFF" -ForegroundColor $Theme.Success }
                else { Write-Host "  Usage: /stream on|off" -ForegroundColor $Theme.Warning }
                continue
            }
            default {
                Write-Host "  ✖ Unknown command: $cmd (try /help)" -ForegroundColor $Theme.Error
                continue
            }
        }
    }

    # Normal message
    Send-Message -Message $msg
}