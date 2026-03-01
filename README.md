# PA-Ready Smart Government Services Assistant

A modern, internationalized web interface for Pennsylvania's intelligent government services platform.

## 🚀 Quick Start

### Prerequisites
- Node.js installed (download from https://nodejs.org/)
- Valid Coze API token

### Setup in 3 Steps

1. **Get your Coze API token**
   - Visit: https://www.coze.com/open/oauth/pats
   - Create a Personal Access Token

2. **Configure the token**
   - Edit `config.js`
   - Replace `YOUR_ACTUAL_TOKEN_HERE` with your token

3. **Start the server**
   ```bash
   node server.js
   ```

4. **Open browser**
   - Navigate to: http://localhost:3000

📖 **Detailed setup instructions**: See [SETUP.md](SETUP.md)

## ⚠️ Important: Token Configuration Required

The previous token in the code has expired. You MUST configure your own token:

```javascript
// Edit config.js
const CONFIG = {
    API_TOKEN: "your_actual_token_here",  // ← Put your token here
    // ...
};
```

## 🏗️ Project Structure

```
├── index.html          # Main HTML structure
├── styles.css          # Complete styling
├── app.js              # Frontend logic (uses proxy)
├── server.js           # Node.js proxy server (solves CORS)
├── config.js           # Configuration (YOU MUST EDIT THIS)
├── package.json        # Node.js configuration
├── test-api.html       # API testing tool
├── SETUP.md            # Detailed setup guide
└── README.md           # This file
```

## ✨ Features

- **Clean, Modern UI**: Professional design with smooth animations
- **Real-time AI Chat**: Stream-based responses from Coze AI
- **Quick Actions**: Fast access to common service categories
- **Session Management**: Maintains conversation context
- **Mobile Responsive**: Optimized for all device sizes
- **CORS Solution**: Built-in proxy server

## 🔧 How It Works

```
Browser → Local Server (localhost:3000/api/chat) → Coze API
         ✓ No CORS issues                        ✓ Authenticated
```

1. User types a message in the browser
2. Frontend sends request to `/api/chat` (local server)
3. Server forwards request to Coze API with authentication
4. Server streams response back to browser
5. Browser displays response in real-time

## 🎨 Customization

### Change Colors
Edit `styles.css` `:root` section:
```css
:root {
    --primary-color: #0066CC;
    --background: #F5F7FA;
    /* ... */
}
```

### Change Port
Edit `config.js`:
```javascript
SERVER_PORT: 8080  // Change from 3000 to any port
```

### Modify Welcome Messages
Edit `app.js` `startChat()` function

## 🧪 Testing

Use the built-in test tool:
1. Start server: `node server.js`
2. Open: http://localhost:3000/test-api.html
3. Test your API connection

## 🐛 Troubleshooting

| Error | Solution |
|-------|----------|
| "API Token not configured" | Edit `config.js` with your token |
| "Authentication failed" | Token expired, get a new one |
| "Port already in use" | Change port in `config.js` |
| CORS errors | Use `http://localhost:3000`, not file:// |

Check browser console (F12) for detailed error messages.

## 🔒 Security

- `config.js` is in `.gitignore` (won't be committed)
- Token stays on server side, never exposed to browser
- Never share your API token publicly

## 📝 License

© 2026 Commonwealth of Pennsylvania
