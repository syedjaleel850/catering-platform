const Booking = require('../models/Booking');
const Availability = require('../models/Availability');

exports.createBooking = async (req, res) => {
    try {
        const { studentId, date, details } = req.body;
        const catererId = req.user.id;

        // Verify availability
        // We need to ensure date parses correctly
        const availability = await Availability.findOne({ userId: studentId, date: new Date(date) });
        
        // If strict availability check is required:
        if (!availability) {
             return res.status(400).json({ message: 'Student is not available on this date' });
        }
        if (availability.isBooked) {
            return res.status(400).json({ message: 'Student is already booked' });
        }

        const booking = new Booking({
            catererId,
            studentId,
            date: new Date(date),
            details
        });

        await booking.save();
        res.status(201).json(booking);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getBookings = async (req, res) => {
    try {
        let query = {};
        if (req.user.role === 'caterer') {
            query.catererId = req.user.id;
        } else {
            query.studentId = req.user.id;
        }
        
        const bookings = await Booking.find(query)
            .populate('catererId', 'name companyName email phone')
            .populate('studentId', 'name email phone skills')
            .sort({ date: 1 });
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const booking = await Booking.findById(req.params.id);
        
        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        
        if (req.user.id !== booking.studentId.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        booking.status = status;
        await booking.save();

        if (status === 'accepted') {
            await Availability.updateOne({ userId: booking.studentId, date: booking.date }, { isBooked: true });
        } else if (status === 'rejected') {
            // make available again if it was booked? It wasn't marked booked yet, so fine.
        }

        res.json(booking);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
