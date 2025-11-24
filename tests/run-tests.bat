@echo off
echo ====================================
echo Todo App - MCP Browser Test Runner
echo ====================================
echo.

echo Checking if application is running...
curl -s http://localhost:3000 > nul 2>&1
if errorlevel 1 (
    echo.
    echo ERROR: Application is not running!
    echo.
    echo Please start the application first:
    echo   cd C:\Users\msdee\RiderProjects\TodoApp
    echo   docker-compose up
    echo.
    pause
    exit /b 1
)

echo Application is running!
echo.
echo ====================================
echo Running Playwright Tests
echo ====================================
echo.

cd /d "%~dp0"

if not exist node_modules (
    echo Installing dependencies...
    call npm install
    echo.
    echo Installing Playwright browsers...
    call npx playwright install
    echo.
)

echo.
echo Select test mode:
echo 1. Run all tests (headless)
echo 2. Run tests with UI mode (interactive)
echo 3. Run tests in headed mode (visible browser)
echo 4. Debug mode
echo 5. View last test report
echo.

set /p choice="Enter your choice (1-5): "

if "%choice%"=="1" (
    echo Running tests in headless mode...
    call npm test
) else if "%choice%"=="2" (
    echo Starting UI mode...
    call npm run test:ui
) else if "%choice%"=="3" (
    echo Running in headed mode...
    call npm run test:headed
) else if "%choice%"=="4" (
    echo Starting debug mode...
    call npm run test:debug
) else if "%choice%"=="5" (
    echo Opening test report...
    call npm run report
) else (
    echo Invalid choice!
    pause
    exit /b 1
)

echo.
echo ====================================
echo Test execution completed!
echo ====================================
pause
