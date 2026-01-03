const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['student', 'caterer'], required: true },
    phone: String,
    // Fields for Student
    skills: [String],
    // Fields for Caterer
    companyName: String,
    location: String
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
