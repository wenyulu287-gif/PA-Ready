# Setup Guide - PA-Ready Assistant

## Step 1: Get Your Coze API Token

You need a valid Coze API token to use this application.

### Option A: Get Token from Coze Platform

1. Visit: https://www.coze.com/open/oauth/pats
2. Log in to your Coze account
3. Create a new Personal Access Token (PAT)
4. Copy the token (it looks like: `eyJhbGc...`)

### Option B: Use Existing Token

If you already have a token, make sure it has:
- Access to the project ID: `7611372400189669419`
- Permission to call the `/stream_run` endpoint

## Step 2: Configure the Token

### Method 1: Edit config.js (Recommended)

1. Open `config.js` in a text editor
2. Replace `YOUR_ACTUAL_TOKEN_HERE` with your actual token:

```javascript
const CONFIG = {
    API_TOKEN: "eyJhbGciOiJSUzI1NiIsImtpZCI6ImY2MjJjYjljLT...",  // Your token here
    API_URL: "https://v8tmjtkbqk.coze.site/stream_run",
    PROJECT_ID: "7611372400189669419",
    SERVER_PORT: 3000
};
```

3. Save the file

### Method 2: Use Environment Variable

Windows CMD:
```cmd
set COZE_API_TOKEN=your_token_here
node server.js
```

Windows PowerShell:
```powershell
$env:COZE_API_TOKEN="your_token_here"
node server.js
```

## Step 3: Install Node.js (if needed)

1. Download from: https://nodejs.org/
2. Install the LTS version
3. Verify installation:
```bash
node --version
```

## Step 4: Start the Server

```bash
node server.js
```

You should see:
```
╔════════════════════════════════════════════════════════╗
║                                                        ║
║   PA-Ready Server Running                              ║
║                                                        ║
║   🌐 Local:    http://localhost:3000                   ║
║   📡 API Proxy: http://localhost:3000/api/chat         ║
║                                                        ║
║   Press Ctrl+C to stop                                 ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
```

## Step 5: Open in Browser

Navigate to: http://localhost:3000

## Troubleshooting

### Error: "API Token not configured"
- Make sure you edited `config.js` with your actual token
- Or set the `COZE_API_TOKEN` environment variable

### Error: "Authentication failed: invalid token"
- Your token may be expired or invalid
- Generate a new token from Coze platform
- Make sure the token has correct permissions

### Error: "Port 3000 already in use"
- Edit `config.js` and change `SERVER_PORT` to another port (e.g., 8080)
- Or stop the process using port 3000

### CORS Errors
- Make sure you're accessing via `http://localhost:3000`
- Don't open `index.html` directly in browser
- The server must be running

## Testing the API

Use the test tool to verify your token:

1. Open: http://localhost:3000/test-api.html
2. Paste your token in the "Bearer Token" field
3. Click "Test Simple Request"
4. Check if you get a successful response

## Security Notes

- Never commit `config.js` to version control (it's in `.gitignore`)
- Keep your API token secret
- Don't share your token publicly
- Regenerate token if compromised

## Need Help?

Common issues:
1. **401 Unauthorized**: Token is invalid or expired
2. **403 Forbidden**: Token doesn't have required permissions
3. **404 Not Found**: Wrong API URL or project ID
4. **CORS Error**: Not using the proxy server

Check the browser console (F12) for detailed error messages.
