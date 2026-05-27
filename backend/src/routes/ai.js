const express = require('express');
const router = express.Router();

// ✅ AI Routing API Proxy
router.post('/routing/optimize', async (req, res) => {
    const { coordinates } = req.body;
    const ORS_API_KEY = process.env.ORS_API_KEY || 'YOUR_KEY_HERE';

    if (!coordinates || coordinates.length < 2) {
        return res.status(400).json({ error: "At least 2 coordinate pairs are required." });
    }

    if (ORS_API_KEY === 'YOUR_KEY_HERE') {
        return res.json({
            type: "FeatureCollection",
            features: [{
                geometry: {
                    type: "LineString",
                    coordinates: coordinates
                },
                properties: { 
                    summary: { distance: 12400, duration: 1800 },
                    label: "Demo Mode (Direct Path)"
                }
            }]
        });
    }

    try {
        const response = await fetch('https://api.openrouteservice.org/v2/directions/driving-car/geojson', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': ORS_API_KEY
            },
            body: JSON.stringify({ coordinates })
        });

        const data = await response.json();
        res.json(data);
    } catch (err) {
        console.error("Routing Error:", err.message);
        res.status(500).json({ error: "Failed to fetch route from AI provider" });
    }
});

// ✅ AI Logistics Assistant
router.post('/ai/analyze', async (req, res) => {
    const { context, message } = req.body;
    const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || 'YOUR_KEY_HERE';

    if (OPENROUTER_API_KEY === 'YOUR_KEY_HERE') {
        return res.status(401).json({ error: "AI Assistant API Key missing. Please set OPENROUTER_API_KEY in .env" });
    }

    try {
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
                'HTTP-Referer': 'http://localhost:3000',
                'X-Title': 'FuelXpress AI'
            },
            body: JSON.stringify({
                model: 'meta-llama/llama-3-8b-instruct',
                messages: [
                    {
                        role: 'system',
                        content: `You are the FuelXpress AI Logistics Assistant. You help fleet managers optimize fuel deliveries. 
                        Current Context: 
                        - Tanker Location: ${JSON.stringify(context.tankerPos)}
                        - Pending Orders: ${JSON.stringify(context.orders)}
                        Be strategic, professional, and practical. Keep responses concise.`
                    },
                    {
                        role: 'user',
                        content: message || "Analyze the current fleet status and provide any strategic suggestions."
                    }
                ]
            })
        });

        const data = await response.json();
        res.json(data);
    } catch (err) {
        console.error("AI Assistant Error:", err.message);
        res.status(500).json({ error: "AI Assistant failed to respond" });
    }
});

module.exports = router;
