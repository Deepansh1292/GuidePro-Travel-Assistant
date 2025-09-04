const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();
const { fetchRestaurantsFromSerpApi } = require('./serpapiRestaurantService');

const app = express();
const port = process.env.PORT || 8080;

// Middleware
app.use(cors());
app.use(express.json());

// Environment variables
const SERP_API_KEY = process.env.SERP_API_KEY || "4923844b3957fd24eb44a7e4b69cf31b1bb3df227fd0797a5a8c84b7533201b9";

// Restaurant API endpoint using SerpApi service
app.get('/api/restaurants', async (req, res) => {
    const { city } = req.query;
    if (!city) {
        return res.status(400).json({ error: 'City parameter is required' });
    }
    const restaurants = await fetchRestaurantsFromSerpApi(city);
    res.json(restaurants);
});

// Chatbot process endpoint for chat integration (SerpApi version)
app.post('/api/v1/process', async (req, res) => {
    const { text } = req.body;

    // More flexible intent detection (handles common typos)
    const isRestaurantIntent = /(restaura?nt|retaurant|resturant|food|dining)/i.test(text);

    // Simple city extraction (improve as needed)
    let city = null;
    const cityMatch = text.match(/in\s+([a-zA-Z\s]+)/i);
    if (cityMatch && cityMatch[1]) {
        city = cityMatch[1].trim();
    }

    // Debug logging
    console.log('Received text:', text);
    console.log('Detected intent:', isRestaurantIntent);
    console.log('Extracted city:', city);

    if (isRestaurantIntent && city) {
        try {
            // Call the SerpApi-based restaurant API
            const response = await axios.get(`http://localhost:8080/api/restaurants?city=${encodeURIComponent(city)}`);
            return res.json({
                intent: 'restaurant',
                message: `Here are some restaurants in ${city}:`,
                restaurants: response.data
            });
        } catch (error) {
            return res.json({
                intent: 'restaurant',
                message: `Sorry, I couldn't fetch restaurants for ${city}.`,
                restaurants: []
            });
        }
    }

    // Default fallback
    return res.json({
        intent: 'normal',
        message: "I'm not sure how to help with that. Please ask about restaurants in a city!"
    });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Server is running' });
});

// Start server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    console.log(`Health check available at: http://localhost:${port}/api/health`);
    console.log(`Restaurant API available at: http://localhost:${port}/api/restaurants`);
}); 