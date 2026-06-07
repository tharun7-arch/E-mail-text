## Quick Start Guide

Get the Email Text Cleaner web interface running in 2 minutes!

### Prerequisites
- Python 3.8 or higher
- 50MB free disk space

### Installation (One-time Setup)

#### Windows
1. Open Command Prompt
2. Navigate to the project folder
3. Run:
```bash
pip install -r requirements.txt
```

#### macOS/Linux
1. Open Terminal
2. Navigate to the project folder
3. Run:
```bash
pip3 install -r requirements.txt
```

### Running the Application

#### Windows
Double-click: `run.bat`

Or run from Command Prompt:
```bash
python app.py
```

#### macOS/Linux
Run from Terminal:
```bash
chmod +x run.sh
./run.sh
```

Or:
```bash
python3 app.py
```

### Access the Web Interface

Once the server is running, open your browser and go to:
```
http://localhost:5000
```

You should see the Email Text Cleaner interface.

### Using the Interface

1. **Paste Text**: Copy email text into the text area
2. **Or Upload File**: Click the upload tab and drag a file
3. **Select Options**: Choose what to remove (headers, URLs, emails, etc.)
4. **Click "Clean Text"**: Process your email
5. **Download or Copy**: Save the cleaned text or copy to clipboard

### Common Tasks

**Clean a file from terminal:**
```bash
python cli.py myemail.txt -o cleaned.txt
```

**Use in Python code:**
```python
from email_cleaner import EmailTextCleaner

cleaner = EmailTextCleaner()
result = cleaner.clean("Your email text here...")
print(result)
```

**Run tests:**
```bash
python test_email_cleaner.py
```

### Stopping the Server

Press `Ctrl+C` in the terminal/command prompt where the server is running.

### Help & Troubleshooting

**Port already in use?**
Edit `app.py` line 95 and change `port=5000` to another number like `port=8000`

**Python not found?**
Make sure Python is installed: https://www.python.org/downloads/

**Need more details?**
See CONFIGURATION.md or WEB_INTERFACE_GUIDE.md

### File Structure

```
Email text editer/
├── app.py                  ← Flask web app
├── email_cleaner.py        ← Cleaning engine
├── cli.py                  ← Command-line tool
├── run.bat                 ← Windows launcher
├── run.sh                  ← Mac/Linux launcher
├── requirements.txt        ← Python packages
├── templates/index.html    ← Web interface
└── static/                 ← CSS & JavaScript
```

### Next Steps

- Check [README.md](README.md) for full documentation
- See [WEB_INTERFACE_GUIDE.md](WEB_INTERFACE_GUIDE.md) for advanced features
- Review [CONFIGURATION.md](CONFIGURATION.md) for setup options
- Look at [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) for architecture details

Enjoy cleaning your emails! ✨
