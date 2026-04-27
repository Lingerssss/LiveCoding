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

function Start-StrudelTrial() {
    $projectRoot = Split-Path -Parent $PSScriptRoot
    $presetPath = Join-Path -Path $projectRoot -ChildPath "presets\strudel\intro-groove.js"
    $routeUrl = "https://strudel.cc/"

    if (-not (Test-Prerequisite -Name "Strudel preset" -CommandOrPath $presetPath)) {
        throw "Preset file not found: $presetPath"
    }

    Open-WebRoute -Url $routeUrl -PresetPath $presetPath
    Write-Output "Opened Strudel route."
    Write-Output "Preset: $presetPath"
    Write-Output "Next: paste preset into the browser and follow docs\trial-runbook.md"
}

Start-StrudelTrial
