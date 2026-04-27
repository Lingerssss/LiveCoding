$ErrorActionPreference = "Stop"
Set-StrictMode -Version Latest

function Test-Prerequisite([string]$Name, [string]$CommandOrPath) {
    if ([string]::IsNullOrWhiteSpace($CommandOrPath)) {
        return $false
    }

    if (Test-Path -Path $CommandOrPath) {
        return $true
    }

    return $null -ne (Get-Command $CommandOrPath -ErrorAction SilentlyContinue)
}

function Open-DesktopRoute([string]$AppPath, [string]$PresetPath) {
    Start-Process $AppPath | Out-Null
    if (Test-Path -Path $PresetPath) {
        Start-Process "explorer.exe" -ArgumentList "/select,`"$PresetPath`"" | Out-Null
    }
}

function Resolve-SonicPiPath() {
    $candidates = @(
        (Join-Path -Path $env:ProgramFiles -ChildPath "Sonic Pi\sonic-pi.exe"),
        (Join-Path -Path ${env:ProgramFiles(x86)} -ChildPath "Sonic Pi\sonic-pi.exe"),
        (Join-Path -Path $env:LOCALAPPDATA -ChildPath "Programs\Sonic Pi\sonic-pi.exe")
    ) | Where-Object { $_ }

    foreach ($candidate in $candidates) {
        if (Test-Path -Path $candidate) {
            return $candidate
        }
    }

    $command = Get-Command "sonic-pi" -ErrorAction SilentlyContinue
    if ($null -ne $command) {
        return $command.Source
    }

    return $null
}

function Start-SonicPiTrial() {
    $projectRoot = Split-Path -Parent $PSScriptRoot
    $presetPath = Join-Path -Path $projectRoot -ChildPath "presets\sonic-pi\intro-groove.rb"
    $appPath = Resolve-SonicPiPath

    if (-not (Test-Prerequisite -Name "Sonic Pi preset" -CommandOrPath $presetPath)) {
        throw "Preset file not found: $presetPath"
    }

    if (-not (Test-Prerequisite -Name "Sonic Pi" -CommandOrPath $appPath)) {
        Write-Output "Sonic Pi not found."
        Write-Output "Preset: $presetPath"
        exit 1
    }

    Open-DesktopRoute -AppPath $appPath -PresetPath $presetPath
    Write-Output "Opened Sonic Pi route."
    Write-Output "App: $appPath"
    Write-Output "Preset: $presetPath"
}

Start-SonicPiTrial
