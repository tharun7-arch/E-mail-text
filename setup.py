#!/usr/bin/env python
# -*- coding: utf-8 -*-

"""
Setup configuration for Email Text Cleaner
"""

from setuptools import setup, find_packages

with open("README.md", "r", encoding="utf-8") as fh:
    long_description = fh.read()

setup(
    name="email-text-cleaner",
    version="1.0.0",
    author="Your Name",
    description="Professional email text cleaning and normalization tool",
    long_description=long_description,
    long_description_content_type="text/markdown",
    url="https://github.com/yourusername/email-text-cleaner",
    py_modules=["email_cleaner", "app", "cli"],
    classifiers=[
        "Programming Language :: Python :: 3",
        "Programming Language :: Python :: 3.8",
        "Programming Language :: Python :: 3.9",
        "Programming Language :: Python :: 3.10",
        "Programming Language :: Python :: 3.11",
        "License :: OSI Approved :: MIT License",
        "Operating System :: OS Independent",
        "Development Status :: 4 - Beta",
        "Intended Audience :: End Users/Desktop",
        "Topic :: Text Editors",
        "Topic :: Utilities",
    ],
    python_requires=">=3.8",
    install_requires=[
        "Flask>=3.0.0",
        "Werkzeug>=3.0.1",
    ],
    extras_require={
        "dev": [
            "pytest>=7.0.0",
            "pytest-cov>=4.0.0",
            "gunicorn>=21.0.0",
        ],
    },
    entry_points={
        "console_scripts": [
            "email-cleaner=cli:main",
        ],
    },
)
