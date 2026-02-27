// index.js

const express = require('express');
const axios = require('axios');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to check API Key
app.use((req, res, next) => {
    const apiKey = req.headers['x-api-key'];
    if (!apiKey || apiKey !== process.env.API_KEY) {
        return res.status(403).json({ error: 'Forbidden. Invalid API Key.' });
    }
    next();
});

// Function to check remote session
const checkRemoteSession = async (sessionId) => {
    try {
        const response = await axios.get(`https://remote-session-checker.com/sessions/${sessionId}`);
        return response.data.active;
    } catch (error) {
        console.error('Error checking session:', error);
        return false;
    }
};

// Endpoint to generate WhatsApp session
app.post('/generate-session', async (req, res) => {
    const { sessionId } = req.body;

    // Check for the existence of the session
    const isActive = await checkRemoteSession(sessionId);
    if (!isActive) {
        return res.status(404).json({ error: 'Session not found.' });
    }

    // Logic to generate or return the session
    // ...
    res.status(200).json({ message: 'Session generated successfully.' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
