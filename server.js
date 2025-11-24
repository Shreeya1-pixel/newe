const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Data file path
const DATA_DIR = path.join(__dirname, 'data');
const EMAILS_FILE = path.join(DATA_DIR, 'emails.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initialize emails file if it doesn't exist
if (!fs.existsSync(EMAILS_FILE)) {
    fs.writeFileSync(EMAILS_FILE, JSON.stringify([], null, 2));
}

// Helper function to read emails
function readEmails() {
    try {
        const data = fs.readFileSync(EMAILS_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading emails file:', error);
        return [];
    }
}

// Helper function to write emails
function writeEmails(emails) {
    try {
        fs.writeFileSync(EMAILS_FILE, JSON.stringify(emails, null, 2));
        return true;
    } catch (error) {
        console.error('Error writing emails file:', error);
        return false;
    }
}

// API endpoint to store email
app.post('/api/subscribe', (req, res) => {
    const { email } = req.body;
    
    // Validate email
    if (!email || typeof email !== 'string') {
        return res.status(400).json({ 
            success: false, 
            message: 'Email is required' 
        });
    }
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ 
            success: false, 
            message: 'Invalid email format' 
        });
    }
    
    const emails = readEmails();
    const normalizedEmail = email.toLowerCase().trim();
    
    // Check if email already exists
    if (emails.some(e => e.email === normalizedEmail)) {
        return res.status(409).json({ 
            success: false, 
            message: 'This email is already registered' 
        });
    }
    
    // Add new email with timestamp
    const newEntry = {
        email: normalizedEmail,
        timestamp: new Date().toISOString(),
        id: Date.now().toString()
    };
    
    emails.push(newEntry);
    
    if (writeEmails(emails)) {
        console.log(`New email subscription: ${normalizedEmail}`);
        res.status(200).json({ 
            success: true, 
            message: 'Email saved successfully' 
        });
    } else {
        res.status(500).json({ 
            success: false, 
            message: 'Failed to save email' 
        });
    }
});

// API endpoint to get all emails (for admin purposes)
app.get('/api/emails', (req, res) => {
    const emails = readEmails();
    res.json({ 
        success: true, 
        count: emails.length, 
        emails: emails 
    });
});

// Serve index.html for all routes
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📧 Emails will be stored in: ${EMAILS_FILE}`);
});






