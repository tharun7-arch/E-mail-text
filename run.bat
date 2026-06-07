@echo off
REM Email Text Cleaner - Windows Startup Script

echo.
echo ====================================
echo   Email Text Cleaner Web Interface
echo ====================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH.
    echo Please install Python from https://www.python.org/downloads/
    pause
    exit /b 1
)

REM Check if requirements are installed
echo Checking dependencies...
pip show Flask >nul 2>&1
if errorlevel 1 (
    echo Installing dependencies...
    pip install -r requirements.txt
    if errorlevel 1 (
        echo ERROR: Failed to install dependencies.
        pause
        exit /b 1
    )
)

echo.
echo Starting Email Text Cleaner...
echo.
echo Web interface will open at: http://localhost:5000
echo.
echo Press Ctrl+C to stop the server.
echo.

REM Run the Flask app
python app.py

pause
