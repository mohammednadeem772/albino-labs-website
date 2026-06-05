# Google Sheets Setup Guide

## Overview
AlbinoLabs website uses Google Sheets API v4 to store form submissions (Book Demo requests) directly in a Google Sheet. This guide covers the complete setup process.

## Prerequisites
- Google Cloud Project
- Google Sheets API enabled
- Service Account with JSON credentials
- A Google Sheet to store data

## Step-by-Step Setup

### 1. Create a Google Cloud Project
```
1. Go to https://console.cloud.google.com/
2. Click "Create Project"
3. Enter project name: "AlbinoLabs"
4. Click "Create"
5. Wait for project creation
```

### 2. Enable Google Sheets API
```
1. In Cloud Console, go to "APIs & Services" > "Library"
2. Search for "Google Sheets API"
3. Click on it and press "Enable"
4. Similarly enable "Google Drive API"
```

### 3. Create Service Account
```
1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "Service Account"
3. Fill in:
   - Service account name: "albinolabs-website"
   - Service account ID: auto-populated
4. Click "Create and Continue"
5. Grant Basic Editor role
6. Click "Continue" then "Done"
```

### 4. Create JSON Key
```
1. Click on the service account just created
2. Go to "Keys" tab
3. Click "Add Key" > "Create new key"
4. Select "JSON"
5. Click "Create"
6. JSON file downloads automatically - save this securely!
```

### 5. Create Google Sheet
```
1. Go to https://sheets.google.com
2. Create new sheet named "AlbinoLabs Submissions"
3. Add column headers in Row 1:
   - A: firstName
   - B: lastName
   - C: organization
   - D: hospitalClinicName
   - E: businessEmail
   - F: contactNumber
   - G: submittedAt
```

### 6. Share Sheet with Service Account
```
1. Open the Google Sheet
2. Click "Share" button
3. Copy the service account email from JSON file (looks like: xxxxx@xxxxx.iam.gserviceaccount.com)
4. Paste in share dialog
5. Give "Editor" access
6. Don't send notification
7. Click "Share"
```

### 7. Setup Environment Variables
In `.env.local`:
```
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@xxxxx.iam.gserviceaccount.com
GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\nYour...key...here\n-----END PRIVATE KEY-----\n
GOOGLE_SHEETS_ID=1ABC123XYZ_your_sheet_id_here
```

**To get GOOGLE_SHEETS_ID:**
- Open the Google Sheet
- URL format: `https://docs.google.com/spreadsheets/d/{SHEET_ID}/edit`
- Copy the ID portion

### 8. Format Private Key
The private key in JSON file spans multiple lines. To use in `.env.local`:
```
1. Copy the "private_key" value from JSON
2. Keep the \n line breaks as is
3. Paste into .env.local
```

## API Endpoint

**Route:** `POST /api/submit-demo-booking`

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "organization": "ABC Hospital",
  "hospitalClinicName": "ABC Clinic",
  "businessEmail": "john@abc.com",
  "contactNumber": "+91 98765 43210"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Demo booking submitted successfully"
}
```

## How It Works

1. Frontend form (BookDemoModal) collects user data
2. Form submits to `/api/submit-demo-booking` endpoint
3. Backend route authenticates with Google Sheets API using service account
4. Data is appended to the Google Sheet in columns A-G
5. Timestamp is automatically added
6. Frontend shows success modal (fire-and-forget pattern)

## Troubleshooting

### "401 Unauthorized" Error
- Check service account email has access to Sheet
- Verify JSON credentials are correctly formatted in .env.local
- Ensure private key includes proper \n escaping

### "404 Not Found" Error
- Verify GOOGLE_SHEETS_ID is correct
- Check Sheet ID in URL: `/d/{SHEET_ID}/`

### Data Not Appearing in Sheet
- Check service account has "Editor" role on the Sheet
- Verify column headers match API expectations
- Check browser console for error messages

### Environment Variable Issues
- Reload dev server after updating .env.local
- Use `npm run dev` to restart with new variables
- Verify no extra spaces in environment variable values

## Security Best Practices

✅ **DO:**
- Store JSON key securely
- Use environment variables for all sensitive data
- Never commit .env.local to git
- Regularly rotate service account keys
- Limit service account permissions to only needed sheets

❌ **DON'T:**
- Expose private key in client-side code
- Hardcode credentials in source files
- Share JSON key file insecurely
- Use personal Google account for API access

## Testing the Integration

```bash
# 1. Start dev server
npm run dev

# 2. Navigate to http://localhost:3000
# 3. Click "Book Demo" button
# 4. Fill form and submit
# 5. Check Google Sheet for new row
# 6. Verify all fields are populated
```

## File References

- Backend API: `website/app/api/submit-demo-booking/route.ts`
- Frontend Form: `website/components/book-demo-modal.tsx`
- Env Example: `website/.env.local` (create from this guide)

## Support

For issues with:
- Google Cloud setup: https://cloud.google.com/docs
- Sheets API: https://developers.google.com/sheets/api
- Service Accounts: https://cloud.google.com/iam/docs/service-accounts
