import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Load environment variables from .env file
dotenv.config({ path: './secretkey.env' });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(__dirname));
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'Server is running!' });
});

// Chat endpoint
app.post("/chat", async (req, res) => {
    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ error: "Message is required" });
    }

    // Check if API key is loaded
    if (!process.env.OPENAI_API_KEY) {
        console.error("OPENAI_API_KEY not found in environment variables");
        return res.status(500).json({ error: "API key not configured" });
    }

    try {
        console.log("Sending request to OpenAI with message:", message);
        
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [
                    { 
                        role: "system", 
                        content: "You are a supportive, empathetic mental health assistant. Provide helpful, caring responses while being mindful that you're not a replacement for professional therapy. Keep responses under 200 words and always encourage seeking professional help when appropriate." 
                    },
                    { role: "user", content: message }
                ],
                max_tokens: 200,
                temperature: 0.7
            })
        });

        if (!response.ok) {
            const errorData = await response.text();
            console.error("OpenAI API error:", response.status, errorData);
            return res.status(500).json({ error: "Failed to get response from AI service" });
        }

        const data = await response.json();
        console.log("OpenAI API response received successfully");

        if (!data.choices || data.choices.length === 0) {
            console.error("No choices in API response:", data);
            return res.json({ reply: "I'm sorry, I couldn't generate a response right now. Please try again." });
        }

        const reply = data.choices[0].message.content;
        res.json({ reply });

    } catch (error) {
        console.error("Error in /chat endpoint:", error);
        res.status(500).json({ error: "Internal server error. Please try again later." });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Mental Health Chatbot Server running on http://localhost:${PORT}`);
    console.log(`📁 Serving static files from: ${__dirname}`);
    console.log(`🔑 API Key loaded: ${process.env.OPENAI_API_KEY ? 'Yes' : 'No'}`);
});