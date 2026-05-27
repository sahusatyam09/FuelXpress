const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect("mongodb+srv://satyamsahu244005_db_user:hn8A8FBDXMPk6LE5@cluster0.vqzb8y5.mongodb.net/fuelxpress");
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (err) {
        console.error(`❌ DB Error: ${err.message}`);
        console.warn(`⚠️  Continuing without database...`);
        // process.exit(1);
    }
};

module.exports = connectDB;
