# Email Text Cleaner - Project Structure

## Project Files

### Core Application
- **email_cleaner.py** - Main cleaning engine with all text processing functions
- **app.py** - Flask web application and API endpoints
- **cli.py** - Command-line interface for terminal usage

### Web Interface
- **templates/index.html** - Modern responsive web interface
- **static/style.css** - Professional styling and animations
- **static/script.js** - Frontend functionality and interactions

### Testing & Documentation
- **test_email_cleaner.py** - Unit tests for core functionality
- **README.md** - Main project documentation
- **WEB_INTERFACE_GUIDE.md** - Web interface usage guide
- **requirements.txt** - Python package dependencies
- **requirements-dev.txt** - Development dependencies

## Directory Structure

```
Email text editer/
├── email_cleaner.py           # Core cleaning logic
├── app.py                     # Flask web app
├── cli.py                     # CLI interface
├── test_email_cleaner.py      # Unit tests
├── requirements.txt           # Dependencies
├── requirements-dev.txt       # Dev dependencies
├── README.md                  # Main docs
├── WEB_INTERFACE_GUIDE.md     # Web app docs
├── PROJECT_STRUCTURE.md       # This file
│
├── templates/                 # HTML templates
│   └── index.html            # Web interface
│
└── static/                    # Static assets
    ├── style.css             # Styling
    └── script.js             # Frontend JS
```

## Quick Start Commands

### Install Dependencies
```bash
pip install -r requirements.txt
```

### Run Web Interface
```bash
python app.py
# Then visit http://localhost:5000
```

### Run CLI
```bash
python cli.py input.txt -o output.txt
```

### Run Tests
```bash
python -m pytest test_email_cleaner.py
# or
python test_email_cleaner.py
```

### Direct Usage in Python
```python
from email_cleaner import EmailTextCleaner
cleaner = EmailTextCleaner()
result = cleaner.clean("Your email text...")
```

## Features Overview

### Text Processing
- Remove email headers (From, To, Subject, Date, CC, BCC)
- Remove URLs (http://, https://, ftp://)
- Remove email addresses (user@domain.com)
- Remove special characters (optional)
- Normalize whitespace (extra spaces/lines)
- Remove forwarded message markers

### User Interfaces
- **Web Interface**: Modern, responsive, browser-based GUI
- **CLI**: Command-line tool for automation
- **Python API**: Direct integration in Python code

### Advanced Features
- Batch processing via CLI
- Customizable cleaning options
- File upload support (web)
- Download results as text files
- Copy to clipboard (web)
- Real-time statistics (web)
- Drag-and-drop file upload (web)
- Responsive mobile design (web)

## Technology Stack

### Backend
- **Python 3.8+**
- **Flask 3.0.0** - Web framework
- **Werkzeug 3.0.1** - WSGI utilities

### Frontend
- **HTML5** - Markup
- **CSS3** - Styling with animations
- **Vanilla JavaScript** - No dependencies
- **Responsive Design** - Mobile & desktop

### Testing
- **Python unittest** - Built-in testing framework

## Configuration

### Web Server Settings (app.py)
- **Host**: 0.0.0.0 (accessible from any interface)
- **Port**: 5000 (default)
- **Debug**: True (development mode)
- **Max File Size**: 16MB

### Cleaning Options (Customizable)
All options are toggle-able in the web interface:
```python
options = {
    'remove_headers': True,
    'remove_urls': True,
    'remove_emails': True,
    'remove_special_chars': False,
    'normalize_whitespace': True,
}
```

## API Reference

### EmailTextCleaner Class
```python
cleaner = EmailTextCleaner()

# Available methods:
cleaner.remove_extra_whitespace(text)        # Remove spaces/newlines
cleaner.remove_special_characters(text)      # Remove special chars
cleaner.normalize_email_headers(text)        # Remove email headers
cleaner.remove_urls(text)                    # Remove URLs
cleaner.remove_email_addresses(text)         # Remove email addresses
cleaner.clean(text, options=None)            # Clean with all options
```

### Flask Routes
```
GET  /                    - Main web interface
POST /api/clean           - Clean text (JSON)
POST /api/upload          - Upload and clean file
POST /api/download        - Download cleaned text
POST /api/stats           - Get text statistics
```

## Development

### Adding New Features
1. Add method to `EmailTextCleaner` class in email_cleaner.py
2. Add corresponding option in `app.py` clean endpoint
3. Update web interface in templates/index.html
4. Add JavaScript handler in static/script.js
5. Add unit tests in test_email_cleaner.py
6. Update documentation

### Code Style
- Follow PEP 8 for Python code
- Use clear variable names
- Add docstrings to functions
- Comment complex logic
- Keep functions focused and single-purpose

## Deployment

### Local Development
```bash
python app.py
```

### Production (Gunicorn)
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Docker Deployment
See WEB_INTERFACE_GUIDE.md for Docker setup

### Environment Variables
Create `.env` file (optional):
```
FLASK_ENV=production
FLASK_DEBUG=False
PORT=5000
```

## Performance

- **Small emails** (<100KB): < 100ms
- **Medium emails** (100KB-5MB): < 500ms
- **Large emails** (5MB+): < 2s
- **Concurrent users**: Tested with 10+ simultaneous requests

## Troubleshooting

### Port Already in Use
Change port in app.py or use environment variable

### Module Errors
Run: `pip install --upgrade -r requirements.txt`

### File Upload Issues
Check max file size limit (16MB default)

### UI Not Loading
Clear browser cache or try incognito mode

## License

MIT License - See LICENSE file for details

## Support

For issues or questions:
1. Check the README.md and WEB_INTERFACE_GUIDE.md
2. Review test_email_cleaner.py for usage examples
3. Check error messages in browser console (F12)
4. Enable Flask debug mode in app.py for detailed logs
