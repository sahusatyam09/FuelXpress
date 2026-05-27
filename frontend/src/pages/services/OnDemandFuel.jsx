import React from 'react';
import { ArrowRight, MapPin, Clock, Shield, Zap, Star, Check, Droplets } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageTransition from '../../components/PageTransition';
import { useAuth } from '../../context/AuthContext';

const fuelTypes = [
    { name: 'Petrol Regular', badge: 'Most Popular', price: '₹106/L', desc: 'RON 91. Perfect for all standard petrol-powered vehicles. Sourced from IOCL & BPCL depots.' },
    { name: 'Petrol Premium',  badge: 'Performance',  price: '₹114/L', desc: 'RON 95 high-octane. For sports cars, high-compression engines, and luxury vehicles.' },
    { name: 'High-Speed Diesel', badge: 'Commercial', price: '₹95/L', desc: 'BS-VI compliant HSD. For SUVs, trucks, pickup trucks, and generators.' },
];

export default function OnDemandFuel() {
    const navigate = useNavigate();
    const { isLoggedIn } = useAuth();
    return (
        <PageTransition>
            <section className="pt-20 pb-16 px-6">
                <div className="max-w-5xl mx-auto space-y-8">
                    <div className="inline-flex items-center space-x-2 bg-orange-500/10 border border-orange-500/20 text-orange-500 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
                        <Droplets className="w-3 h-3" /> <span>On-Demand Fuel</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight">
                        Fuel Delivered to You. <span className="text-orange-500">In Under 30 Minutes.</span>
                    </h1>
                    <p className="text-xl text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed">
                        Whether you've run dry on the highway, your car won't start in the morning, or you just don't want to waste time at a petrol station — FuelXpress gets high-quality certified fuel to your exact GPS location, fast.
                    </p>
                    <button onClick={() => navigate(isLoggedIn ? '/order.html' : '/register')} className="btn-orange">
                        Order Fuel Now <ArrowRight className="ml-2 w-4 h-4" />
                    </button>
                </div>
            </section>

            {/* How it works quick */}
            <section className="py-16 px-6 bg-slate-50 dark:bg-transparent">
                <div className="max-w-5xl mx-auto">
                    <div className="grid sm:grid-cols-4 gap-6">
                        {['📍 Pin Location', '⛽ Choose Fuel', '🚚 Track in Real-Time', '✅ Tank Filled'].map((s, i) => (
                            <div key={i} className="glass-card p-6 text-center space-y-3">
                                <div className="text-3xl">{s.split(' ')[0]}</div>
                                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">{s.slice(3)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Fuel Types */}
            <section className="py-20 px-6">
                <div className="max-w-5xl mx-auto space-y-10">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white text-center">Choose Your Fuel Type</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {fuelTypes.map(f => (
                            <div key={f.name} className="glass-card p-8 flex flex-col space-y-4">
                                <span className="px-3 py-1 bg-orange-500/10 text-orange-500 text-xs font-bold rounded-full w-fit">{f.badge}</span>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{f.name}</h3>
                                <div className="text-3xl font-black text-orange-500">{f.price}</div>
                                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
                                <button onClick={() => navigate(isLoggedIn ? '/order.html' : '/register')} className="mt-auto w-full py-3 rounded-xl font-bold text-sm bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-orange-500 hover:text-white transition-all border border-slate-200 dark:border-slate-700">
                                    Order Now
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quality Badges */}
            <section className="py-16 px-6 bg-slate-50 dark:bg-transparent">
                <div className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-6">
                    {[
                        { icon: <Shield className="w-7 h-7 text-green-500" />, title: 'BIS Certified', desc: 'Sourced only from government-approved depots.' },
                        { icon: <Clock className="w-7 h-7 text-blue-500"  />, title: '30-Min Guarantee', desc: 'On-time or your delivery fee is waived.' },
                        { icon: <Star className="w-7 h-7 text-orange-500"  />, title: '4.9★ Rated',      desc: '9,600+ verified 5-star customer reviews.' },
                    ].map(b => (
                        <div key={b.title} className="glass-card p-7 flex items-start space-x-4">
                            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 flex-shrink-0">{b.icon}</div>
                            <div>
                                <h3 className="font-bold text-slate-900 dark:text-white">{b.title}</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400">{b.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-20 px-6">
                <div className="max-w-3xl mx-auto text-center space-y-8">
                    <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">Get Started in 60 Seconds</h2>
                    <p className="text-slate-500 dark:text-slate-400">Create your account, pin your location, and have certified fuel at your door — all before your next meeting.</p>
                    <button onClick={() => navigate(isLoggedIn ? '/order.html' : '/register')} className="btn-orange">
                        {isLoggedIn ? 'Order Fuel Now' : 'Create Free Account'} <ArrowRight className="ml-2 w-4 h-4" />
                    </button>
                </div>
            </section>
        </PageTransition>
    );
}
