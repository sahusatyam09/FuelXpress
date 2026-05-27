const express = require('express');
const router = express.Router();
const Order = require('../../models/order');
const User = require('../../models/user');
const Message = require('../../models/message');
const CareerApplication = require('../../models/careerApplication');

// Middleware to check if the user is the Master Admin
// In a full production app, this would use JWT and decoded token roles.
// Since we are not altering the auth system, the frontend sends the email in headers.
const requireAdmin = (req, res, next) => {
    const adminEmail = req.headers['x-admin-email'];
    if (adminEmail === 'sahusatyam244005@gmail.com') {
        next();
    } else {
        res.status(403).json({ success: false, message: 'Forbidden: Admin access strictly required.' });
    }
};

// ✅ Fetch Admin Dashboard Aggregated Stats
router.get('/stats', requireAdmin, async (req, res) => {
    try {
        // Aggregate Orders
        const allOrders = await Order.find().sort({ createdAt: -1 }).populate('userId', 'name email phone vehicle');
        
        const totalRevenue = allOrders.reduce((sum, o) => sum + (o.totalPrice || 0), 0);
        const totalFuelVolume = allOrders.reduce((sum, o) => sum + (o.quantity || 0), 0);

        // Aggregate Users
        const allUsers = await User.find().sort({ createdAt: -1 });
        const recentSignupsCount = allUsers.filter(u => {
            const oneWeekAgo = new Date();
            oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
            return new Date(u.createdAt) > oneWeekAgo;
        }).length;

        // Aggregate Messages and Career Apps
        const allMessages = await Message.find().sort({ createdAt: -1 });
        const allCareers = await CareerApplication.find().sort({ createdAt: -1 });
        
        // Group Orders for queue pie chart or tables
        const activeOrders = allOrders.filter(o => o.status === 'Pending' || o.status === 'In Transit');

        res.json({
            success: true,
            data: {
                metrics: {
                    totalRevenue,
                    totalFuelVolume,
                    totalOrders: allOrders.length,
                    activeOrdersCount: activeOrders.length,
                    totalUsers: allUsers.length,
                    recentSignupsCount,
                    totalMessages: allMessages.length,
                    totalJobApps: allCareers.length,
                },
                detailed: {
                    recentOrders: allOrders,
                    recentUsers: allUsers,
                    messages: allMessages,
                    careerApps: allCareers
                }
            }
        });

    } catch (err) {
        console.error("Admin Stats Error:", err);
        res.status(500).json({ success: false, message: "Error fetching admin stats" });
    }
});

module.exports = router;
