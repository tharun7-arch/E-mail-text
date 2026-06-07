/* JavaScript for Email Text Cleaner Web Interface */

// DOM Elements
const textInput = document.getElementById('textInput');
const fileInput = document.getElementById('fileInput');
const fileUploadArea = document.getElementById('fileUploadArea');
const cleanBtn = document.getElementById('cleanBtn');
const clearBtn = document.getElementById('clearBtn');
const resultArea = document.getElementById('resultArea');
const resultsSection = document.getElementById('resultsSection');
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
const darkModeToggle = document.getElementById('darkModeToggle');
const resultTabButtons = document.querySelectorAll('.result-tab-btn');
const resultTabContents = document.querySelectorAll('.result-tab-content');

// State
let lastCleanedText = '';
let lastOriginalText = '';

// ============ INITIALIZATION ============

// Initialize dark mode
document.addEventListener('DOMContentLoaded', () => {
    initializeDarkMode();
    setupEventListeners();
});

function setupEventListeners() {
    cleanBtn.addEventListener('click', handleClean);
    clearBtn.addEventListener('click', handleClear);
    darkModeToggle.addEventListener('click', toggleDarkMode);
    
    document.getElementById('downloadTxtBtn').addEventListener('click', handleDownloadTxt);
    document.getElementById('downloadPdfBtn').addEventListener('click', handleDownloadPdf);
    document.getElementById('voiceReadBtn').addEventListener('click', handleVoiceReading);
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    
    // Tab switching for input tabs
    tabButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetTab = e.target.dataset.tab;
            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            e.target.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
    
    // Tab switching for result tabs
    resultTabButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetTab = e.target.dataset['resultTab'];
            resultTabButtons.forEach(b => b.classList.remove('active'));
            resultTabContents.forEach(c => c.classList.remove('active'));
            e.target.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
    
    // File Upload Handling
    fileUploadArea.addEventListener('click', () => fileInput.click());
    
    fileUploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        fileUploadArea.classList.add('dragover');
    });
    
    fileUploadArea.addEventListener('dragleave', () => {
        fileUploadArea.classList.remove('dragover');
    });
    
    fileUploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        fileUploadArea.classList.remove('dragover');
        if (e.dataTransfer.files.length > 0) {
            handleFileUpload(e.dataTransfer.files[0]);
        }
    });
    
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFileUpload(e.target.files[0]);
        }
    });
    
    // Enter key to clean
    textInput.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            handleClean();
        }
    });
}

// ============ DARK MODE ============

function initializeDarkMode() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.documentElement.setAttribute('data-theme', 'dark');
        darkModeToggle.textContent = '☀️';
    }
}

function toggleDarkMode() {
    const html = document.documentElement;
    const isDarkMode = html.getAttribute('data-theme') === 'dark';
    
    if (isDarkMode) {
        html.removeAttribute('data-theme');
        localStorage.setItem('darkMode', 'false');
        darkModeToggle.textContent = '🌙';
    } else {
        html.setAttribute('data-theme', 'dark');
        localStorage.setItem('darkMode', 'true');
        darkModeToggle.textContent = '☀️';
    }
}

// ============ FILE UPLOAD ============

async function handleFileUpload(file) {
    const formData = new FormData();
    formData.append('file', file);
    
    const removeHeaders = document.getElementById('removeHeaders').checked;
    const removeUrls = document.getElementById('removeUrls').checked;
    const removeEmails = document.getElementById('removeEmails').checked;
    const removeSpecialChars = document.getElementById('removeSpecialChars').checked;
    const normalizeWhitespace = document.getElementById('normalizeWhitespace').checked;
    const removeHtmlTags = document.getElementById('removeHtmlTags').checked;
    const removeDuplicates = document.getElementById('removeDuplicates').checked;
    const convertCase = document.getElementById('convertCase').value;
    
    formData.append('removeHeaders', removeHeaders);
    formData.append('removeUrls', removeUrls);
    formData.append('removeEmails', removeEmails);
    formData.append('removeSpecialChars', removeSpecialChars);
    formData.append('normalizeWhitespace', normalizeWhitespace);
    formData.append('removeHtmlTags', removeHtmlTags);
    formData.append('removeDuplicates', removeDuplicates);
    formData.append('convertCase', convertCase);
    
    try {
        showLoading(true);
        const response = await fetch('/api/upload', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (data.success) {
            lastOriginalText = file.name;
            lastCleanedText = data.cleaned_text;
            displayResults(data);
            await runAnalysis(data.cleaned_text);
            showAlert('success', `File "${file.name}" cleaned successfully!`);
        } else {
            showAlert('error', `Error: ${data.error}`);
        }
    } catch (error) {
        showAlert('error', `Error uploading file: ${error.message}`);
    } finally {
        showLoading(false);
    }
}

// ============ TEXT CLEANING ============

async function handleClean() {
    const text = textInput.value.trim();
    
    if (!text) {
        showAlert('error', 'Please enter or upload text to clean.');
        return;
    }
    
    const options = {
        text: text,
        removeHeaders: document.getElementById('removeHeaders').checked,
        removeUrls: document.getElementById('removeUrls').checked,
        removeEmails: document.getElementById('removeEmails').checked,
        removeSpecialChars: document.getElementById('removeSpecialChars').checked,
        normalizeWhitespace: document.getElementById('normalizeWhitespace').checked,
        removeHtmlTags: document.getElementById('removeHtmlTags').checked,
        removeDuplicates: document.getElementById('removeDuplicates').checked,
        convertCase: document.getElementById('convertCase').value,
    };
    
    try {
        showLoading(true);
        const response = await fetch('/api/clean', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(options)
        });
        
        const data = await response.json();
        
        if (data.success) {
            lastOriginalText = text;
            lastCleanedText = data.cleaned_text;
            displayResults(data);
            await runAnalysis(data.cleaned_text);
            showAlert('success', 'Text cleaned successfully!');
        } else {
            showAlert('error', `Error: ${data.error}`);
        }
    } catch (error) {
        showAlert('error', `Error cleaning text: ${error.message}`);
    } finally {
        showLoading(false);
    }
}

function displayResults(data) {
    const reduction = data.reduction_percent || 0;
    
    resultArea.textContent = data.cleaned_text;
    resultsSection.style.display = 'block';
    
    document.getElementById('originalLength').textContent = (data.original_length || 0).toLocaleString();
    document.getElementById('cleanedLength').textContent = (data.cleaned_length || 0).toLocaleString();
    document.getElementById('reductionPercent').textContent = reduction.toFixed(1) + '%';
    
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============ ANALYSIS ============

async function runAnalysis(text) {
    try {
        // Run all analysis in parallel
        const [analysisData, sentimentData, spamData] = await Promise.all([
            fetch('/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: text })
            }).then(r => r.json()),
            
            fetch('/api/sentiment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: text })
            }).then(r => r.json()),
            
            fetch('/api/spam-detection', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: text })
            }).then(r => r.json())
        ]);
        
        if (analysisData.success) {
            displayAnalysis(analysisData.word_count, analysisData.keywords, analysisData.important_sentences);
        }
        
        if (sentimentData.success) {
            displaySentiment(sentimentData.sentiment);
        }
        
        if (spamData.success) {
            displaySpamDetection(spamData.spam_detection);
        }
    } catch (error) {
        console.error('Error during analysis:', error);
    }
}

function displayAnalysis(wordCount, keywords, importantSentences) {
    const wordCountHTML = `
        <p><strong>Word Count:</strong> ${wordCount.total_words}</p>
        <p><strong>Unique Words:</strong> ${wordCount.unique_words}</p>
        <p><strong>Characters:</strong> ${wordCount.characters}</p>
        <p><strong>Sentences:</strong> ${wordCount.sentences}</p>
    `;
    document.getElementById('wordCountStats').innerHTML = wordCountHTML;
    
    let keywordsHTML = '';
    for (const [word, count] of Object.entries(keywords)) {
        keywordsHTML += `<span class="keyword-tag">${word} <small>(${count})</small></span>`;
    }
    document.getElementById('keywordsDisplay').innerHTML = keywordsHTML || '<p>No keywords found</p>';
    
    let sentencesHTML = '';
    importantSentences.forEach((sent, index) => {
        sentencesHTML += `<div class="important-sentence"><span class="number">${index + 1}.</span> ${sent}</div>`;
    });
    document.getElementById('importantSentencesDisplay').innerHTML = sentencesHTML || '<p>No sentences found</p>';
}

function displaySentiment(sentiment) {
    const sentimentEmoji = sentiment.sentiment === 'Positive' ? '😊' : 
                          sentiment.sentiment === 'Negative' ? '😞' : '😐';
    
    const sentimentHTML = `
        <div style="text-align: center;">
            <p style="font-size: 48px;">${sentimentEmoji}</p>
            <p><strong>Sentiment:</strong> ${sentiment.sentiment}</p>
            <p><strong>Polarity:</strong> ${sentiment.polarity} (Range: -1 to 1)</p>
            <p><strong>Subjectivity:</strong> ${sentiment.subjectivity} (Range: 0 to 1)</p>
            <div style="margin-top: 15px; width: 100%; background: #e0e0e0; border-radius: 5px; height: 10px;">
                <div style="width: ${(sentiment.polarity + 1) * 50}%; background: ${sentiment.polarity > 0 ? '#4caf50' : sentiment.polarity < 0 ? '#f44336' : '#ff9800'}; height: 100%; border-radius: 5px;"></div>
            </div>
        </div>
    `;
    document.getElementById('sentimentDisplay').innerHTML = sentimentHTML;
}

function displaySpamDetection(spam) {
    const statusColor = spam.is_spam ? '#f44336' : '#4caf50';
    const statusText = spam.is_spam ? '🚨 LIKELY SPAM' : '✅ NOT SPAM';
    
    let indicatorsHTML = '';
    if (spam.indicators.length > 0) {
        indicatorsHTML = '<p><strong>Detected Indicators:</strong></p>';
        spam.indicators.forEach(indicator => {
            indicatorsHTML += `<span class="spam-indicator">${indicator}</span>`;
        });
    }
    
    const spamHTML = `
        <div style="padding: 15px; background: rgba(0,0,0,0.1); border-left: 4px solid ${statusColor}; border-radius: 5px;">
            <p style="font-size: 20px; color: ${statusColor};"><strong>${statusText}</strong></p>
            <p><strong>Spam Score:</strong> ${spam.spam_score}/8</p>
            <p><strong>Spam Probability:</strong> ${spam.spam_percentage}%</p>
            ${indicatorsHTML}
        </div>
    `;
    document.getElementById('spamDisplay').innerHTML = spamHTML;
}

// ============ EXPORT ============

async function handleDownloadTxt() {
    if (!lastCleanedText) {
        showAlert('error', 'No cleaned text to download.');
        return;
    }
    
    try {
        showLoading(true);
        const response = await fetch('/api/download', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: lastCleanedText,
                filename: 'cleaned_email.txt'
            })
        });
        
        if (response.ok) {
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'cleaned_email.txt';
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            showAlert('success', 'Text file downloaded successfully!');
        } else {
            showAlert('error', 'Error downloading file.');
        }
    } catch (error) {
        showAlert('error', `Error: ${error.message}`);
    } finally {
        showLoading(false);
    }
}

async function handleDownloadPdf() {
    if (!lastCleanedText) {
        showAlert('error', 'No cleaned text to download.');
        return;
    }
    
    try {
        showLoading(true);
        const response = await fetch('/api/export-pdf', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: lastCleanedText,
                original_text: lastOriginalText,
                include_analysis: true
            })
        });
        
        if (response.ok) {
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'cleaned_email.pdf';
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            showAlert('success', 'PDF exported successfully!');
        } else {
            showAlert('error', 'Error exporting PDF.');
        }
    } catch (error) {
        showAlert('error', `Error: ${error.message}`);
    } finally {
        showLoading(false);
    }
}

// ============ SEARCH ============

function handleSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const text = lastCleanedText.toLowerCase();
    
    if (!searchTerm) {
        document.getElementById('searchResults').textContent = '';
        return;
    }
    
    const regex = new RegExp(searchTerm, 'gi');
    const matches = text.match(regex);
    const count = matches ? matches.length : 0;
    
    document.getElementById('searchResults').textContent = `Found ${count} match(es)`;
}

// ============ VOICE READING ============

function handleVoiceReading() {
    const text = lastCleanedText;
    
    if (!text) {
        showAlert('error', 'No text to read.');
        return;
    }
    
    // Check if speech synthesis is supported
    if (!('speechSynthesis' in window)) {
        showAlert('error', 'Speech synthesis not supported in your browser.');
        return;
    }
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;
    
    utterance.onstart = () => {
        document.getElementById('voiceReadBtn').textContent = '⏸️ Stop Reading';
    };
    
    utterance.onend = () => {
        document.getElementById('voiceReadBtn').textContent = '🔊 Voice Reading';
    };
    
    utterance.onerror = (error) => {
        showAlert('error', `Speech error: ${error.error}`);
        document.getElementById('voiceReadBtn').textContent = '🔊 Voice Reading';
    };
    
    window.speechSynthesis.speak(utterance);
}

// ============ UTILITY ============

function handleClear() {
    textInput.value = '';
    resultArea.textContent = '';
    resultsSection.style.display = 'none';
    lastCleanedText = '';
    lastOriginalText = '';
    document.getElementById('searchInput').value = '';
    showAlert('info', 'Cleared all content');
}

function showAlert(type, message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.innerHTML = `<strong>${type.charAt(0).toUpperCase() + type.slice(1)}!</strong> ${message}`;
    
    const container = document.querySelector('.container');
    const header = container.querySelector('header');
    container.insertBefore(alertDiv, header.nextSibling);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

function showLoading(isLoading) {
    if (isLoading) {
        cleanBtn.disabled = true;
        cleanBtn.innerHTML = '<span class="spinner"></span> Processing...';
    } else {
        cleanBtn.disabled = false;
        cleanBtn.innerHTML = '✨ Clean Text';
    }
}

// ============ GMAIL MOCK INTEGRATION ============
// Mock email data for testing
const mockEmails = [
    {
        id: 1,
        subject: "Project Update - Q2 Planning",
        from: "john.smith@company.com",
        date: "2026-05-07 10:30 AM",
        body: `From: john.smith@company.com
To: team@company.com
Subject: Project Update - Q2 Planning
Date: Wed, 7 May 2026 10:30:00 +0000
CC: manager@company.com

Hi Team,

Here's our Q2 planning update:

1. Development Phase
   - Backend: https://github.com/company/backend
   - Frontend: https://github.com/company/frontend

2. Timeline
   - Sprint 1: May 15-29
   - Sprint 2: June 1-15
   - Sprint 3: June 18 - July 3

Please contact john.smith@company.com or bob.jones@company.com with any questions.

Best regards,
John Smith
Senior Developer
Company Inc.

---
Original Message---
Date: 2026-05-07`
    },
    {
        id: 2,
        subject: "Meeting Notes - API Design Review",
        from: "alice.johnson@company.com",
        date: "2026-05-06 3:15 PM",
        body: `From: alice.johnson@company.com
To: dev-team@company.com
Subject: Meeting Notes - API Design Review
Date: Tue, 6 May 2026 15:15:00 +0000

Attendees: alice.johnson@company.com, bob.jones@company.com, carol.white@company.com

Discussed:
- REST API endpoints at https://api.company.com/v1/docs
- Authentication flow: https://docs.company.com/auth
- Rate limiting: 1000 requests/hour

Action Items:
1. Update OpenAPI spec by May 10
2. Review security considerations
3. Send feedback to alice.johnson@company.com

---
Best,
Alice Johnson`
    },
    {
        id: 3,
        subject: "Bug Report: Login Page Issue",
        from: "support@company.com",
        date: "2026-05-05 2:00 PM",
        body: `From: support@company.com
To: engineers@company.com
Subject: Bug Report: Login Page Issue
Date: Mon, 5 May 2026 14:00:00 +0000

Priority: High
Reporter: user@example.com

Issue: Users unable to login on mobile devices
Error Message: "Authentication failed"
Steps to Reproduce:
1. Visit https://app.company.com/login on mobile
2. Enter credentials
3. Click Submit

Environment: iOS 15, Chrome Mobile

Contact: support@company.com for details.`
    },
    {
        id: 4,
        subject: "Client Requirements - New Features",
        from: "client@clientcompany.com",
        date: "2026-05-04 11:45 AM",
        body: `From: client@clientcompany.com
To: project-manager@company.com
Subject: Client Requirements - New Features
Date: Sun, 4 May 2026 11:45:00 +0000
CC: stakeholder1@clientcompany.com, stakeholder2@clientcompany.com

We need the following features for our May 31 release:

1. User Dashboard
   - Real-time analytics
   - Custom report generation

2. Integration API
   - REST endpoints: https://developer.clientcompany.com/api
   - WebSocket support for live updates

3. Mobile App
   - iOS and Android support
   - Offline mode

Please reach out at client@clientcompany.com with timeline estimates.

Regards,
Client Team`
    },
    {
        id: 5,
        subject: "Team Event - Monthly Standup",
        from: "hr@company.com",
        date: "2026-05-03 9:00 AM",
        body: `From: hr@company.com
To: all-staff@company.com
Subject: Team Event - Monthly Standup
Date: Sat, 3 May 2026 09:00:00 +0000

Hi Everyone!

Our monthly standup is scheduled for:
Date: Friday, May 10, 2026
Time: 2:00 PM UTC
Location: Conference Room B or https://meet.company.com/standup

Agenda:
1. Q1 Performance Review (5 min)
2. Q2 Goals Discussion (15 min)
3. Team Announcements (5 min)

Please send agenda items to hr@company.com by Thursday.

Thanks!
HR Team`
    },
    {
        id: 6,
        subject: "Security Alert - Update Required",
        from: "security@company.com",
        date: "2026-05-02 8:30 AM",
        body: `From: security@company.com
To: all-developers@company.com
Subject: Security Alert - Update Required
Date: Fri, 2 May 2026 08:30:00 +0000

URGENT: Security Patch Available

A critical vulnerability has been discovered in:
- OpenSSL (CVE-2026-1234)
- Log4j (CVE-2026-5678)

Action Required:
1. Update all dependencies by May 5
2. Run security audit: https://security.company.com/audit
3. Confirm completion to security@company.com

Please review https://security.company.com/advisories for details.

Contact: security@company.com for questions.`
    },
    {
        id: 7,
        subject: "Design Review - UI/UX Mockups",
        from: "design@company.com",
        date: "2026-05-01 1:20 PM",
        body: `From: design@company.com
To: stakeholders@company.com
Subject: Design Review - UI/UX Mockups
Date: Thu, 1 May 2026 13:20:00 +0000

Please review the new UI/UX mockups for our dashboard redesign:

Links:
- Desktop Design: https://figma.com/project/dashboard/desktop
- Mobile Design: https://figma.com/project/dashboard/mobile
- Prototype: https://prototype.company.com/dashboard

Please provide feedback by May 4 at design@company.com

Design Team Contacts:
- Lead: designer1@company.com
- UI: designer2@company.com
- UX: designer3@company.com`
    },
    {
        id: 8,
        subject: "Invoice #2026-05-001 - May Services",
        from: "billing@vendor.com",
        date: "2026-04-30 10:10 AM",
        body: `From: billing@vendor.com
To: accounting@company.com
Subject: Invoice #2026-05-001 - May Services
Date: Wed, 30 Apr 2026 10:10:00 +0000

Invoice Details:
Number: 2026-05-001
Date: May 1, 2026
Due Date: May 15, 2026
Amount: $5,000.00

Services Rendered:
- Cloud Hosting (30 days): $3,000
- Support Package: $2,000

Payment Instructions: https://vendor.com/pay?invoice=2026-05-001

Contact: billing@vendor.com for payment details.`
    },
    {
        id: 9,
        subject: "Conference Invitation - Tech Summit 2026",
        from: "events@techsummit.com",
        date: "2026-04-29 4:30 PM",
        body: `From: events@techsummit.com
To: speaker@company.com
Subject: Conference Invitation - Tech Summit 2026
Date: Tue, 29 Apr 2026 16:30:00 +0000

We're delighted to invite you to speak at Tech Summit 2026!

Event Details:
Date: June 15-17, 2026
Location: Convention Center, San Francisco CA
Website: https://techsummit2026.com

Topic: "Scalable Architecture Design"
Duration: 45 minutes
Audience: 500+ developers

Please confirm your participation by May 5 at events@techsummit.com

Benefits:
- Travel coverage
- Free conference pass
- Speaking honorarium

Looking forward to your response!
Tech Summit Team`
    },
    {
        id: 10,
        subject: "Performance Metrics - April 2026 Report",
        from: "analytics@company.com",
        date: "2026-04-28 9:15 AM",
        body: `From: analytics@company.com
To: leadership@company.com
Subject: Performance Metrics - April 2026 Report
Date: Mon, 28 Apr 2026 09:15:00 +0000

April 2026 Performance Summary:

Key Metrics:
- API Uptime: 99.97%
- Average Response Time: 145ms
- Error Rate: 0.03%
- User Growth: 12% MoM

Detailed Reports:
- Dashboard: https://analytics.company.com/dashboard
- Full Report: https://analytics.company.com/report/april-2026

Key Insights:
1. Peak traffic on Thursdays (2-4 PM UTC)
2. 15% improvement in database query times
3. Mobile traffic: 45% of total traffic

Questions? Contact analytics@company.com

Analytics Team`
    }
];

// Setup Gmail event listeners
document.addEventListener('DOMContentLoaded', () => {
    setupGmailEventListeners();
});

function setupGmailEventListeners() {
    const gmailLoginBtn = document.getElementById('gmailLoginBtn');
    const gmailLogoutBtn = document.getElementById('gmailLogoutBtn');
    const gmailFetchBtn = document.getElementById('gmailFetchBtn');
    
    if (gmailLoginBtn) gmailLoginBtn.addEventListener('click', handleGmailLogin);
    if (gmailLogoutBtn) gmailLogoutBtn.addEventListener('click', handleGmailLogout);
    if (gmailFetchBtn) gmailFetchBtn.addEventListener('click', handleGmailFetch);
}

function handleGmailLogin() {
    try {
        const gmailLoginBtn = document.getElementById('gmailLoginBtn');
        gmailLoginBtn.disabled = true;
        gmailLoginBtn.textContent = '📧 Loading Sample Emails...';
        
        setTimeout(() => {
            displayGmailEmails(mockEmails);
            showGmailLoggedIn();
            showAlert('success', 'Loaded 10 sample emails for testing!');
            gmailLoginBtn.disabled = false;
            gmailLoginBtn.textContent = '📧 Load Sample Emails';
        }, 800);
    } catch (error) {
        showAlert('error', `Error: ${error.message}`);
        document.getElementById('gmailLoginBtn').disabled = false;
        document.getElementById('gmailLoginBtn').textContent = '📧 Load Sample Emails';
    }
}

function handleGmailLogout() {
    try {
        showGmailNotLoggedIn();
        showAlert('info', 'Sample emails cleared');
    } catch (error) {
        showAlert('error', `Error: ${error.message}`);
    }
}

function handleGmailFetch() {
    try {
        displayGmailEmails(mockEmails);
        showAlert('success', `Loaded ${mockEmails.length} sample emails`);
    } catch (error) {
        showAlert('error', `Error: ${error.message}`);
    }
}

function displayGmailEmails(emails) {
    const gmailEmailsList = document.getElementById('gmailEmailsList');
    const gmailEmails = document.getElementById('gmailEmails');
    
    if (!emails || emails.length === 0) {
        gmailEmails.innerHTML = '<p style="color: var(--text-color);">No emails found</p>';
        gmailEmailsList.style.display = 'block';
        return;
    }
    
    let emailsHTML = '<div style="display: flex; flex-direction: column; gap: 10px;">';
    
    emails.forEach((email, index) => {
        emailsHTML += `
            <div class="email-item" style="padding: 15px; background: var(--bg-color); border: 1px solid var(--border-color); border-radius: 8px; cursor: pointer;" onclick="selectGmailEmail(${index})">
                <div style="display: flex; justify-content: space-between; align-items: start;">
                    <div>
                        <p style="margin: 0 0 5px 0; font-weight: 600; color: var(--text-color);"><strong>${email.subject}</strong></p>
                        <p style="margin: 0 0 5px 0; font-size: 0.9rem; color: #64748b;"><strong>From:</strong> ${email.from}</p>
                        <p style="margin: 0; font-size: 0.85rem; color: #94a3b8;">${email.date}</p>
                    </div>
                    <span style="background: var(--primary-color); color: white; padding: 5px 10px; border-radius: 4px; font-size: 0.85rem;">${email.body.length} chars</span>
                </div>
            </div>
        `;
    });
    
    emailsHTML += '</div>';
    
    gmailEmails.innerHTML = emailsHTML;
    gmailEmailsList.style.display = 'block';
    
    // Add clean all button
    const cleanAllBtn = document.createElement('button');
    cleanAllBtn.className = 'button button-primary';
    cleanAllBtn.style.width = '100%';
    cleanAllBtn.style.marginTop = '15px';
    cleanAllBtn.textContent = '🧹 Clean All Emails';
    cleanAllBtn.onclick = () => cleanAllGmailEmails(emails);
    gmailEmails.appendChild(cleanAllBtn);
}

function selectGmailEmail(index) {
    try {
        if (mockEmails && mockEmails[index]) {
            const email = mockEmails[index];
            document.getElementById('textInput').value = email.body;
            
            // Switch to text tab
            document.querySelector('[data-tab="textInput-tab"]').click();
            showAlert('info', `Loaded email: ${email.subject}`);
        }
    } catch (error) {
        showAlert('error', `Error loading email: ${error.message}`);
    }
}

function cleanAllGmailEmails(emails) {
    try {
        showLoading(true);
        
        const options = {
            removeHeaders: document.getElementById('removeHeaders').checked,
            removeUrls: document.getElementById('removeUrls').checked,
            removeEmails: document.getElementById('removeEmails').checked,
            removeSpecialChars: document.getElementById('removeSpecialChars').checked,
            normalizeWhitespace: document.getElementById('normalizeWhitespace').checked,
        };
        
        const cleanedEmails = [];
        emails.forEach((email) => {
            const originalBody = email.body;
            const cleanedBody = cleanEmailText(originalBody, options);
            
            cleanedEmails.push({
                id: email.id,
                subject: email.subject,
                from: email.from,
                date: email.date,
                original_body: originalBody,
                cleaned_body: cleanedBody,
                original_length: originalBody.length,
                cleaned_length: cleanedBody.length,
                reduction_percent: Math.round((1 - cleanedBody.length / Math.max(originalBody.length, 1)) * 100)
            });
        });
        
        displayCleanedGmailEmails(cleanedEmails);
        showLoading(false);
        showAlert('success', `Cleaned ${cleanedEmails.length} emails`);
    } catch (error) {
        showLoading(false);
        showAlert('error', `Error: ${error.message}`);
    }
}

function cleanEmailText(text, options) {
    let cleaned = text;
    
    if (options.removeHeaders) {
        cleaned = cleaned.replace(/^(From|To|Subject|Date|CC|BCC):\s*.*$/gm, '');
    }
    
    if (options.removeUrls) {
        cleaned = cleaned.replace(/https?:\/\/[^\s]+/g, '');
    }
    
    if (options.removeEmails) {
        cleaned = cleaned.replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g, '');
    }
    
    if (options.normalizeWhitespace) {
        cleaned = cleaned.replace(/ +/g, ' ');
        cleaned = cleaned.replace(/\n\n+/g, '\n');
    }
    
    if (options.removeSpecialChars) {
        cleaned = cleaned.replace(/[^a-zA-Z0-9\s\.\,\!\?\-\:\;]/g, '');
    }
    
    return cleaned.trim();
}

function displayCleanedGmailEmails(cleanedEmails) {
    const gmailEmails = document.getElementById('gmailEmails');
    
    let emailsHTML = '<h4 style="color: var(--text-color);">✨ Cleaned Emails</h4><div style="display: flex; flex-direction: column; gap: 10px;">';
    
    cleanedEmails.forEach((email) => {
        emailsHTML += `
            <div class="email-item" style="padding: 15px; background: var(--bg-color); border: 1px solid var(--border-color); border-radius: 8px;">
                <div>
                    <p style="margin: 0 0 10px 0; font-weight: 600; color: var(--text-color);"><strong>${email.subject}</strong></p>
                    <p style="margin: 0 0 5px 0; font-size: 0.9rem; color: var(--text-color);"><strong>From:</strong> ${email.from}</p>
                    <div style="display: flex; gap: 10px; margin: 10px 0; font-size: 0.9rem;">
                        <span style="background: rgba(37, 99, 235, 0.1); padding: 5px 10px; border-radius: 4px; color: var(--primary-color);">
                            <strong>Original:</strong> ${email.original_length} chars
                        </span>
                        <span style="background: rgba(16, 185, 129, 0.1); padding: 5px 10px; border-radius: 4px; color: #10b981;">
                            <strong>Cleaned:</strong> ${email.cleaned_length} chars
                        </span>
                        <span style="background: rgba(34, 197, 94, 0.1); padding: 5px 10px; border-radius: 4px; color: #22c55e;">
                            <strong>Reduction:</strong> ${email.reduction_percent}%
                        </span>
                    </div>
                    <div style="margin-top: 10px; padding: 10px; background: var(--card-bg); border-radius: 4px; max-height: 200px; overflow-y: auto; color: var(--text-color);">
                        <strong>Cleaned Text Preview:</strong>
                        <p style="margin: 5px 0 0 0; font-size: 0.9rem; white-space: pre-wrap; word-break: break-word;">${email.cleaned_body.substring(0, 300)}${email.cleaned_body.length > 300 ? '...' : ''}</p>
                    </div>
                </div>
            </div>
        `;
    });
    
    emailsHTML += '</div>';
    gmailEmails.innerHTML = emailsHTML;
}

function showGmailNotLoggedIn() {
    document.getElementById('gmailNotLoggedIn').style.display = 'block';
    document.getElementById('gmailLoggedIn').style.display = 'none';
}

function showGmailLoggedIn() {
    document.getElementById('gmailNotLoggedIn').style.display = 'none';
    document.getElementById('gmailLoggedIn').style.display = 'block';
    document.getElementById('gmailEmailsList').style.display = 'none';
    document.getElementById('gmailError').style.display = 'none';
}
