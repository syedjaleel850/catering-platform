import { useState, useEffect } from 'react';
import axios from '../utils/axios';
import { Calendar, Search, MapPin, Briefcase } from 'lucide-react';

const CatererDashboard = () => {
    const [activeTab, setActiveTab] = useState('search');
    const [searchDate, setSearchDate] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [bookingDetails, setBookingDetails] = useState('');
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const res = await axios.get('/bookings');
            setBookings(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSearchResults([]);
        try {
            const res = await axios.get(`/availability/search?date=${searchDate}`);
            setSearchResults(res.data);
            if (res.data.length === 0) setError('No students available on this date.');
        } catch (err) {
            setError('Failed to search students');
        } finally {
            setLoading(false);
        }
    };

    const handleBook = async (studentId) => {
        try {
            await axios.post('/bookings', {
                studentId,
                date: searchDate,
                details: bookingDetails
            });
            setSuccess('Booking request sent successfully!');
            setSelectedStudent(null);
            setBookingDetails('');
            fetchBookings();
            // Remove from search results maybe? Or just keep it.
        } catch (err) {
            setError(err.response?.data?.message || 'Booking failed');
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h1 className="text-3xl font-bold text-slate-900 mb-8 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">Caterer Dashboard</h1>

            <div className="border-b border-slate-200 mb-8">
                <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                    {['search', 'bookings'].map((tab) => (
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
                                {tab === 'search' ? 'Search Staff' : 'My Bookings'}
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
            {success && (
                <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 rounded-r">
                    <p className="text-sm text-green-700">{success}</p>
                </div>
            )}

            {activeTab === 'search' && (
                <div className="space-y-8">
                    {/* Search Card */}
                    <div className="bg-white shadow-sm ring-1 ring-slate-900/5 sm:rounded-xl p-8">
                        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4 items-end">
                            <div className="flex-1 w-full">
                                <label className="block text-sm font-medium leading-6 text-slate-900">Event Date</label>
                                <div className="relative mt-2 rounded-md shadow-sm">
                                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                         <Calendar className="h-5 w-5 text-slate-400" aria-hidden="true" />
                                    </div>
                                    <input 
                                        type="date" 
                                        required 
                                        className="block w-full rounded-md border-0 py-2.5 pl-10 text-slate-900 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 sm:text-sm sm:leading-6" 
                                        value={searchDate} 
                                        onChange={(e) => setSearchDate(e.target.value)} 
                                    />
                                </div>
                            </div>
                            <button 
                                type="submit" 
                                disabled={loading} 
                                className="w-full sm:w-auto inline-flex justify-center items-center rounded-md bg-primary-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 transition-colors disabled:opacity-70"
                            >
                                {loading ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Searching...
                                    </>
                                ) : 'Find Staff'}
                            </button>
                        </form>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {searchResults.map((student) => (
                            <div key={student._id} className="bg-white overflow-hidden shadow-sm ring-1 ring-slate-900/5 rounded-2xl hover:shadow-lg transition-shadow duration-300 flex flex-col">
                                <div className="p-6 flex-1">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary-400 to-accent-500 flex items-center justify-center text-white font-bold text-lg shadow-md">
                                            {student.name.charAt(0)}
                                        </div>
                                        <div className="inline-flex items-center rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
                                            Available
                                        </div>
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900 truncate mb-1">{student.name}</h3>
                                    
                                    <div className="space-y-3 mt-4">
                                        <div className="flex items-start text-sm text-slate-600">
                                            <Briefcase className="flex-shrink-0 mr-2 h-5 w-5 text-slate-400" />
                                            <span>{student.skills?.join(', ') || 'General assistant'}</span>
                                        </div>
                                        <div className="flex items-start text-sm text-slate-600">
                                            <MapPin className="flex-shrink-0 mr-2 h-5 w-5 text-slate-400" />
                                            <span>{student.location || 'Flexible location'}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 mt-auto">
                                    {selectedStudent === student._id ? (
                                        <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                            <textarea
                                                className="block w-full rounded-md border-0 py-2 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 sm:text-sm sm:leading-6"
                                                placeholder="Enter event details..."
                                                rows={2}
                                                value={bookingDetails}
                                                onChange={(e) => setBookingDetails(e.target.value)}
                                            />
                                            <div className="flex space-x-2">
                                                <button onClick={() => handleBook(student._id)} className="flex-1 bg-green-600 text-white px-3 py-2 rounded-lg text-xs font-medium hover:bg-green-700 shadow-sm transition-colors">Confirm</button>
                                                <button onClick={() => setSelectedStudent(null)} className="flex-1 bg-white text-slate-700 border border-slate-300 px-3 py-2 rounded-lg text-xs font-medium hover:bg-slate-50 transition-colors">Cancel</button>
                                            </div>
                                        </div>
                                    ) : (
                                        <button 
                                            onClick={() => setSelectedStudent(student._id)} 
                                            className="w-full bg-white border border-slate-300 rounded-lg shadow-sm py-2.5 px-4 inline-flex justify-center items-center text-sm font-semibold text-slate-700 hover:bg-primary-50 hover:text-primary-700 hover:border-primary-200 transition-all"
                                        >
                                            Book This Student
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'bookings' && (
                <div className="bg-white shadow-sm ring-1 ring-slate-900/5 sm:rounded-xl overflow-hidden">
                     <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50">
                        <h3 className="text-base font-semibold leading-6 text-slate-900">Your Booking History</h3>
                    </div>
                    <ul className="divide-y divide-slate-100">
                        {bookings.length === 0 ? (
                             <li className="px-6 py-10 text-center text-slate-500 italic">No bookings made yet. Search for staff to get started.</li>
                        ) : (
                            bookings.map((booking) => (
                                <li key={booking._id} className="px-6 py-4 hover:bg-slate-50 transition-colors">
                                    <div className="flex items-center justify-between">
                                        <div className="flex flex-col">
                                            <p className="text-sm font-semibold text-primary-600">{booking.studentId?.name}</p>
                                            <div className="flex items-center gap-2 mt-1">
                                                <Calendar className="h-4 w-4 text-slate-400" />
                                                <p className="text-sm text-slate-600">{new Date(booking.date).toLocaleDateString()}</p>
                                            </div>
                                            {booking.details && (
                                                <p className="text-xs text-slate-500 mt-2 pl-2 border-l-2 border-slate-200 line-clamp-1">{booking.details}</p>
                                            )}
                                        </div>
                                        <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${
                                            booking.status === 'accepted' ? 'bg-green-50 text-green-700 ring-green-600/20' : 
                                            booking.status === 'pending' ? 'bg-yellow-50 text-yellow-800 ring-yellow-600/20' : 
                                            'bg-red-50 text-red-700 ring-red-600/20'
                                        }`}>
                                            {booking.status.toUpperCase()}
                                        </span>
                                    </div>
                                </li>
                            ))
                        )}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default CatererDashboard;
