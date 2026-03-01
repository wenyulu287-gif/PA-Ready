// Configuration - Using local proxy to avoid CORS
const API_CONFIG = {
    url: window.location.origin + "/api/chat",
    projectId: "7611372400189669419"
};

// State management
let sessionId = generateSessionId();
let isProcessing = false;

// DOM Elements
const welcomeSection = document.getElementById('welcomeSection');
const chatSection = document.getElementById('chatSection');
const messagesContainer = document.getElementById('messagesContainer');
const userInput = document.getElementById('userInput');
const sendButton = document.getElementById('sendButton');
const typingIndicator = document.getElementById('typingIndicator');
const charCount = document.getElementById('charCount');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    configureMarked();
});

function configureMarked() {
    // Configure marked.js options
    marked.setOptions({
        breaks: true,        // Convert \n to <br>
        gfm: true,          // GitHub Flavored Markdown
        headerIds: false,   // Don't add IDs to headers
        mangle: false       // Don't escape email addresses
    });
}

function setupEventListeners() {
    // Input handling
    userInput.addEventListener('input', handleInputChange);
    userInput.addEventListener('keydown', handleKeyPress);
    
    // Auto-resize textarea
    userInput.addEventListener('input', autoResizeTextarea);
}

function handleInputChange(e) {
    const length = e.target.value.length;
    charCount.textContent = `${length}/1000`;
    
    // Update button state
    sendButton.disabled = length === 0 || isProcessing;
}

function handleKeyPress(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
}

function autoResizeTextarea() {
    userInput.style.height = 'auto';
    userInput.style.height = Math.min(userInput.scrollHeight, 120) + 'px';
}

// Session management
function generateSessionId() {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substring(2, 11);
}

// Chat functions
function startChat(type) {
    welcomeSection.style.display = 'none';
    chatSection.style.display = 'flex';
    
    // Add initial greeting based on type
    const greetings = {
        licenses: "Hello! I'm here to help you with licenses and permits in Pennsylvania. What specific license or permit are you looking for?",
        business: "Welcome! I can assist you with business services in Pennsylvania. What would you like to know about starting or managing your business?",
        general: "Hi! I'm your PA-Ready assistant. How can I help you with Pennsylvania government services today?"
    };
    
    addMessage('assistant', greetings[type] || greetings.general);
    userInput.focus();
}

function addMessage(role, content) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = role === 'user' ? '👤' : '🤖';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    if (role === 'user') {
        // User messages: plain text
        contentDiv.textContent = content;
    } else {
        // Assistant messages: render Markdown
        const html = marked.parse(content);
        contentDiv.innerHTML = DOMPurify.sanitize(html);
    }
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(contentDiv);
    
    messagesContainer.appendChild(messageDiv);
    scrollToBottom();
}

function scrollToBottom() {
    const chatContainer = messagesContainer.parentElement;
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

async function sendMessage() {
    const message = userInput.value.trim();
    
    if (!message || isProcessing) return;
    
    // Add user message
    addMessage('user', message);
    
    // Clear input
    userInput.value = '';
    charCount.textContent = '0/1000';
    userInput.style.height = 'auto';
    
    // Disable input
    isProcessing = true;
    sendButton.disabled = true;
    userInput.disabled = true;
    
    // Show typing indicator
    typingIndicator.style.display = 'flex';
    scrollToBottom();
    
    try {
        await streamResponse(message);
    } catch (error) {
        console.error('Error:', error);
        addMessage('assistant', 'I apologize, but I encountered an error processing your request. Please try again.');
    } finally {
        // Re-enable input
        isProcessing = false;
        sendButton.disabled = false;
        userInput.disabled = false;
        typingIndicator.style.display = 'none';
        userInput.focus();
    }
}

async function streamResponse(prompt) {
    const headers = {
        "Content-Type": "application/json"
    };
    
    const body = {
        content: {
            query: {
                prompt: [{
                    type: "text",
                    content: {
                        text: prompt
                    }
                }]
            }
        },
        type: "query",
        session_id: sessionId,
        project_id: API_CONFIG.projectId
    };
    
    console.log('Sending request:', prompt);
    
    const response = await fetch(API_CONFIG.url, {
        method: "POST",
        headers,
        body: JSON.stringify(body)
    });
    
    if (!response.ok) {
        const errorText = await response.text();
        console.error('Error:', errorText);
        throw new Error(`Request failed: ${response.status}`);
    }
    
    // Handle SSE stream
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let fullAnswer = '';
    let messageElement = null;
    
    while (true) {
        const { done, value } = await reader.read();
        
        if (done) break;
        
        buffer += decoder.decode(value, { stream: true });
        
        // Split by event boundaries
        const lines = buffer.split('\n');
        buffer = lines.pop() || ''; // Keep incomplete line in buffer
        
        for (const line of lines) {
            if (line.startsWith('data:')) {
                const jsonStr = line.slice(5).trim();
                
                try {
                    const data = JSON.parse(jsonStr);
                    
                    // Extract answer from the response
                    if (data.type === 'answer' && data.content && data.content.answer) {
                        const chunk = data.content.answer;
                        fullAnswer += chunk;
                        
                        // Create message element on first chunk
                        if (!messageElement) {
                            typingIndicator.style.display = 'none';
                            messageElement = createMessageElement();
                        }
                        
                        // Update message content in real-time
                        updateMessageContent(messageElement, fullAnswer);
                        scrollToBottom();
                    }
                    
                    // Handle completion
                    if (data.type === 'message_end') {
                        console.log('Stream completed');
                        break;
                    }
                } catch (e) {
                    // Ignore parse errors for non-JSON lines
                }
            }
        }
    }
    
    // If no message was created, show default
    if (!messageElement) {
        addMessage('assistant', 'I received your message. How can I help you?');
    }
}

function createMessageElement() {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message assistant';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = '🤖';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = '';
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(contentDiv);
    messagesContainer.appendChild(messageDiv);
    
    return messageDiv;
}

function updateMessageContent(messageElement, content) {
    const contentDiv = messageElement.querySelector('.message-content');
    // Render Markdown in real-time
    const html = marked.parse(content);
    contentDiv.innerHTML = DOMPurify.sanitize(html);
}

function resetChat() {
    // Confirm reset
    if (messagesContainer.children.length > 0) {
        if (!confirm('Are you sure you want to start a new conversation?')) {
            return;
        }
    }
    
    // Clear messages
    messagesContainer.innerHTML = '';
    
    // Generate new session
    sessionId = generateSessionId();
    
    // Show welcome screen
    chatSection.style.display = 'none';
    welcomeSection.style.display = 'block';
    
    // Reset input
    userInput.value = '';
    charCount.textContent = '0/1000';
    userInput.style.height = 'auto';
}
