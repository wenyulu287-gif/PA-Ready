const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

// Try to load config, fallback to environment variables
let CONFIG;
try {
    CONFIG = require('./config.js');
} catch (e) {
    CONFIG = {
        API_TOKEN: process.env.COZE_API_TOKEN || 'YOUR_TOKEN_HERE',
        API_URL: 'https://v8tmjtkbqk.coze.site/stream_run',
        PROJECT_ID: '7611372400189669419',
        SERVER_PORT: 3000
    };
}

const PORT = CONFIG.SERVER_PORT;
const API_URL = CONFIG.API_URL;
const API_TOKEN = CONFIG.API_TOKEN;

// Validate token
if (!API_TOKEN || API_TOKEN === 'YOUR_TOKEN_HERE' || API_TOKEN === 'YOUR_ACTUAL_TOKEN_HERE') {
    console.error('\n❌ ERROR: API Token not configured!\n');
    console.error('Please do one of the following:');
    console.error('1. Edit config.js and set your API_TOKEN');
    console.error('2. Set environment variable: set COZE_API_TOKEN=your_token_here');
    console.error('3. Get your token from: https://www.coze.com/open/oauth/pats\n');
    process.exit(1);
}

// MIME types
const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
    // Set longer timeout for streaming responses (60 seconds)
    req.setTimeout(60000);
    res.setTimeout(60000);
    
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    // Handle preflight
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    // API Proxy endpoint
    if (req.url === '/api/chat' && req.method === 'POST') {
        let body = '';
        
        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            console.log('Received request:', body);
            
            const options = {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${API_TOKEN}`,
                    'Content-Type': 'application/json',
                    'Content-Length': Buffer.byteLength(body)
                }
            };

            const proxyReq = https.request(API_URL, options, (proxyRes) => {
                console.log('API Response Status:', proxyRes.statusCode);
                console.log('API Response Headers:', proxyRes.headers);
                
                const contentType = proxyRes.headers['content-type'] || 'application/json';
                
                // Forward status and headers
                res.writeHead(proxyRes.statusCode, {
                    'Content-Type': contentType,
                    'Access-Control-Allow-Origin': '*',
                    'Cache-Control': 'no-cache',
                    'Connection': 'keep-alive'
                });

                // Stream the response
                proxyRes.on('data', chunk => {
                    res.write(chunk);
                });

                proxyRes.on('end', () => {
                    console.log('API Response completed');
                    res.end();
                });
            });

            proxyReq.on('error', (error) => {
                console.error('Proxy error:', error);
                res.writeHead(500, { 
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*'
                });
                res.end(JSON.stringify({ error: error.message }));
            });

            proxyReq.write(body);
            proxyReq.end();
        });

        return;
    }

    // Serve static files
    let filePath = '.' + req.url;
    if (filePath === './') {
        filePath = './index.html';
    }

    const extname = String(path.extname(filePath)).toLowerCase();
    const contentType = mimeTypes[extname] || 'application/octet-stream';

    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>404 - File Not Found</h1>', 'utf-8');
            } else {
                res.writeHead(500);
                res.end('Server Error: ' + error.code);
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════╗
║                                                        ║
║   PA-Ready Server Running                              ║
║                                                        ║
║   🌐 Local:    http://localhost:${PORT}                   ║
║   📡 API Proxy: http://localhost:${PORT}/api/chat         ║
║                                                        ║
║   Press Ctrl+C to stop                                 ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
    `);
});
