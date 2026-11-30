# ============================================
# NORTH DESKTOP AI
# GROQ AI CONNECTION MODULE
# Version: 1.0.0
# ============================================

function Invoke-NorthAI {

    param(
        [Parameter(Mandatory = $true)]
        [string]$Message
    )

    $ApiKey = $env:NORTH_GROQ_API_KEY

    if ([string]::IsNullOrWhiteSpace($ApiKey)) {
        Write-Host "ERROR: Groq API key not found." -ForegroundColor Red
        return
    }

    $Headers = @{
        Authorization = "Bearer $ApiKey"
        "Content-Type" = "application/json"
    }

    $Body = @{
        model = "openai/gpt-oss-120b"
        messages = @(
            @{
                role = "system"
                content = "You are NORTH, a helpful Windows desktop AI assistant. Be intelligent, clear, and professional."
            },
            @{
                role = "user"
                content = $Message
            }
        )
        temperature = 0.7
        max_tokens = 1024
    } | ConvertTo-Json -Depth 10

    try {

        $Response = Invoke-RestMethod `
            -Uri "https://api.groq.com/openai/v1/chat/completions" `
            -Method Post `
            -Headers $Headers `
            -Body $Body `
            -TimeoutSec 60

        return $Response.choices[0].message.content

    }
    catch {

        Write-Host "NORTH AI CONNECTION ERROR:" -ForegroundColor Red
        Write-Host $_.Exception.Message -ForegroundColor Yellow

    }
}