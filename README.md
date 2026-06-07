# Email Text Cleaner

A Python utility to clean and normalize email text content.

## Features

- Remove email headers (From, To, Subject, Date, CC, BCC)
- Remove URLs
- Remove email addresses
- Remove special characters (optional)
- Normalize whitespace
- Remove forwarded message markers

## Installation

No external dependencies required. Uses Python standard library.

```bash
python -m pip install -r requirements.txt  # Optional, no packages needed
```

## Usage

### Basic Usage

```python
from email_cleaner import EmailTextCleaner

cleaner = EmailTextCleaner()

email_text = """
From: sender@example.com
To: recipient@example.com
Subject: Test Email

This is a test email...
"""

cleaned = cleaner.clean(email_text)
print(cleaned)
```

### Custom Options

```python
options = {
    'remove_headers': True,
    'remove_urls': True,
    'remove_emails': True,
    'remove_special_chars': False,
    'normalize_whitespace': True,
}

cleaned = cleaner.clean(email_text, options=options)
```

## Methods

- `remove_extra_whitespace(text)` - Remove extra spaces and newlines
- `remove_special_characters(text, keep_punctuation=True)` - Remove special chars
- `normalize_email_headers(text)` - Remove email headers and signatures
- `remove_urls(text)` - Remove URLs
- `remove_email_addresses(text)` - Remove email addresses
- `clean(text, options=None)` - Clean with multiple options

## Running Tests

```bash
python email_cleaner.py
```

## License

MIT
