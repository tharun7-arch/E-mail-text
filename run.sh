#!/bin/bash
# Email Text Cleaner - Linux/Mac Startup Script

echo ""
echo "===================================="
echo "  Email Text Cleaner Web Interface"
echo "===================================="
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null
then
    echo "ERROR: Python 3 is not installed."
    echo "Please install Python from https://www.python.org/downloads/"
    exit 1
fi

# Check if requirements are installed
echo "Checking dependencies..."
pip3 show Flask > /dev/null 2>&1
if [ $? -ne 0 ]; then
    echo "Installing dependencies..."
    pip3 install -r requirements.txt
    if [ $? -ne 0 ]; then
        echo "ERROR: Failed to install dependencies."
        exit 1
    fi
fi

echo ""
echo "Starting Email Text Cleaner..."
echo ""
echo "Web interface will open at: http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop the server."
echo ""

# Run the Flask app
python3 app.py
