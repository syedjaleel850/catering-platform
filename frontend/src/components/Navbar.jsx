import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/50 shadow-sm transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    {/* Logo Area */}
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 flex items-center gap-2 group">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:shadow-primary-500/30 transition-shadow">
                                C
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">
                                CateringConnect
                            </span>
                        </Link>
                    </div>

                    {/* Navigation Links */}
                    <div className="flex items-center space-x-6">
                        {user ? (
                            <>
                                <Link 
                                    to={user.role === 'student' ? '/student-dashboard' : '/caterer-dashboard'} 
                                    className="text-slate-600 hover:text-primary-600 transition-colors px-3 py-2 rounded-lg text-sm font-medium hover:bg-slate-50"
                                >
                                    Dashboard
                                </Link>
                                <div className="flex items-center pl-4 border-l border-slate-200 ml-2 space-x-4">
                                    <div className="hidden sm:flex flex-col items-end">
                                        <span className="text-sm font-semibold text-slate-800 leading-tight">{user.name}</span>
                                        <span className="text-xs text-slate-500 capitalize">{user.role}</span>
                                    </div>
                                    <button 
                                        onClick={handleLogout} 
                                        className="text-slate-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50" 
                                        title="Logout"
                                    >
                                        <LogOut size={18} />
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link 
                                    to="/login" 
                                    className="text-slate-600 hover:text-primary-600 transition-colors font-medium text-sm"
                                >
                                    Log in
                                </Link>
                                <Link 
                                    to="/register" 
                                    className="bg-primary-600 text-white hover:bg-primary-700 px-5 py-2.5 rounded-full text-sm font-medium shadow-md shadow-primary-500/20 transition-all hover:shadow-lg hover:shadow-primary-500/30 active:scale-95"
                                >
                                    Sign up
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
