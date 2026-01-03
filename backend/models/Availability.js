const mongoose = require('mongoose');

const AvailabilitySchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: Date, required: true },
    isBooked: { type: Boolean, default: false }
}, { timestamps: true });

// Ensure a student can't mark same date twice
AvailabilitySchema.index({ userId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Availability', AvailabilitySchema);
