"""
Command-line interface for Email Text Cleaner
"""

import sys
import argparse
from email_cleaner import EmailTextCleaner


def main():
    """Main CLI function."""
    parser = argparse.ArgumentParser(
        description='Email Text Cleaner - Clean and normalize email text'
    )
    
    parser.add_argument(
        'input_file',
        help='Input file containing email text'
    )
    
    parser.add_argument(
        '-o', '--output',
        help='Output file (default: prints to console)',
        default=None
    )
    
    parser.add_argument(
        '--keep-headers',
        action='store_true',
        help='Keep email headers (From, To, Subject, etc.)'
    )
    
    parser.add_argument(
        '--keep-urls',
        action='store_true',
        help='Keep URLs in text'
    )
    
    parser.add_argument(
        '--keep-emails',
        action='store_true',
        help='Keep email addresses in text'
    )
    
    parser.add_argument(
        '--remove-special-chars',
        action='store_true',
        help='Remove special characters'
    )
    
    parser.add_argument(
        '--no-whitespace-normalize',
        action='store_true',
        help='Do not normalize whitespace'
    )
    
    args = parser.parse_args()
    
    try:
        # Read input file
        with open(args.input_file, 'r', encoding='utf-8') as f:
            text = f.read()
        
        # Create cleaner and prepare options
        cleaner = EmailTextCleaner()
        options = {
            'remove_headers': not args.keep_headers,
            'remove_urls': not args.keep_urls,
            'remove_emails': not args.keep_emails,
            'remove_special_chars': args.remove_special_chars,
            'normalize_whitespace': not args.no_whitespace_normalize,
        }
        
        # Clean the text
        cleaned_text = cleaner.clean(text, options=options)
        
        # Output result
        if args.output:
            with open(args.output, 'w', encoding='utf-8') as f:
                f.write(cleaned_text)
            print(f"Cleaned text saved to: {args.output}")
        else:
            print(cleaned_text)
        
    except FileNotFoundError:
        print(f"Error: File '{args.input_file}' not found", file=sys.stderr)
        sys.exit(1)
    except Exception as e:
        print(f"Error: {e}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
