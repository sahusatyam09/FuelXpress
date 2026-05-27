const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: false }, // Optional for Google users
    googleId: { type: String, unique: true, sparse: true },
    avatar: { type: String },
    phone: { type: String, match: /^[0-9]{10}$/ },
    vehicle: { type: String, match: /^[A-Za-z0-9\s-]{4,15}$/ },
    location: { type: String },
    settings: {
        appearance: { type: String, enum: ['light', 'dark', 'system'], default: 'system' },
        notifications: {
            email: { type: Boolean, default: true },
            sms: { type: Boolean, default: false },
            push: { type: Boolean, default: true }
        },
        marketing: {
            newsletter: { type: Boolean, default: false }
        }
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);