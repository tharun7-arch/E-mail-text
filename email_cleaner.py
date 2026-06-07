"""
Email Text Cleaner
A utility to clean and normalize email text content.
"""

import re


class EmailTextCleaner:
    """Clean and normalize email text."""
    
    def __init__(self):
        """Initialize the email text cleaner."""
        pass
    
    def remove_extra_whitespace(self, text):
        """Remove extra spaces, tabs, and newlines."""
        # Remove multiple spaces
        text = re.sub(r' +', ' ', text)
        # Remove multiple newlines
        text = re.sub(r'\n\n+', '\n', text)
        # Strip leading/trailing whitespace
        text = text.strip()
        return text
    
    def remove_special_characters(self, text, keep_punctuation=True):
        """Remove special characters from text."""
        if keep_punctuation:
            # Keep letters, numbers, spaces, and common punctuation
            text = re.sub(r'[^a-zA-Z0-9\s\.\,\!\?\-\:\;]', '', text)
        else:
            # Remove all special characters except spaces
            text = re.sub(r'[^a-zA-Z0-9\s]', '', text)
        return text
    
    def normalize_email_headers(self, text):
        """Remove common email headers and signatures."""
        # Remove "From:", "To:", "Subject:", "Date:" lines
        text = re.sub(r'^(From|To|Subject|Date|CC|BCC):\s*.*$', '', text, flags=re.MULTILINE)
        # Remove forwarded markers
        text = re.sub(r'------.*?Original.*?Message.*?------', '', text, flags=re.IGNORECASE | re.DOTALL)
        return text
    
    def remove_urls(self, text):
        """Remove URLs from text."""
        text = re.sub(r'http[s]?://(?:[a-zA-Z]|[0-9]|[$-_@.&+]|[!*\\(\\),]|(?:%[0-9a-fA-F][0-9a-fA-F]))+', '', text)
        return text
    
    def remove_email_addresses(self, text):
        """Remove email addresses from text."""
        text = re.sub(r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b', '', text)
        return text
    
    def clean(self, text, options=None):
        """
        Clean email text with specified options.
        
        Args:
            text (str): The text to clean
            options (dict): Options for cleaning:
                - remove_headers (bool): Remove email headers
                - remove_urls (bool): Remove URLs
                - remove_emails (bool): Remove email addresses
                - remove_special_chars (bool): Remove special characters
                - normalize_whitespace (bool): Normalize whitespace
        
        Returns:
            str: Cleaned text
        """
        if options is None:
            options = {
                'remove_headers': True,
                'remove_urls': True,
                'remove_emails': True,
                'remove_special_chars': False,
                'normalize_whitespace': True,
            }
        
        if options.get('remove_headers', False):
            text = self.normalize_email_headers(text)
        
        if options.get('remove_urls', False):
            text = self.remove_urls(text)
        
        if options.get('remove_emails', False):
            text = self.remove_email_addresses(text)
        
        if options.get('remove_special_chars', False):
            text = self.remove_special_characters(text)
        
        if options.get('normalize_whitespace', False):
            text = self.remove_extra_whitespace(text)
        
        return text


def main():
    """Main function for testing."""
    cleaner = EmailTextCleaner()
    
    # Example email text
    sample_email = """
    From: sender@example.com
    To: recipient@example.com
    Subject: Test Email
    Date: 2026-05-01
    
    Hello,
    
    This is a test email with some   extra    spaces.
    
    You can visit https://example.com for more info.
    Contact us at support@example.com
    
    Best regards
    
    ------
    Original Message
    ------
    """
    
    print("Original Email:")
    print(sample_email)
    print("\n" + "="*50 + "\n")
    
    cleaned = cleaner.clean(sample_email, options={
        'remove_headers': True,
        'remove_urls': True,
        'remove_emails': True,
        'normalize_whitespace': True,
    })
    
    print("Cleaned Email:")
    print(cleaned)


if __name__ == "__main__":
    main()


if __name__ == "__main__":
    main()
