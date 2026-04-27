param(
    [Parameter(Mandatory = $true)]
    [string]$RouteId,
    [Parameter(Mandatory = $true)]
    [int]$MusicImpact,
    [Parameter(Mandatory = $true)]
    [int]$VisualImpact,
    [Parameter(Mandatory = $true)]
    [int]$CodingPresence,
    [Parameter(Mandatory = $true)]
    [int]$RecoveryEase,
    [Parameter(Mandatory = $false)]
    [int]$SetupFriction = 3,
    [Parameter(Mandatory = $false)]
    [string]$Notes = "",
    [Parameter(Mandatory = $false)]
    [string]$BlockedBy = ""
)

$ErrorActionPreference = "Stop"
Set-StrictMode -Version Latest

function Save-TrialScore(
    [string]$RouteId,
    [int]$MusicImpact,
    [int]$VisualImpact,
    [int]$CodingPresence,
    [int]$RecoveryEase,
    [int]$SetupFriction,
    [string]$Notes,
    [string]$BlockedBy
) {
    $projectRoot = Split-Path -Parent $PSScriptRoot
    $resultsDir = Join-Path -Path $projectRoot -ChildPath "trial-results"

    if (-not (Test-Path -Path $resultsDir)) {
        New-Item -ItemType Directory -Path $resultsDir -Force | Out-Null
    }

    $payload = [ordered]@{
        routeId = $RouteId
        runAt = Get-Date -Format "yyyy-MM-dd_HH:mm:ss"
        musicImpact = $MusicImpact
        visualImpact = $VisualImpact
        codingPresence = $CodingPresence
        recoveryEase = $RecoveryEase
        setupFriction = $SetupFriction
        notes = $Notes
        blockedBy = $BlockedBy
    }

    $timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
    $outFile = Join-Path -Path $resultsDir -ChildPath "$RouteId-$timestamp.json"
    $payload | ConvertTo-Json -Depth 4 | Set-Content -Path $outFile -Encoding UTF8
    return $outFile
}

$savedPath = Save-TrialScore `
    -RouteId $RouteId `
    -MusicImpact $MusicImpact `
    -VisualImpact $VisualImpact `
    -CodingPresence $CodingPresence `
    -RecoveryEase $RecoveryEase `
    -SetupFriction $SetupFriction `
    -Notes $Notes `
    -BlockedBy $BlockedBy

Write-Output "Saved trial score: $savedPath"
