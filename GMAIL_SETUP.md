# Gmail Integration Setup Guide

This guide explains how to set up Gmail OAuth authentication for the Email Text Cleaner application.

## Overview

The Gmail feature allows you to:
- 🔐 Login with your Gmail account
- 📬 Fetch your latest 10 emails
- 🧹 Clean them automatically
- 📊 Analyze sentiment, detect spam, and extract keywords

## Prerequisites

- A Google Cloud Project
- A Gmail account
- Python 3.7+
- All dependencies installed (see requirements.txt)

## Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Click "Select a Project" > "New Project"
3. Enter a project name (e.g., "Email Text Cleaner")
4. Click "Create"

## Step 2: Enable Gmail API

1. In the Google Cloud Console, go to **APIs & Services** > **Library**
2. Search for "Gmail API"
3. Click on the Gmail API result
4. Click **"Enable"**

## Step 3: Create OAuth 2.0 Credentials

1. Go to **APIs & Services** > **Credentials**
2. Click **"+ Create Credentials"** > **"OAuth client ID"**
3. If prompted, click **"Configure OAuth consent screen"** first:
   - Choose **User Type: External**
   - Fill in App name, User support email, and Developer contact info
   - Click **"Save and Continue"**
   - On the next screens, you can skip optional info and save
4. After setting up consent screen, create OAuth client ID:
   - Choose **Application type: Desktop application**
   - Name it (e.g., "Email Cleaner")
   - Click **"Create"**

## Step 4: Download Credentials

1. After creating the OAuth client ID, a dialog appears
2. Click **"Download JSON"**
3. Save the file as **`credentials.json`** in the Email Text Cleaner project folder:
   ```
   c:\Users\tharu\OneDrive\Desktop\Email text editer\credentials.json
   ```

## Step 5: Verify Setup

1. Make sure `credentials.json` is in the project root directory
2. Run the application: `python app.py`
3. Navigate to **http://localhost:5000**
4. Go to the **📧 Gmail** tab
5. Click **"🔐 Login with Gmail"**

## First Login Flow

On first login:
1. A Google login window will open
2. Sign in with your Gmail account
3. Grant the app permission to read your emails (read-only access)
4. You'll be redirected back to the app
5. Your authentication token will be saved as `token.pickle`

## Security Notes

- ⚠️ **Never share** your `credentials.json` file
- ⚠️ **Never commit** `credentials.json` or `token.pickle` to version control
- The app requests **read-only** access (no email modification)
- Your token is stored locally and not sent anywhere else
- You can revoke access anytime from your Google Account settings

## Troubleshooting

### "credentials.json not found"
- Make sure the file is in the project root directory
- Filename must be exactly `credentials.json` (case-sensitive on some systems)

### "Failed to authenticate"
- Delete `token.pickle` and try logging in again
- Make sure Gmail API is enabled in your Google Cloud Project
- Check that the OAuth 2.0 credentials are correct

### "OAuth consent screen not configured"
- Go to [Google Cloud Console](https://console.cloud.google.com)
- Navigate to **APIs & Services** > **OAuth consent screen**
- Complete the consent screen configuration
- Go back to **Credentials** and create a new OAuth client ID

### Scope Error
- The app only requests `https://www.googleapis.com/auth/gmail.readonly`
- This allows reading emails but not sending or deleting them

## What the App Can Do

✅ **Can:**
- Read email subjects, sender, date
- Read email body content
- Process and clean email text
- Analyze email content

❌ **Cannot:**
- Send emails
- Delete emails
- Modify emails
- Access attachments (currently)

## Revoking Access

To revoke the app's access to Gmail:

1. Go to [myaccount.google.com](https://myaccount.google.com)
2. Click **"Security"** (left sidebar)
3. Scroll down to **"Your apps and sites"**
4. Click **"Manage all Project Access"**
5. Find **"Email Text Cleaner"** and click it
6. Click **"Remove Access"**

Or delete the local token:
```bash
# Delete the saved token (you'll need to login again next time)
del token.pickle
```

## Environment Variables (Optional)

For production deployment, you can set:

```
GOOGLE_CLIENT_ID=your_client_id_here
GOOGLE_CLIENT_SECRET=your_client_secret_here
```

But for local use, `credentials.json` is sufficient.

## Files Created

After first login, the app creates:
- `token.pickle` - Your OAuth refresh token (local only)

These files should be added to `.gitignore`:
```
token.pickle
credentials.json
```

## Support

If you encounter issues:
1. Check the troubleshooting section above
2. Review your Google Cloud Project settings
3. Ensure Gmail API is enabled
4. Verify `credentials.json` is correctly placed
5. Delete `token.pickle` and login again if needed

---

**Last Updated:** 2026  
**Version:** 1.0
