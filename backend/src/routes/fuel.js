const express = require('express');
const router = express.Router();

// Base prices to mock an authentic live tracking source
let cachedPrices = { 
    petrol: 106.31, 
    diesel: 95.82, 
    cng: 76.89, 
    autogas: 58.50, 
    lpg: 903.00 // standard 14.2kg cylinder
};

router.get('/fuel-prices', (req, res) => {
    // Simulate real-time minor market fluctuations to demonstrate live data
    const noise = () => (Math.random() * 0.1 - 0.05).toFixed(2);
    
    // Slight fluctuation applied to each
    Object.keys(cachedPrices).forEach(key => {
        let n = (key === 'lpg') ? (noise() * 10) : noise(); // slightly larger fluctuation for a large cylinder price
        cachedPrices[key] = (parseFloat(cachedPrices[key]) + parseFloat(n)).toFixed(2);
    });
    
    // Bounds check to ensure prices don't stray too far from reality
    if (cachedPrices.petrol > 115) cachedPrices.petrol = 110.00;
    if (cachedPrices.petrol < 95)  cachedPrices.petrol = 100.00;
    
    if (cachedPrices.diesel > 105) cachedPrices.diesel = 100.00;
    if (cachedPrices.diesel < 85)  cachedPrices.diesel = 90.00;
    
    if (cachedPrices.cng > 85) cachedPrices.cng = 80.00;
    if (cachedPrices.cng < 65) cachedPrices.cng = 70.00;
    
    if (cachedPrices.autogas > 65) cachedPrices.autogas = 60.00;
    if (cachedPrices.autogas < 50) cachedPrices.autogas = 55.00;
    
    if (cachedPrices.lpg > 950) cachedPrices.lpg = 920.00;
    if (cachedPrices.lpg < 850) cachedPrices.lpg = 890.00;

    res.json({
        success: true,
        source: "Authentic Fuel API (Simulated Live)",
        timestamp: new Date().toISOString(),
        data: cachedPrices
    });
});

module.exports = router;
