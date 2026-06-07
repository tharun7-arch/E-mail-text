"""
Unit tests for Email Text Cleaner
"""

import unittest
from email_cleaner import EmailTextCleaner


class TestEmailTextCleaner(unittest.TestCase):
    """Test cases for EmailTextCleaner class."""
    
    def setUp(self):
        """Set up test fixtures."""
        self.cleaner = EmailTextCleaner()
    
    def test_remove_extra_whitespace(self):
        """Test removing extra whitespace."""
        text = "Hello    world  \n\n\n  test"
        result = self.cleaner.remove_extra_whitespace(text)
        self.assertEqual(result, "Hello world\ntest")
    
    def test_remove_urls(self):
        """Test removing URLs."""
        text = "Visit https://example.com for more info"
        result = self.cleaner.remove_urls(text)
        self.assertNotIn("https://", result)
        self.assertIn("for more info", result)
    
    def test_remove_email_addresses(self):
        """Test removing email addresses."""
        text = "Contact us at support@example.com or info@test.org"
        result = self.cleaner.remove_email_addresses(text)
        self.assertNotIn("@", result)
        self.assertIn("Contact us at", result)
    
    def test_remove_special_characters(self):
        """Test removing special characters."""
        text = "Hello! @#$% World?"
        result = self.cleaner.remove_special_characters(text, keep_punctuation=False)
        self.assertEqual(result, "Hello World")
    
    def test_normalize_email_headers(self):
        """Test normalizing email headers."""
        text = "From: sender@example.com\nTo: recipient@example.com\nSubject: Test\n\nBody text"
        result = self.cleaner.normalize_email_headers(text)
        self.assertNotIn("From:", result)
        self.assertNotIn("To:", result)
        self.assertNotIn("Subject:", result)
        self.assertIn("Body text", result)
    
    def test_clean_with_default_options(self):
        """Test clean method with default options."""
        email = """
        From: sender@example.com
        To: recipient@example.com
        Subject: Test
        
        Visit https://example.com
        """
        result = self.cleaner.clean(email)
        self.assertNotIn("From:", result)
        self.assertNotIn("https://", result)


if __name__ == "__main__":
    unittest.main()
