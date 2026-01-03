const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
    catererId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: Date, required: true },
    status: { type: String, enum: ['pending', 'accepted', 'rejected', 'completed'], default: 'pending' },
    details: String
}, { timestamps: true });

module.exports = mongoose.model('Booking', BookingSchema);
