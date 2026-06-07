# Web Interface Guide

## Professional Flask Web Application

A modern, responsive web interface for the Email Text Cleaner.

### Features

✨ **Modern UI**
- Clean, professional design with gradient backgrounds
- Responsive layout for desktop and mobile devices
- Real-time processing with loading states
- Beautiful animations and transitions

📝 **Input Methods**
- Text paste area for direct input
- Drag-and-drop file upload
- Support for .txt, .eml, .msg files

🔧 **Customizable Options**
- Remove email headers
- Remove URLs
- Remove email addresses
- Remove special characters
- Normalize whitespace

📊 **Analytics**
- Character count comparison
- Reduction percentage calculation
- Real-time statistics

💾 **Export Options**
- Download cleaned text as file
- Copy to clipboard functionality

### Installation

1. Install dependencies:
```bash
pip install -r requirements.txt
```

### Running the App

```bash
python app.py
```

Then open your browser and go to:
```
http://localhost:5000
```

### Features Breakdown

#### Text Input Tab
- Paste email text directly
- Real-time character counter
- Supports large text blocks (up to 16MB)

#### File Upload Tab
- Drag and drop files
- Click to browse and select
- Automatic text extraction

#### Cleaning Options
All options are toggle-able:
- **Remove Headers**: Removes From, To, Subject, Date, CC, BCC lines
- **Remove URLs**: Removes http://, https://, ftp:// links
- **Remove Email Addresses**: Removes email@domain.com patterns
- **Remove Special Characters**: Keeps only alphanumeric and punctuation
- **Normalize Whitespace**: Removes extra spaces and line breaks

#### Results Display
- Original and cleaned character counts
- Percentage reduction calculation
- Full cleaned text preview
- Copy to clipboard button
- Download as TXT file

### API Endpoints

#### POST /api/clean
Clean text via API

```bash
curl -X POST http://localhost:5000/api/clean \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Your email text here...",
    "removeHeaders": true,
    "removeUrls": true,
    "removeEmails": true,
    "normalizeWhitespace": true,
    "removeSpecialChars": false
  }'
```

#### POST /api/upload
Upload and clean a file

```bash
curl -X POST http://localhost:5000/api/upload \
  -F "file=@email.txt" \
  -F "removeHeaders=true"
```

#### POST /api/download
Download cleaned text as file

```bash
curl -X POST http://localhost:5000/api/download \
  -H "Content-Type: application/json" \
  -d '{
    "text": "cleaned text content",
    "filename": "cleaned_email.txt"
  }'
```

### Keyboard Shortcuts

- **Ctrl+Enter** (or **Cmd+Enter** on Mac): Clean text quickly

### Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

### File Structure

```
Email text editer/
├── app.py                 # Flask application
├── email_cleaner.py       # Core cleaning logic
├── requirements.txt       # Python dependencies
├── templates/
│   └── index.html        # Main web interface
└── static/
    ├── style.css         # Professional styling
    └── script.js         # Frontend functionality
```

### Customization

#### Changing Port
Edit `app.py`:
```python
app.run(debug=True, host='0.0.0.0', port=8000)
```

#### Theming
Edit `static/style.css` CSS variables:
```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #10b981;
    --danger-color: #ef4444;
    /* ... etc */
}
```

#### Max File Size
Edit `app.py`:
```python
app.config['MAX_CONTENT_LENGTH'] = 32 * 1024 * 1024  # 32MB
```

### Performance Tips

- For large files (>10MB), use file upload instead of text paste
- Results are streamed to reduce memory usage
- Processing is asynchronous for better UX

### Troubleshooting

**Port already in use:**
```bash
# Change port in app.py or use:
python app.py --port 5001
```

**Module not found:**
```bash
pip install --upgrade -r requirements.txt
```

**File upload not working:**
- Check browser console for errors
- Ensure file size is under 16MB limit
- Try different file format

### Deployment

For production deployment:

```bash
# Install gunicorn
pip install gunicorn

# Run with gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

Or use Docker:
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY . .
RUN pip install -r requirements.txt
EXPOSE 5000
CMD ["python", "app.py"]
```

### License

MIT
