# Helper script to run Playwright tests on Windows
# Tries standard npx, falls back to direct node execution if npx is not in PATH

$ErrorActionPreference = "Stop"

Write-Host "Cleaning up previous results..." -ForegroundColor Yellow
Remove-Item -Path "test-results", "playwright-report" -Recurse -Force -ErrorAction SilentlyContinue

Write-Host "Starting Test Execution..." -ForegroundColor Cyan

# Check if npm/npx is available
if (Get-Command "npx.cmd" -ErrorAction SilentlyContinue) {
    Write-Host "Using npx..." -ForegroundColor Green
    npx playwright test $args
} else {
    Write-Host "npx not found in PATH. Attempting direct node execution..." -ForegroundColor Yellow
    
    # Common node paths
    $NodePaths = @(
        "C:\Program Files\nodejs\node.exe",
        "C:\Program Files (x86)\nodejs\node.exe"
    )
    
    $NodeExe = $null
    foreach ($Path in $NodePaths) {
        if (Test-Path $Path) {
            $NodeExe = $Path
            break
        }
    }
    
    if (-not $NodeExe) {
        Write-Error "Node.js executable not found in common locations. Please ensure Node.js is installed."
        exit 1
    }
    
    Write-Host "Found Node at: $NodeExe" -ForegroundColor Green
    
    # Path to Playwright CLI
    $PlaywrightCli = "$PSScriptRoot\node_modules\@playwright\test\cli.js"
    
    if (-not (Test-Path $PlaywrightCli)) {
        Write-Error "Playwright CLI not found at $PlaywrightCli. Run 'npm install' first."
        exit 1
    }
    
    # Run
    & $NodeExe $PlaywrightCli test $args
}
