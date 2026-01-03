import { useState, useEffect } from 'react';
import axios from '../utils/axios';
import { Calendar, Check, X } from 'lucide-react';

const StudentDashboard = () => {
    const [activeTab, setActiveTab] = useState('availability');
    const [availabilities, setAvailabilities] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [newDate, setNewDate] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [availRes, bookingRes] = await Promise.all([
                axios.get('/availability'),
                axios.get('/bookings')
            ]);
            setAvailabilities(availRes.data);
            setBookings(bookingRes.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleSetAvailability = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await axios.post('/availability', { date: newDate });
            setNewDate('');
            fetchData(); // Refresh
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to set availability');
        }
    };

    const handleBookingAction = async (id, status) => {
        try {
            await axios.put(`/bookings/${id}`, { status });
            fetchData();
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <div className="p-8 text-center text-slate-500">Loading dashboard...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h1 className="text-3xl font-bold text-slate-900 mb-8 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">Student Dashboard</h1>

            {/* Tabs */}
            <div className="border-b border-slate-200 mb-8">
                <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                    {['availability', 'bookings'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`
                                group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm capitalize transition-colors
                                ${activeTab === tab
                                    ? 'border-primary-500 text-primary-600'
                                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}
                            `}
                        >
                            <span className={activeTab === tab ? 'text-primary-600' : 'group-hover:text-slate-700'}>
                                {tab === 'availability' ? 'My Availability' : 'My Bookings'}
                            </span>
                        </button>
                    ))}
                </nav>
            </div>

            {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-r">
                    <p className="text-sm text-red-700">{error}</p>
                </div>
            )}

            {activeTab === 'availability' && (
                <div className="space-y-8">
                    {/* Set Availability Card */}
                    <div className="bg-white shadow-sm ring-1 ring-slate-900/5 sm:rounded-xl p-8 transition-shadow hover:shadow-md">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="text-xl font-semibold leading-6 text-slate-900">Set Availability</h3>
                                <p className="mt-1 text-sm text-slate-500">Choose dates you are free to work at catering events.</p>
                            </div>
                            <div className="hidden sm:block">
                                <span className="inline-flex items-center rounded-full bg-primary-50 px-2 py-1 text-xs font-medium text-primary-700 ring-1 ring-inset ring-primary-700/10">Active</span>
                            </div>
                        </div>
                        <form onSubmit={handleSetAvailability} className="mt-4 flex flex-col sm:flex-row gap-4 items-end">
                            <div className="w-full sm:max-w-xs">
                                <label htmlFor="date" className="block text-sm font-medium leading-6 text-slate-900">Select Date</label>
                                <input
                                    type="date"
                                    id="date"
                                    required
                                    className="mt-2 block w-full rounded-md border-0 py-2.5 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 sm:text-sm sm:leading-6"
                                    value={newDate}
                                    onChange={(e) => setNewDate(e.target.value)}
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full sm:w-auto rounded-md bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 transition-colors"
                            >
                                Mark Available
                            </button>
                        </form>
                    </div>

                    {/* Availability List */}
                    <div className="bg-white shadow-sm ring-1 ring-slate-900/5 sm:rounded-xl overflow-hidden">
                        <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50">
                            <h3 className="text-base font-semibold leading-6 text-slate-900">Marked Availability</h3>
                        </div>
                        <ul className="divide-y divide-slate-100">
                            {availabilities.length === 0 ? (
                                <li className="px-6 py-10 text-center text-slate-500 italic">No availability set yet. Start by adding a date above.</li>
                            ) : (
                                availabilities.map((avail) => (
                                    <li key={avail._id} className="px-6 py-4 flex justify-between items-center hover:bg-slate-50 transition-colors">
                                        <div className="flex items-center gap-x-4">
                                            <div className={`p-2 rounded-lg ${avail.isBooked ? 'bg-green-100 text-green-600' : 'bg-primary-100 text-primary-600'}`}>
                                                <Calendar size={20} />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-semibold text-slate-900">
                                                    {new Date(avail.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                                </span>
                                                <span className="text-xs text-slate-500">
                                                     {avail.isBooked ? 'Job Scheduled' : 'Open for offers'}
                                                </span>
                                            </div>
                                        </div>
                                        {avail.isBooked ? (
                                             <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                                                Booked
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center rounded-md bg-slate-50 px-2 py-1 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-500/10">
                                                Available
                                            </span>
                                        )}
                                    </li>
                                ))
                            )}
                        </ul>
                    </div>
                </div>
            )}

            {activeTab === 'bookings' && (
                <div className="space-y-6">
                     <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {bookings.length === 0 ? (
                            <div className="col-span-full text-center py-16 bg-white rounded-xl border-2 border-dashed border-slate-200">
                                <p className="text-slate-500">No bookings yet.</p>
                            </div>
                        ) : (
                            bookings.map((booking) => (
                                <div key={booking._id} className="relative flex flex-col bg-white p-6 rounded-2xl shadow-sm ring-1 ring-slate-900/5 hover:shadow-md transition-shadow">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={`
                                            inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset
                                            ${booking.status === 'accepted' ? 'bg-green-50 text-green-700 ring-green-600/20' : 
                                              booking.status === 'rejected' ? 'bg-red-50 text-red-700 ring-red-600/20' : 
                                              'bg-yellow-50 text-yellow-800 ring-yellow-600/20'}
                                        `}>
                                            {booking.status.toUpperCase()}
                                        </div>
                                         <p className="text-xs text-slate-500 font-medium">
                                            {new Date(booking.date).toLocaleDateString()}
                                        </p>
                                    </div>
                                    
                                    <h4 className="text-lg font-bold text-slate-900 truncate mb-1">
                                        {booking.catererId?.companyName || 'Caterer Job'}
                                    </h4>
                                    <p className="text-sm text-slate-500 line-clamp-2 mb-6 min-h-[2.5rem]">
                                        {booking.details || "No special details provided for this event."}
                                    </p>

                                    {booking.status === 'pending' && (
                                        <div className="mt-auto flex gap-3 pt-4 border-t border-slate-100">
                                            <button
                                                onClick={() => handleBookingAction(booking._id, 'accepted')}
                                                className="flex-1 inline-flex justify-center items-center px-3 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-green-600 hover:bg-green-700 transition-colors shadow-sm"
                                            >
                                                <Check size={16} className="mr-1.5" /> Accept
                                            </button>
                                            <button
                                                onClick={() => handleBookingAction(booking._id, 'rejected')}
                                                className="flex-1 inline-flex justify-center items-center px-3 py-2 border border-slate-200 text-sm font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50 hover:text-red-600 transition-colors shadow-sm"
                                            >
                                                <X size={16} className="mr-1.5" /> Reject
                                            </button>
                                        </div>
                                    )}
                                    {booking.status !== 'pending' && (
                                         <div className="mt-auto pt-4 border-t border-slate-100 text-center">
                                            <span className="text-xs text-slate-400 font-medium">Action completed</span>
                                         </div>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudentDashboard;
