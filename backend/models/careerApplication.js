const mongoose = require('mongoose');

const careerApplicationSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    role: { type: String, required: true },
    portfolioLink: { type: String },
    coverLetter: { type: String },
    status: { type: String, enum: ['New', 'Reviewed', 'Interviewing', 'Rejected', 'Hired'], default: 'New' }
}, { timestamps: true });

module.exports = mongoose.model('CareerApplication', careerApplicationSchema);
