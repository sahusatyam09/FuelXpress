const express = require('express');
const router = express.Router();
const CareerApplication = require('../../models/careerApplication');

// ✅ Submit Job Application
router.post('/apply', async (req, res) => {
    try {
        const { name, email, phone, role, portfolioLink, coverLetter } = req.body;
        
        if (!name || !email || !phone || !role) {
            return res.status(400).json({ success: false, message: 'Missing required fields' });
        }

        const newApplication = new CareerApplication({
            name, email, phone, role, portfolioLink, coverLetter
        });

        await newApplication.save();

        res.status(201).json({ success: true, message: 'Application submitted successfully' });

    } catch (err) {
        console.error("Career Application Error:", err);
        res.status(500).json({ success: false, message: 'Error submitting application' });
    }
});

module.exports = router;
