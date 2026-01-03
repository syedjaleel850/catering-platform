import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-slate-200 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                                C
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">
                                CateringConnect
                            </span>
                        </Link>
                        <p className="text-slate-500 max-w-sm mb-6">
                            The premier platform connecting elite catering companies with skilled student staff. 
                            Built for flexibility, reliability, and speed.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Platform</h4>
                        <ul className="space-y-2">
                            <li><Link to="/login" className="text-sm text-slate-600 hover:text-primary-600">Login</Link></li>
                            <li><Link to="/register" className="text-sm text-slate-600 hover:text-primary-600">Register</Link></li>
                            <li><Link to="/" className="text-sm text-slate-600 hover:text-primary-600">How it works</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Support</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-sm text-slate-600 hover:text-primary-600">Terms of Service</a></li>
                            <li><a href="#" className="text-sm text-slate-600 hover:text-primary-600">Privacy Policy</a></li>
                            <li><a href="#" className="text-sm text-slate-600 hover:text-primary-600">Contact Us</a></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-slate-400">
                        &copy; {new Date().getFullYear()} CateringConnect. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <a href="#" className="text-slate-400 hover:text-slate-500">
                            <span className="sr-only">Twitter</span>
                            {/* Icons would go here */}
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
