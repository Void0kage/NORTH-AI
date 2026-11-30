
# ============================================
# NORTH DESKTOP AI
# Core Assistant Engine
# Version: 1.0.0
# ============================================

$Host.UI.RawUI.WindowTitle = "NORTH DESKTOP AI"

$North = @{
    Name = "NORTH"
    Version = "1.0.0"
    Status = "ONLINE"
    Started = Get-Date
}

function Show-Banner {

    Clear-Host

    Write-Host ""
    Write-Host "  N O R T H" -ForegroundColor Cyan
    Write-Host "  DESKTOP INTELLIGENCE SYSTEM" -ForegroundColor DarkCyan
    Write-Host ""
    Write-Host "  Version: $($North.Version)"
    Write-Host "  Status:  $($North.Status)" -ForegroundColor Green
    Write-Host ""
    Write-Host "  ----------------------------------"
    Write-Host "  NORTH CORE INITIALIZED"
    Write-Host "  ----------------------------------"
    Write-Host ""
}

function Get-NorthHelp {

    Write-Host ""
    Write-Host "AVAILABLE COMMANDS" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "  help       - Display commands"
    Write-Host "  time       - Current time"
    Write-Host "  date       - Current date"
    Write-Host "  system     - Computer information"
    Write-Host "  uptime     - NORTH session duration"
    Write-Host "  clear      - Clear terminal"
    Write-Host "  exit       - Shutdown NORTH"
    Write-Host ""
}

function Invoke-NorthCommand {

    param(
        [string]$Command
    )

    switch ($Command.Trim().ToLower()) {

        "help" {
            Get-NorthHelp
        }

        "time" {
            Get-Date -Format "HH:mm:ss"
        }

        "date" {
            Get-Date -Format "dddd, dd MMMM yyyy"
        }

        "system" {
            Get-CimInstance Win32_OperatingSystem |
            Select-Object Caption, Version, OSArchitecture
        }

        "uptime" {
            (Get-Date) - $North.Started
        }

        "clear" {
            Clear-Host
        }

        "exit" {
            $North.Status = "OFFLINE"
            Write-Host "NORTH shutting down..." -ForegroundColor Yellow
            return $false
        }

        default {
            Write-Host "Unknown command. Type 'help'." -ForegroundColor Red
        }
    }

    return $true
}

# STARTUP

Show-Banner

Write-Host "NORTH is ready." -ForegroundColor Green
Write-Host "Type 'help' to view available commands."
Write-Host ""

# MAIN LOOP

$running = $true

while ($running) {

    $inputCommand = Read-Host "NORTH"

    if ([string]::IsNullOrWhiteSpace($inputCommand)) {
        continue
    }

    $result = Invoke-NorthCommand -Command $inputCommand

    if ($result -eq $false) {
        $running = $false
    }
}

Write-Host "NORTH session ended." -ForegroundColor DarkCyan
