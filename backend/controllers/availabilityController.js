const Availability = require('../models/Availability');

exports.setAvailability = async (req, res) => {
    try {
        const { date } = req.body;
        // Check if already exists
        const existing = await Availability.findOne({ userId: req.user.id, date });
        if (existing) {
            return res.status(400).json({ message: 'Availability already set for this date' });
        }

        const newAvailability = new Availability({
            userId: req.user.id,
            date,
            isBooked: false
        });
        await newAvailability.save();
        res.status(201).json(newAvailability);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getAvailability = async (req, res) => {
    try {
        const availability = await Availability.find({ userId: req.user.id }).sort({ date: 1 });
        res.json(availability);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Search for students available on a date
exports.searchStudents = async (req, res) => {
    try {
        const { date } = req.query;
        if (!date) return res.status(400).json({ message: 'Date is required' });

        // Parse date to start of day and end of day to match strictly or just match string if stored as ISO
        // Assuming date is sent as YYYY-MM-DD or ISO string.
        // Let's assume strict match for now or range. 
        // Better: matching the exact stored date (if stored as YYYY-MM-DD with 00:00:00)
        
        const searchDate = new Date(date);
        
        const availabilities = await Availability.find({ 
            date: searchDate, 
            isBooked: false 
        }).populate('userId', 'name email phone skills role location');
        
        // Filter out if user role is not student
        const students = availabilities
            .filter(a => a.userId && a.userId.role === 'student')
            .map(a => ({ ...a.userId._doc, availabilityId: a._id }));
        
        res.json(students);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
