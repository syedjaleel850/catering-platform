import { Link } from 'react-router-dom';

const LandingPage = () => {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <div className="relative isolate overflow-hidden bg-white pt-14 pb-20 sm:pt-24 sm:pb-32">
                <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
                  <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-primary-200 to-accent-500 opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }}></div>
                </div>

                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <div className="mb-8 flex justify-center">
                             <span className="relative rounded-full bg-primary-50 px-3 py-1 text-sm leading-6 text-primary-600 ring-1 ring-inset ring-primary-500/10 hover:ring-primary-500/20">
                                Now connecting students across 5 cities
                            </span>
                        </div>
                        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
                            Staff your events with <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-500">reliable students</span>
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-slate-600">
                            CateringConnect bridges the gap between busy catering companies and students looking for flexible work. 
                            Find reliable staff in minutes, not days.
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-x-6">
                            <Link to="/register" className="rounded-full bg-primary-600 px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 transition-all hover:scale-105">
                                Get started
                            </Link>
                            <Link to="/login" className="text-sm font-semibold leading-6 text-slate-900 flex items-center gap-1 hover:text-primary-600 transition-colors">
                                Log in <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </div>
                </div>
                 <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]">
                    <div className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-accent-500 to-primary-200 opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]" style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }}></div>
                </div>
            </div>

            {/* Feature Section */}
            <div className="bg-slate-50 py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-base font-semibold leading-7 text-primary-600">Faster Processing</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Everything you need to manage staff</p>
                    </div>
                    <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                        <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                            <div className="flex flex-col bg-white p-6 rounded-2xl shadow-sm ring-1 ring-slate-900/5 hover:shadow-md transition-shadow">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                                    Instant Availability
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                                    <p className="flex-auto">Students mark their available dates. You see who is free in real-time. No more calling around.</p>
                                </dd>
                            </div>
                            <div className="flex flex-col bg-white p-6 rounded-2xl shadow-sm ring-1 ring-slate-900/5 hover:shadow-md transition-shadow">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                                    Verified Profiles
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                                    <p className="flex-auto">See skills, experience, and past ratings before you book. Ensure the best fit for your event.</p>
                                </dd>
                            </div>
                            <div className="flex flex-col bg-white p-6 rounded-2xl shadow-sm ring-1 ring-slate-900/5 hover:shadow-md transition-shadow">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                                    Easy Booking
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                                    <p className="flex-auto">Send booking requests with one click. Manage all your staffing needs from a single dashboard.</p>
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </div>
            {/* How it Works Section */}
            <div className="bg-white py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:text-center">
                        <h2 className="text-base font-semibold leading-7 text-primary-600">Step-by-Step</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">How CateringConnect Works</p>
                        <p className="mt-6 text-lg leading-8 text-slate-600">We've simplified the staffing process so you can focus on delivering great food and service.</p>
                    </div>
                    <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                        <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-3 lg:gap-x-12">
                            <div className="relative pl-16">
                                <dt className="text-base font-semibold leading-7 text-slate-900">
                                    <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 text-white shadow-lg shadow-primary-500/30">
                                        1
                                    </div>
                                    Create and Post
                                </dt>
                                <dd className="mt-2 text-base leading-7 text-slate-600">Students list availability. Caterers list events. Everything happens in one place.</dd>
                            </div>
                            <div className="relative pl-16">
                                <dt className="text-base font-semibold leading-7 text-slate-900">
                                    <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 text-white shadow-lg shadow-primary-500/30">
                                        2
                                    </div>
                                    Match and Book
                                </dt>
                                <dd className="mt-2 text-base leading-7 text-slate-600">Our smart matching helps caterers find the right students based on skills and location.</dd>
                            </div>
                            <div className="relative pl-16">
                                <dt className="text-base font-semibold leading-7 text-slate-900">
                                    <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 text-white shadow-lg shadow-primary-500/30">
                                        3
                                    </div>
                                    Work and Earn
                                </dt>
                                <dd className="mt-2 text-base leading-7 text-slate-600">Successful events lead to better ratings and more opportunities for everyone.</dd>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Testimonials (CTA) Section */}
            <div className="relative isolate overflow-hidden bg-primary-950 py-24 sm:py-32">
                 <img src="https://images.unsplash.com/photo-1555244162-803834f70033?ixlib=rb-4.0.3&auto=format&fit=crop&q=80&w=2670" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-10" />
                 <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:mx-0">
                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Ready to join the network?</h2>
                        <p className="mt-6 text-lg leading-8 text-slate-300">Join thousands of students and hundreds of catering companies already growing with us.</p>
                        <div className="mt-10 flex items-center gap-x-6">
                            <Link to="/register" className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-primary-950 shadow-sm hover:bg-slate-100 transition-colors">Apply Now</Link>
                            <Link to="/" className="text-sm font-semibold leading-6 text-white">Learn more <span aria-hidden="true">→</span></Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LandingPage;
