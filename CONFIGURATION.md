# Email Text Cleaner - Configuration

## Environment Setup

Create a `.env` file in the project root (optional):

```env
# Flask Configuration
FLASK_ENV=development
FLASK_DEBUG=True
SECRET_KEY=your-secret-key-here

# Server Configuration
HOST=0.0.0.0
PORT=5000

# File Upload
MAX_FILE_SIZE=16777216  # 16MB in bytes
UPLOAD_FOLDER=./uploads

# Logging
LOG_LEVEL=INFO
LOG_FILE=./logs/app.log
```

## Python Version

- Required: Python 3.8 or higher
- Recommended: Python 3.10+

## Installation Steps

### 1. Create Virtual Environment (Optional but Recommended)

**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Run the Application

**Option 1: Direct Python**
```bash
python app.py
```

**Option 2: Using Startup Script**

Windows:
```bash
run.bat
```

macOS/Linux:
```bash
chmod +x run.sh
./run.sh
```

**Option 3: Using Gunicorn (Production)**
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### 4. Access the Application

Open your browser and navigate to:
```
http://localhost:5000
```

## Configuration Options

### Flask Settings (in app.py)

```python
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # File size limit
app.config['DEBUG'] = True                            # Debug mode
```

### Port Configuration

Change the port by modifying app.py:
```python
app.run(debug=True, host='0.0.0.0', port=8000)  # Change 5000 to desired port
```

Or set via environment:
```bash
set FLASK_PORT=8000  # Windows
export FLASK_PORT=8000  # macOS/Linux
```

## Development Setup

### Install Development Tools

```bash
pip install -r requirements-dev.txt
```

### Running Tests

```bash
python -m pytest test_email_cleaner.py -v
```

Or without pytest:
```bash
python test_email_cleaner.py
```

### Debug Mode

Flask debug mode is enabled by default. Features:
- Hot reloading on file changes
- Interactive debugger on errors
- Detailed error pages

To disable in production:
```python
app.run(debug=False)
```

## Troubleshooting

### Port Already in Use

**Windows:**
```bash
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**macOS/Linux:**
```bash
lsof -i :5000
kill -9 <PID>
```

Or change the port in app.py.

### Module Import Errors

```bash
pip install --upgrade -r requirements.txt
```

### Permission Denied (macOS/Linux)

```bash
chmod +x run.sh
```

### Python Not Found

Ensure Python is in your system PATH or use full path:
```bash
/usr/bin/python3 app.py
```

## Performance Tuning

### For Production

1. **Use Gunicorn with Multiple Workers:**
```bash
gunicorn -w 8 -b 0.0.0.0:5000 app:app
```

2. **Set DEBUG=False:**
```python
app.run(debug=False)
```

3. **Use a Reverse Proxy (Nginx):**
Configure Nginx to proxy requests to Gunicorn

4. **Enable Caching:**
Add HTTP caching headers in app.py

5. **Monitor Performance:**
Use monitoring tools like New Relic or DataDog

### For High Traffic

- Increase number of Gunicorn workers (4-8 per CPU core)
- Use a load balancer
- Implement rate limiting
- Add caching layer (Redis)
- Use CDN for static files

## Security Checklist

- [ ] Set `DEBUG=False` in production
- [ ] Use strong `SECRET_KEY`
- [ ] Enable HTTPS/SSL
- [ ] Set `MAX_CONTENT_LENGTH` appropriately
- [ ] Validate file uploads
- [ ] Implement rate limiting
- [ ] Keep dependencies updated
- [ ] Use environment variables for secrets

## Docker Setup

### Dockerfile

```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

ENV FLASK_APP=app.py
ENV FLASK_ENV=production

EXPOSE 5000

CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5000", "app:app"]
```

### Build and Run

```bash
docker build -t email-cleaner .
docker run -p 5000:5000 email-cleaner
```

## Logs and Debugging

### Enable Detailed Logging

Add to app.py:
```python
import logging

logging.basicConfig(
    level=logging.DEBUG,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
```

### Check Flask Debug Output

```bash
set FLASK_DEBUG=1  # Windows
export FLASK_DEBUG=1  # macOS/Linux
python app.py
```

## Deployment Platforms

### Heroku
```bash
pip install gunicorn
echo "web: gunicorn app:app" > Procfile
git push heroku main
```

### PythonAnywhere
1. Upload files
2. Create web app
3. Set Python version
4. Configure WSGI file

### AWS/Azure/GCP
Use standard Flask deployment guides for each platform

## Further Help

- Flask Documentation: https://flask.palletsprojects.com/
- Python Documentation: https://docs.python.org/3/
- Gunicorn Documentation: https://gunicorn.org/
