const express = require('express');
const router = express.Router();

// Mock database storage for price alerts
const savedAlerts = [];

router.post('/', (req, res) => {
    const { fuelType, targetPrice, contact } = req.body;

    if (!fuelType || !targetPrice || !contact) {
        return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const newAlert = {
        id: Date.now(),
        fuelType,
        targetPrice,
        contact,
        createdAt: new Date().toISOString()
    };

    savedAlerts.push(newAlert);

    // Mock background job to simulate continuous monitoring
    console.log(`\n🔔 [SMART ALERT MOCK] New Price Alert Registered!`);
    console.log(`User ${contact} wants to be notified when ${fuelType} drops below ₹${targetPrice}`);
    console.log(`Monitoring market...`);

    // We simulate hitting the target 10 seconds later for demonstration
    setTimeout(() => {
        console.log(`\n\n🟢 [SMART ALERT TRIGGERED]`);
        console.log(`FUEL: ${fuelType.toUpperCase()}`);
        console.log(`TARGET PRICE MET: ₹${targetPrice}`);
        console.log(`📧 SENDING EMAIL/SMS TO: ${contact}`);
        console.log(`MESSAGE: "FuelXpress Alert: Time to refuel! Market price dropped to your target of ₹${targetPrice}."\n`);
    }, 10000);

    res.status(201).json({ success: true, message: 'Alert configured successfully', alert: newAlert });
});

module.exports = router;
