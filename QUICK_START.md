# Email Text Cleaner - Quick Start Guide

## 🚀 Getting Started

### Step 1: Install Dependencies
Open terminal in the project folder and run:
```bash
pip install -r requirements.txt
```

### Step 2: Run the Application
```bash
python app.py
```

You'll see:
```
 * Running on http://127.0.0.1:5000
```

### Step 3: Open in Browser
- Go to `http://localhost:5000` in your web browser
- The interface will load with a beautiful purple gradient background

---

## 📖 Using the Application

### Web Interface Overview

**Header Section:**
- 🌙 Dark Mode Toggle - Click to switch between light and dark themes
- Your theme preference is saved in browser storage

**Input Section:**
- ✍️ **Text Tab** - Paste email text directly
- 📁 **Upload Tab** - Drag & drop files or click to browse
  - Supports: .txt, .eml, .msg files
  - Max size: 16MB

**Cleaning Options:**
- Choose what to clean:
  - Remove Email Headers (From, To, Subject, Date)
  - Remove URLs
  - Remove Email Addresses
  - Normalize Whitespace
  - Remove Special Characters
  - Remove HTML Tags
  - Remove Duplicate Lines
  - Convert Case (lowercase/UPPERCASE/Title Case/Sentence case)

**Results:**
- 📊 Stats - Shows character reduction percentage
- 📝 Cleaned Text Tab - View and search cleaned content
- 📈 Analysis Tab - See keywords and word statistics
- 😊 Sentiment Tab - Emotional tone analysis
- 🚨 Spam Tab - Spam detection results

---

## 🎯 Feature Walkthroughs

### Example 1: Clean an Email
1. Copy an email and paste in "Text" tab
2. Check these options:
   - ✅ Remove Email Headers
   - ✅ Remove URLs
   - ✅ Remove Email Addresses
   - ✅ Normalize Whitespace
3. Click "✨ Clean Text"
4. Wait for analysis to complete
5. View results in tabs

### Example 2: Analyze Sentiment
1. Paste text to clean
2. After cleaning, go to "😊 Sentiment" tab
3. You'll see:
   - Sentiment emoji (😊😞😐)
   - Polarity score (-1 to +1)
   - Subjectivity score (0 to 1)
   - Visual polarity bar

### Example 3: Detect Spam
1. Paste suspicious email
2. Check "Remove HTML Tags" option (for malicious emails)
3. Click "✨ Clean Text"
4. Go to "🚨 Spam" tab
5. See spam score and detected indicators:
   - Click-bait language
   - Verification attempts
   - Suspicious links
   - etc.

### Example 4: Export to PDF
1. Clean your email
2. Click "📄 Download as PDF"
3. PDF will include:
   - Cleaned text
   - Word count statistics
   - Sentiment analysis
   - Spam detection results

### Example 5: Voice Reading
1. Clean your email
2. In "Cleaned Text" tab, click "🔊 Voice Reading"
3. Text will be read aloud
4. Click "⏸️ Stop Reading" to stop

### Example 6: Search Text
1. Clean your email
2. In "Cleaned Text" tab, use search box
3. Type your search term
4. See match count appear

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| Ctrl+Enter | Clean text (when in text input) |
| Cmd+Enter | Clean text (on Mac) |

---

## 🎨 Dark Mode

**Enable Dark Mode:**
1. Click the 🌙 moon icon in header
2. Everything turns dark-themed
3. Click ☀️ sun icon to switch back

Your preference is saved automatically in browser storage!

---

## 📊 Understanding the Analysis

### Word Count
- **Total Words**: Complete word count
- **Unique Words**: Different words used
- **Characters**: All text including spaces
- **Sentences**: Detected sentence count

### Keywords
- Top 15 most frequent keywords
- Stopwords are automatically filtered
- Shows frequency count

### Important Sentences
- Automatically detected key sentences
- Ranked by importance (word frequency)
- Useful for quick understanding

### Sentiment
- **Positive** (😊): Happy, enthusiastic tone
- **Neutral** (😐): Objective, factual tone
- **Negative** (😞): Sad, critical tone

### Spam Detection
Checks for 8 spam indicators:
1. Click-bait language
2. Urgent/time-limited offers
3. Account verification attempts
4. Money-related content
5. Suspicious links
6. Excessive capitalization
7. Multiple punctuation marks
8. Contact/reply requests

**Score Guide:**
- 0-2: ✅ Not Spam
- 3-5: ⚠️ Possible Spam
- 6-8: 🚨 Likely Spam

---

## 💾 Exporting

### Export as TXT
- Plain text file
- Preserves formatting
- Can open in any text editor

### Export as PDF
- Professional formatted document
- Includes cleaning statistics
- Includes sentiment analysis
- Includes spam detection results
- Ready for sharing/printing

---

## 🔧 Cleaning Options Explained

**Remove Email Headers**
- Removes: From:, To:, Subject:, Date:, CC:, BCC:
- Useful for: Extracting just the content
- Example: Removes email metadata

**Remove URLs**
- Removes: http://, https://, ftp:// links
- Useful for: Privacy, simplifying content
- Example: "Visit https://example.com" → "Visit"

**Remove Email Addresses**
- Removes: user@domain.com format
- Useful for: Privacy protection
- Example: "Contact me@email.com" → "Contact"

**Normalize Whitespace**
- Removes: Extra spaces, blank lines
- Useful for: Clean formatting
- Example: "Hello    world" → "Hello world"

**Remove Special Characters**
- Removes: !@#$%^&*() etc.
- Useful for: Sanitizing content
- Example: "Hello!" → "Hello"

**Remove HTML Tags**
- Removes: <br>, <p>, <div>, etc.
- Useful for: Converting web content
- Example: "<p>Hello</p>" → "Hello"

**Remove Duplicate Lines**
- Removes: Repeated lines
- Useful for: Removing redundancy
- Example: "Line 1\nLine 1\nLine 2" → "Line 1\nLine 2"

**Convert Case**
- Lowercase: hello world
- UPPERCASE: HELLO WORLD
- Title Case: Hello World
- Sentence case: Hello world

---

## ⚙️ System Requirements

- **Browser**: Modern browser with JavaScript support
- **Python**: Python 3.8 or higher (for backend)
- **Recommended**: Chrome, Firefox, Safari, Edge
- **File Size**: Up to 16MB

---

## 📚 File Format Support

**Upload:**
- .txt (text files)
- .eml (email files)
- .msg (email files - text only)

**Encoding:** Automatic detection of UTF-8 and Latin-1

---

## 🆘 Troubleshooting

### Application Won't Start
```bash
# Make sure all dependencies are installed
pip install -r requirements.txt

# Run with verbose mode
python app.py
```

### Port Already in Use
Edit `app.py` last line:
```python
app.run(debug=True, host='0.0.0.0', port=5001)  # Change 5000 to 5001
```

### Voice Reading Not Working
- Check browser compatibility (modern browsers only)
- Allow microphone permissions if asked
- Check speaker volume

### PDF Export Fails
- Ensure reportlab is installed
- Check available disk space
- Try with smaller text first

---

## 📞 Support

For issues or questions:
1. Check FEATURES_IMPLEMENTED.md for detailed feature info
2. Review error messages shown in browser alerts
3. Check Python console for backend errors

---

## 🎉 Enjoy!

You now have a professional email text cleaning and analysis tool!

**Latest Updates:** All 16 features implemented and ready to use!
