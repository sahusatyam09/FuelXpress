const express = require('express');
const router = express.Router();
const User = require('../../models/user');

// ✅ Register User
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, phone, vehicle } = req.body;
        
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ success: false, message: "User already exists" });
        }

        user = new User({ name, email, password, phone, vehicle });
        await user.save();

        res.status(201).json({ 
            success: true, 
            message: "User Registered", 
            user: { name, email, _id: user._id } 
        });
    } catch (err) {
        console.error("❌ Register Error:", err.message);
        res.status(500).json({ success: false, message: "Server Error during registration" });
    }
});

// ✅ Login User
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ success: false, message: "Invalid Credentials" });
        }

        // Note: Password hashing should be used in production
        if (password && user.password !== password) {
            return res.status(400).json({ success: false, message: "Invalid Credentials" });
        }

        res.status(200).json({ 
            success: true, 
            message: "Login Successful", 
            user: { name: user.name, email: user.email, _id: user._id } 
        });
    } catch (err) {
        console.error("❌ Login Error:", err.message);
        res.status(500).json({ success: false, message: "Server Error during login" });
    }
});

// ✅ Firebase/Google OAuth Verification
router.post('/api/auth/google', async (req, res) => {
    try {
        const { user: firebaseUser } = req.body;
        const { uid, email, name, picture } = firebaseUser || {};
        
        let user = await User.findOne({ email });
        
        if (!user) {
            user = new User({
                name,
                email,
                googleId: uid,
                avatar: picture
            });
            await user.save();
        }
        
        res.json({ 
            success: true, 
            user: { 
                name: user.name, 
                email: user.email, 
                googleId: user.googleId, 
                avatar: user.avatar,
                _id: user._id 
            } 
        });
    } catch (err) {
        console.error("❌ Google Auth Error:", err.message);
        res.status(500).json({ success: false, message: "Server Error during Google Auth" });
    }
});

// ✅ Logout User
router.post('/logout', (req, res) => {
    res.status(200).json({ success: true, message: "Logged out successfully" });
});

// ✅ Update User Profile
router.patch('/api/profile', async (req, res) => {
    try {
        const { userId, name, email, phone, vehicle, location } = req.body;
        
        if (!userId) {
            return res.status(400).json({ success: false, message: "User ID is required" });
        }

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        // Check if email already taken by another user
        if (email && email !== user.email) {
            const emailExists = await User.findOne({ email });
            if (emailExists) {
                return res.status(400).json({ success: false, message: "Email already in use" });
            }
            user.email = email;
        }

        if (name) user.name = name;
        if (phone) user.phone = phone;
        if (vehicle) user.vehicle = vehicle;
        if (location) user.location = location;
        
        // Handle nested settings
        if (req.body.settings) {
            user.settings = {
                ...user.settings,
                ...req.body.settings
            };
        }

        await user.save();

        res.json({ 
            success: true, 
            message: "Profile Updated", 
            user: { 
                name: user.name, 
                email: user.email, 
                phone: user.phone, 
                vehicle: user.vehicle, 
                location: user.location,
                settings: user.settings,
                _id: user._id 
            } 
        });
    } catch (err) {
        console.error("❌ Profile Update Error:", err.message);
        res.status(500).json({ success: false, message: "Server Error during profile update" });
    }
});

module.exports = router;

