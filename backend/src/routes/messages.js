const express = require('express');
const router = express.Router();
const Message = require('../../models/message');

// ✅ Contact & Careers
router.post('/contact', async (req, res) => {
    try {
        const message = new Message(req.body);
        await message.save();
        res.status(201).json({ success: true, message: "Message Received" });
    } catch (err) {
        console.error("❌ Error saving message:", err.message);
        res.status(400).json({ success: false, error: err.message });
    }
});

module.exports = router;
