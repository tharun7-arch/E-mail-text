"""
Flask web application for Email Text Cleaner
"""

from flask import Flask, render_template, request, jsonify, send_file
from io import StringIO
import os
from email_cleaner import EmailTextCleaner

app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

cleaner = EmailTextCleaner()


@app.route('/')
def index():
    """Render the main page."""
    return render_template('index.html')


@app.route('/api/clean', methods=['POST'])
def clean_text():
    """API endpoint to clean text."""
    try:
        data = request.get_json()
        text = data.get('text', '')
        
        options = {
            'remove_headers': data.get('removeHeaders', True),
            'remove_urls': data.get('removeUrls', True),
            'remove_emails': data.get('removeEmails', True),
            'remove_special_chars': data.get('removeSpecialChars', False),
            'normalize_whitespace': data.get('normalizeWhitespace', True),
        }
        
        cleaned_text = cleaner.clean(text, options=options)
        
        return jsonify({
            'success': True,
            'cleaned_text': cleaned_text,
            'original_length': len(text),
            'cleaned_length': len(cleaned_text),
            'reduction_percent': round((1 - len(cleaned_text) / max(len(text), 1)) * 100, 2)
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400


@app.route('/api/upload', methods=['POST'])
def upload_file():
    """API endpoint to upload and clean a file."""
    try:
        if 'file' not in request.files:
            return jsonify({
                'success': False,
                'error': 'No file provided'
            }), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({
                'success': False,
                'error': 'No file selected'
            }), 400
        
        # Check file size (max 16MB)
        file_size = len(file.getvalue())
        if file_size > 16 * 1024 * 1024:
            return jsonify({
                'success': False,
                'error': 'File too large. Maximum size is 16MB'
            }), 400
        
        # Read file content with proper encoding handling
        try:
            text = file.read().decode('utf-8')
        except UnicodeDecodeError:
            # Try with latin-1 encoding as fallback
            file.seek(0)
            text = file.read().decode('latin-1')
        except Exception as e:
            return jsonify({
                'success': False,
                'error': f'Error reading file: {str(e)}'
            }), 400
        
        if not text.strip():
            return jsonify({
                'success': False,
                'error': 'File is empty'
            }), 400
        
        options = {
            'remove_headers': request.form.get('removeHeaders') == 'true',
            'remove_urls': request.form.get('removeUrls') == 'true',
            'remove_emails': request.form.get('removeEmails') == 'true',
            'remove_special_chars': request.form.get('removeSpecialChars') == 'true',
            'normalize_whitespace': request.form.get('normalizeWhitespace') == 'true',
        }
        
        cleaned_text = cleaner.clean(text, options=options)
        
        return jsonify({
            'success': True,
            'cleaned_text': cleaned_text,
            'filename': file.filename,
            'original_length': len(text),
            'cleaned_length': len(cleaned_text),
            'reduction_percent': round((1 - len(cleaned_text) / max(len(text), 1)) * 100, 2)
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'Upload error: {str(e)}'
        }), 400


@app.route('/api/download', methods=['POST'])
def download():
    """Download cleaned text as a file."""
    try:
        data = request.get_json()
        text = data.get('text', '')
        filename = data.get('filename', 'cleaned_email.txt')
        
        # Ensure filename has .txt extension
        if not filename.endswith('.txt'):
            filename += '.txt'
        
        # Create file-like object
        output = StringIO(text)
        
        return send_file(
            StringIO(text),
            mimetype='text/plain',
            as_attachment=True,
            download_name=filename
        )
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400


@app.route('/api/stats', methods=['POST'])
def get_stats():
    """Get detailed statistics about the cleaning process."""
    try:
        data = request.get_json()
        text = data.get('text', '')
        
        stats = {
            'total_characters': len(text),
            'total_words': len(text.split()),
            'total_lines': len(text.split('\n')),
            'emails_found': len(cleaner.remove_email_addresses(text).count('@')) if '@' in text else 0,
            'urls_found': text.count('http'),
            'whitespace_issues': len([m for m in text.split() if len(m) == 0])
        }
        
        return jsonify({
            'success': True,
            'stats': stats
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400


@app.route('/api/analyze', methods=['POST'])
def analyze_text():
    """Analyze email text for word count, keywords, and important sentences."""
    try:
        data = request.get_json()
        text = data.get('text', '')
        
        if not text.strip():
            return jsonify({
                'success': False,
                'error': 'No text to analyze'
            }), 400
        
        word_count_result = cleaner.word_count(text)
        keywords = cleaner.extract_keywords(text, limit=15)
        important_sentences = cleaner.detect_important_sentences(text, limit=5)
        
        return jsonify({
            'success': True,
            'word_count': word_count_result,
            'keywords': keywords,
            'important_sentences': important_sentences
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400


@app.route('/api/sentiment', methods=['POST'])
def analyze_sentiment():
    """Analyze sentiment of email text."""
    try:
        data = request.get_json()
        text = data.get('text', '')
        
        if not text.strip():
            return jsonify({
                'success': False,
                'error': 'No text to analyze'
            }), 400
        
        sentiment = cleaner.analyze_sentiment(text)
        
        return jsonify({
            'success': True,
            'sentiment': sentiment
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400


@app.route('/api/spam-detection', methods=['POST'])
def detect_spam():
    """Detect if email is spam."""
    try:
        data = request.get_json()
        text = data.get('text', '')
        
        if not text.strip():
            return jsonify({
                'success': False,
                'error': 'No text to analyze'
            }), 400
        
        spam_result = cleaner.detect_spam(text)
        
        return jsonify({
            'success': True,
            'spam_detection': spam_result
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400


@app.route('/api/export-pdf', methods=['POST'])
def export_pdf():
    """Export cleaned text as PDF."""
    try:
        data = request.get_json()
        text = data.get('text', '')
        original_text = data.get('original_text', '')
        include_analysis = data.get('include_analysis', False)
        
        if not text.strip():
            return jsonify({
                'success': False,
                'error': 'No text to export'
            }), 400
        
        # Create PDF in memory
        pdf_buffer = BytesIO()
        doc = SimpleDocTemplate(pdf_buffer, pagesize=letter)
        story = []
        styles = getSampleStyleSheet()
        
        # Custom styles
        title_style = ParagraphStyle(
            'CustomTitle',
            parent=styles['Heading1'],
            fontSize=24,
            textColor='#1a73e8',
            spaceAfter=30
        )
        
        heading_style = ParagraphStyle(
            'CustomHeading',
            parent=styles['Heading2'],
            fontSize=14,
            textColor='#1a73e8',
            spaceAfter=12
        )
        
        # Add title
        story.append(Paragraph('Email Text Cleaner - Export', title_style))
        story.append(Paragraph(f'Generated: {datetime.now().strftime("%Y-%m-%d %H:%M:%S")}', styles['Normal']))
        story.append(Spacer(1, 0.2*inch))
        
        # Add analysis if requested
        if include_analysis:
            story.append(Paragraph('Analysis Results', heading_style))
            
            word_count_result = cleaner.word_count(text)
            story.append(Paragraph(f"<b>Word Count Statistics:</b><br/>", styles['Normal']))
            story.append(Paragraph(f"Total Words: {word_count_result['total_words']}<br/>", styles['Normal']))
            story.append(Paragraph(f"Unique Words: {word_count_result['unique_words']}<br/>", styles['Normal']))
            story.append(Paragraph(f"Total Characters: {word_count_result['characters']}<br/>", styles['Normal']))
            story.append(Paragraph(f"Sentences: {word_count_result['sentences']}", styles['Normal']))
            story.append(Spacer(1, 0.2*inch))
            
            # Sentiment
            sentiment = cleaner.analyze_sentiment(text)
            story.append(Paragraph(f"<b>Sentiment Analysis:</b><br/>", styles['Normal']))
            story.append(Paragraph(f"Sentiment: {sentiment['sentiment']}<br/>", styles['Normal']))
            story.append(Paragraph(f"Polarity: {sentiment['polarity']}<br/>", styles['Normal']))
            story.append(Paragraph(f"Subjectivity: {sentiment['subjectivity']}", styles['Normal']))
            story.append(Spacer(1, 0.2*inch))
            
            # Spam Detection
            spam = cleaner.detect_spam(text)
            story.append(Paragraph(f"<b>Spam Detection:</b><br/>", styles['Normal']))
            story.append(Paragraph(f"Is Spam: {'Yes' if spam['is_spam'] else 'No'}<br/>", styles['Normal']))
            story.append(Paragraph(f"Spam Score: {spam['spam_score']}/8", styles['Normal']))
            story.append(Spacer(1, 0.3*inch))
        
        # Add cleaned text
        story.append(Paragraph('Cleaned Text', heading_style))
        story.append(Paragraph(text.replace('\n', '<br/>'), styles['Normal']))
        
        # Build PDF
        doc.build(story)
        pdf_buffer.seek(0)
        
        return send_file(
            pdf_buffer,
            mimetype='application/pdf',
            as_attachment=True,
            download_name='cleaned_email.pdf'
        )
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400



if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
