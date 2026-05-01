$ErrorActionPreference = "Stop"
Set-StrictMode -Version Latest

# Clones hydra-synth/hydra next to the LiveCoding folder, installs deps, starts Vite dev server.
# Requires: git, Node.js/npm on PATH; network access to GitHub and npm registry.
# Dev server: Chrome/Chromium + WebGL. Vite prints the local URL (often http://localhost:5173/).

$scriptsDir = $PSScriptRoot
$liveCodingRoot = Split-Path -Parent $scriptsDir
$workspaceParent = Split-Path -Parent $liveCodingRoot
# Use hydra-editor to avoid clashing with a locked or partial "hydra" folder.
$hydraDir = Join-Path -Path $workspaceParent -ChildPath "hydra-editor"
$presetPath = Join-Path -Path $liveCodingRoot -ChildPath "presets\hydra\pulse-reactive.js"

$packageJson = Join-Path -Path $hydraDir -ChildPath "package.json"
if (-not (Test-Path -Path $packageJson)) {
    if (Test-Path -Path $hydraDir) {
        Write-Host "Removing incomplete folder: $hydraDir"
        Remove-Item -LiteralPath $hydraDir -Recurse -Force
    }
    Write-Host "Cloning hydra-synth/hydra into: $hydraDir"
    git clone --depth 1 https://github.com/hydra-synth/hydra.git $hydraDir
} else {
    Write-Host "Hydra repo already present, skipping clone: $hydraDir"
}

if (-not (Test-Path -Path $packageJson)) {
    throw "Hydra clone or checkout failed: missing $packageJson. Check git/GitHub access and retry."
}

Push-Location $hydraDir
try {
    Write-Host "npm install (may take a few minutes)..."
    npm install
    Write-Host ""
    Write-Host "Starting dev server in a new window. When Vite prints a URL, open it in Chrome."
    Write-Host "Preset to paste: $presetPath"
    Start-Process powershell.exe -ArgumentList @(
        "-NoExit",
        "-NoProfile",
        "-ExecutionPolicy", "Bypass",
        "-Command",
        "Set-Location -LiteralPath '$hydraDir'; npm run dev"
    ) | Out-Null
}
finally {
    Pop-Location
}

if (Test-Path -Path $presetPath) {
    Start-Process "explorer.exe" -ArgumentList "/select,`"$presetPath`"" | Out-Null
}
