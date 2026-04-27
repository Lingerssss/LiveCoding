$ErrorActionPreference = "Stop"
Set-StrictMode -Version Latest

function Test-Prerequisite([string]$Name, [string]$CommandOrPath) {
    if ([string]::IsNullOrWhiteSpace($CommandOrPath)) {
        return $false
    }

    if ($CommandOrPath -match '^https?://') {
        return $true
    }

    if (Test-Path -Path $CommandOrPath) {
        return $true
    }

    return $null -ne (Get-Command $CommandOrPath -ErrorAction SilentlyContinue)
}

function Open-WebRoute([string]$Url, [string]$PresetPath) {
    Start-Process $Url | Out-Null
    if (Test-Path -Path $PresetPath) {
        Start-Process "explorer.exe" -ArgumentList "/select,`"$PresetPath`"" | Out-Null
    }
}

function Start-HydraTrial() {
    $projectRoot = Split-Path -Parent $PSScriptRoot
    $presetPath = Join-Path -Path $projectRoot -ChildPath "presets\hydra\pulse-reactive.js"
    $routeUrl = "https://hydra.ojack.xyz/"

    if (-not (Test-Prerequisite -Name "Hydra preset" -CommandOrPath $presetPath)) {
        throw "Preset file not found: $presetPath"
    }

    Open-WebRoute -Url $routeUrl -PresetPath $presetPath
    Write-Output "Opened Hydra route."
    Write-Output "Preset: $presetPath"
    Write-Output "Next: paste preset into Hydra and sync with the Strudel runbook."
}

Start-HydraTrial
