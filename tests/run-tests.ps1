#!/usr/bin/env pwsh

Write-Host "====================================" -ForegroundColor Cyan
Write-Host "Todo App - MCP Browser Test Runner" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Checking if application is running..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000" -TimeoutSec 5 -UseBasicParsing
    Write-Host "✓ Application is running!" -ForegroundColor Green
} catch {
    Write-Host ""
    Write-Host "ERROR: Application is not running!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please start the application first:" -ForegroundColor Yellow
    Write-Host "  cd C:\Users\msdee\RiderProjects\TodoApp" -ForegroundColor White
    Write-Host "  docker-compose up" -ForegroundColor White
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "====================================" -ForegroundColor Cyan
Write-Host "Running Playwright Tests" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan
Write-Host ""

Set-Location $PSScriptRoot

if (-not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    npm install
    Write-Host ""
    Write-Host "Installing Playwright browsers..." -ForegroundColor Yellow
    npx playwright install
    Write-Host ""
}

Write-Host "Select test mode:" -ForegroundColor Cyan
Write-Host "1. Run all tests (headless)" -ForegroundColor White
Write-Host "2. Run tests with UI mode (interactive)" -ForegroundColor White
Write-Host "3. Run tests in headed mode (visible browser)" -ForegroundColor White
Write-Host "4. Debug mode" -ForegroundColor White
Write-Host "5. View last test report" -ForegroundColor White
Write-Host ""

$choice = Read-Host "Enter your choice (1-5)"

switch ($choice) {
    "1" {
        Write-Host "Running tests in headless mode..." -ForegroundColor Yellow
        npm test
    }
    "2" {
        Write-Host "Starting UI mode..." -ForegroundColor Yellow
        npm run test:ui
    }
    "3" {
        Write-Host "Running in headed mode..." -ForegroundColor Yellow
        npm run test:headed
    }
    "4" {
        Write-Host "Starting debug mode..." -ForegroundColor Yellow
        npm run test:debug
    }
    "5" {
        Write-Host "Opening test report..." -ForegroundColor Yellow
        npm run report
    }
    default {
        Write-Host "Invalid choice!" -ForegroundColor Red
        Read-Host "Press Enter to exit"
        exit 1
    }
}

Write-Host ""
Write-Host "====================================" -ForegroundColor Cyan
Write-Host "Test execution completed!" -ForegroundColor Green
Write-Host "====================================" -ForegroundColor Cyan
Read-Host "Press Enter to exit"
