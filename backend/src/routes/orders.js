const express = require('express');
const router = express.Router();
const Order = require('../../models/order');
const User = require('../../models/user');

// ✅ Place Order
router.post('/order', async (req, res) => {
    try {
        const { email, ...orderData } = req.body;
        if (email) {
            const user = await User.findOne({ email });
            if (user) orderData.userId = user._id;
        }
        const order = new Order(orderData);
        await order.save();
        res.json({ success: true, message: "Order Placed", order });
    } catch (err) {
        res.status(500).json({ success: false, message: "Error placing order", error: err.message });
    }
});

// ✅ Fetch All Orders
router.get('/api/orders', async (req, res) => {
    try {
        const { userId } = req.query;
        let query = {};
        if (userId) {
            query.userId = userId;
        }
        const orders = await Order.find(query).sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: "❌ Error fetching orders" });
    }
});

module.exports = router;
