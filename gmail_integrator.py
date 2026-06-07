"""
Gmail API integration for Email Text Cleaner
"""

import os
import pickle
import base64
import json
from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from google.api_core.exceptions import GoogleAPIError
from googleapiclient.discovery import build
from email.mime.text import MIMEText
from datetime import datetime, timedelta

# Gmail API scopes
SCOPES = ['https://www.googleapis.com/auth/gmail.readonly']

# Token file to store OAuth credentials
TOKEN_FILE = 'token.pickle'
CREDENTIALS_FILE = 'credentials.json'

# Check if running in test mode
TEST_MODE = False
if os.path.exists(CREDENTIALS_FILE):
    try:
        with open(CREDENTIALS_FILE, 'r') as f:
            creds_data = json.load(f)
            TEST_MODE = creds_data.get('test_mode', False)
    except:
        pass


class GmailIntegrator:
    """Handles Gmail API operations"""
    
    def __init__(self):
        self.service = None
        self.credentials = None
        self.test_mode = TEST_MODE
    
    def get_test_emails(self, limit=10):
        """Generate dummy test emails for demo purposes"""
        test_emails = [
            {
                'id': 'test_1',
                'subject': '✨ Welcome to Email Text Cleaner!',
                'from': 'demo@emailcleaner.app',
                'date': (datetime.now() - timedelta(hours=1)).strftime('%a, %b %d, %Y at %I:%M %p'),
                'body': '''Hello! Welcome to the Email Text Cleaner application.

This is a TEST EMAIL to demonstrate the cleaning and analysis features.

Key Features:
- Remove email headers (From, To, Subject, Date)
- Remove URLs and email addresses
- Normalize whitespace
- Analyze sentiment
- Detect spam indicators
- Extract keywords
- Find important sentences

You can now clean this email and see the results!

Best regards,
Email Text Cleaner Team'''
            },
            {
                'id': 'test_2',
                'subject': 'Meeting tomorrow at 3 PM - URGENT!!!',
                'from': 'boss@company.com',
                'date': (datetime.now() - timedelta(hours=3)).strftime('%a, %b %d, %Y at %I:%M %p'),
                'body': '''Subject: Meeting tomorrow at 3 PM - URGENT!!!

Hi there,

We have an URGENT meeting scheduled for tomorrow at 3 PM sharp!!! 

Please CLICK HERE to join: http://example.com/meeting

You MUST attend. This is CRITICAL for the project.

Verify your account here: http://verify.example.com/account

Contact me ASAP if you cannot attend: boss@company.com

Thanks!!!
Boss'''
            },
            {
                'id': 'test_3',
                'subject': 'You have won $1,000,000!',
                'from': 'noreply@lottery.scam',
                'date': (datetime.now() - timedelta(hours=5)).strftime('%a, %b %d, %Y at %I:%M %p'),
                'body': '''Subject: CONGRATULATIONS! You have won $1,000,000!!!

Dear Winner,

CLICK HERE NOW to claim your prize!!!

You have been selected to receive $1,000,000 USD!!!

Please verify your information by clicking this link:
http://fake-banking-site.com/login

Urgent! Reply with your credit card details to: scammer@fake.com

LIMITED TIME OFFER!!!

Nigerian Prince Association'''
            },
            {
                'id': 'test_4',
                'subject': 'Project Update - Q2 Results',
                'from': 'team@company.com',
                'date': (datetime.now() - timedelta(hours=7)).strftime('%a, %b %d, %Y at %I:%M %p'),
                'body': '''Hi Team,

Here's the Q2 project update:

Project Status: 85% Complete
Team: 12 members
Timeline: On track for August delivery
Budget: $450,000 spent of $500,000 allocated

Key Milestones:
- Database migration: COMPLETED ✓
- API development: 90% complete
- Frontend redesign: In progress
- Testing phase: Starting next week

Blockers:
- Need 2 more senior developers
- Waiting for client approval on design changes

Next Steps:
1. Complete API by June 15
2. Begin integration testing
3. Monthly status review on June 20

Please update your individual task status by EOD today.

Best regards,
Project Manager
team@company.com
+1-555-123-4567'''
            },
            {
                'id': 'test_5',
                'subject': 'Weekly Newsletter - Tech Tips',
                'from': 'newsletter@techblog.com',
                'date': (datetime.now() - timedelta(hours=12)).strftime('%a, %b %d, %Y at %I:%M %p'),
                'body': '''Tech Tips Weekly Newsletter
Edition #42 - May 2026

=== TOP STORIES ===

1. Python 3.14 Released
New features include improved async/await, faster list comprehensions, and better error messages.
Read more: https://python.org/news

2. AI Breakthroughs This Week
Leading AI labs achieve new milestones in language models and computer vision.
Featured articles: https://techblog.com/ai

3. Cybersecurity Alert
New vulnerability discovered in popular web framework. Update recommended.
Details: https://techblog.com/security

=== UPCOMING EVENTS ===
- Tech Conference 2026: June 15-17 in San Francisco
- Python Workshop: May 25 online
- Web Development Bootcamp: Starts June 1

Subscribe: https://newsletter.techblog.com
Unsubscribe: https://newsletter.techblog.com/unsubscribe

Happy coding!
Tech Blog Team'''
            }
        ]
        
        return test_emails[:limit]
    
    def get_credentials(self):
        """Get valid user credentials for Gmail API"""
        creds = None
        
        # Load existing token if it exists
        if os.path.exists(TOKEN_FILE):
            with open(TOKEN_FILE, 'rb') as token:
                creds = pickle.load(token)
        
        # If credentials don't exist or are invalid, get new ones
        if not creds or not creds.valid:
            if creds and creds.expired and creds.refresh_token:
                creds.refresh(Request())
            else:
                if not os.path.exists(CREDENTIALS_FILE):
                    return None, "credentials.json not found. Please set up OAuth credentials."
                
                flow = InstalledAppFlow.from_client_secrets_file(
                    CREDENTIALS_FILE, SCOPES)
                creds = flow.run_local_server(port=0)
            
            # Save credentials for next run
            with open(TOKEN_FILE, 'wb') as token:
                pickle.dump(creds, token)
        
        self.credentials = creds
        return creds, None
    
    def connect(self):
        """Connect to Gmail API (or test mode)"""
        if self.test_mode:
            self.service = True  # Mock service for test mode
            return True, "Connected to Test Gmail (Mock Data)"
        
        try:
            creds, error = self.get_credentials()
            if error:
                return False, error
            
            self.service = build('gmail', 'v1', credentials=creds)
            return True, "Connected to Gmail"
        except Exception as e:
            return False, str(e)
    
    def get_latest_emails(self, limit=10):
        """Fetch latest N emails from Gmail"""
        try:
            if self.test_mode:
                # Return test emails in test mode
                test_emails = self.get_test_emails(limit)
                return test_emails, None
            
            if not self.service:
                success, error = self.connect()
                if not success:
                    return None, error
            
            # Get message IDs
            results = self.service.users().messages().list(
                userId='me',
                maxResults=limit,
                q='is:unread OR is:inbox'
            ).execute()
            
            messages = results.get('messages', [])
            
            if not messages:
                return [], None
            
            emails = []
            for message in messages:
                msg_id = message['id']
                msg = self.service.users().messages().get(
                    userId='me',
                    id=msg_id,
                    format='full'
                ).execute()
                
                email_data = self.parse_email(msg)
                emails.append(email_data)
            
            return emails, None
        
        except Exception as e:
            return None, f"Error fetching emails: {str(e)}"
    
    def parse_email(self, message):
        """Parse email message and extract key information"""
        try:
            headers = message['payload'].get('headers', [])
            
            # Extract header values
            subject = next((h['value'] for h in headers if h['name'] == 'Subject'), 'No Subject')
            sender = next((h['value'] for h in headers if h['name'] == 'From'), 'Unknown')
            date = next((h['value'] for h in headers if h['name'] == 'Date'), 'Unknown')
            
            # Extract body
            body = ''
            if 'parts' in message['payload']:
                for part in message['payload']['parts']:
                    if part['mimeType'] == 'text/plain':
                        if 'data' in part['body']:
                            body = base64.urlsafe_b64decode(
                                part['body']['data']
                            ).decode('utf-8')
                        break
            else:
                if 'body' in message['payload'] and 'data' in message['payload']['body']:
                    body = base64.urlsafe_b64decode(
                        message['payload']['body']['data']
                    ).decode('utf-8')
            
            return {
                'id': message['id'],
                'subject': subject,
                'from': sender,
                'date': date,
                'body': body,
                'body_length': len(body)
            }
        
        except Exception as e:
            return {
                'id': message.get('id', 'unknown'),
                'subject': 'Error parsing email',
                'from': 'Unknown',
                'date': 'Unknown',
                'body': f'Error: {str(e)}',
                'body_length': 0
            }
    
    def logout(self):
        """Logout and remove token"""
        try:
            if self.test_mode:
                self.service = None
                return True, "Logged out from Test Gmail"
            
            if os.path.exists(TOKEN_FILE):
                os.remove(TOKEN_FILE)
            self.service = None
            self.credentials = None
            return True, "Logged out successfully"
        except Exception as e:
            return False, str(e)
    
    def is_authenticated(self):
        """Check if user is authenticated"""
        if self.test_mode:
            return os.path.exists(CREDENTIALS_FILE)
        
        return os.path.exists(TOKEN_FILE) and self.service is not None


# Global Gmail integrator instance
gmail = GmailIntegrator()
