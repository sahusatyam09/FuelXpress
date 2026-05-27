import React, { useState } from 'react';
import { Navigation, ShieldCheck, Clock, Zap, Truck, BarChart3, Globe, Cpu, ArrowRight, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import Reveal, { RevealGroup } from '../components/Reveal';
import { useAuth } from '../context/AuthContext';

const features = [
    {
        icon: <Navigation className="w-10 h-10" />,
        color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20',
        title: 'Real-Time GPS Tracking',
        desc: 'Follow your fuel delivery live on the map. Our system provides accurate location updates as the tanker moves towards you.',
        points: ['Live location updates', 'Precise map markers', 'Driver status tracking'],
        path: '/live-tracking',
        isLive: true
    },
    {
        icon: <ShieldCheck className="w-10 h-10" />,
        color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20',
        title: 'Secure Transactions',
        desc: 'All payments and personal data are encrypted. We use industry-standard security to keep your information safe.',
        points: ['Encrypted payments', 'Secure personal data', 'Safe transaction history'],
        path: '/register'
    },
    {
        icon: <Clock className="w-10 h-10" />,
        color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20',
        title: '24/7 Support',
        desc: 'Our support team and drivers are available 24 hours a day, 7 days a week. We are always ready to help when you need fuel.',
        points: ['Available 24/7', 'Quick response times', 'Dedicated support team'],
        path: '/contact'
    },
    {
        icon: <Cpu className="w-10 h-10" />,
        color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20',
        title: 'AI Routing System',
        desc: 'Our system analyzes location data and traffic to find the fastest and most efficient delivery routes.',
        points: ['Automated route planning', 'Location-based optimization', 'Smart dispatch system'],
        path: '/services/fleet-ai',
        isLive: true
    },
    {
        icon: <Truck className="w-10 h-10" />,
        color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20',
        title: 'Quality Standards',
        desc: 'All our tankers use certified meters and follow strict safety rules. Every delivery is checked for quality and quantity.',
        points: ['Certified fuel meters', 'Regular safety checks', 'Quality fuel delivery'],
        path: '/about-us'
    },
    {
        icon: <Globe className="w-10 h-10" />,
        color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20',
        title: 'Business API',
        desc: 'Businesses can connect their own software to our delivery platform using our simple API for bulk ordering and tracking.',
        points: ['Integration for businesses', 'Bulk order management', 'Real-time API tracking'],
        path: '/services/corporate-fleet'
    },
];

const stats = [
    { value: '480+',    label: 'Verified Fleet',    sub: 'Active delivery tankers' },
    { value: '99.9%',   label: 'Success Rate',      sub: 'On-time deliveries' },
    { value: 'Real-time', label: 'Map Updates',    sub: 'Live GPS location' },
    { value: 'AI-Guided', label: 'Route Planning', sub: 'Efficient dispatch' },
];

export default function Features() {
    const [activeTab, setActiveTab] = useState(0);
    const navigate = useNavigate();
    const { isLoggedIn } = useAuth();

    return (
        <PageTransition>
            {/* Hero */}
            <section className="pt-20 pb-16 px-6 text-center">
                <div className="max-w-4xl mx-auto space-y-6">
                    <Reveal direction="down" delay={0.1}>
                        <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest">
                            Platform Features
                        </div>
                    </Reveal>
                    <Reveal delay={0.2}>
                        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight">
                            Built for Speed. <span className="text-orange-500">Engineered for Scale.</span>
                        </h1>
                    </Reveal>
                    <Reveal delay={0.3}>
                        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                            Every feature in FuelXpress is purpose-built for reliability. Click a feature below to experience the technology in action.
                        </p>
                    </Reveal>
                </div>
            </section>

            {/* Tech Stats Bar */}
            <section className="py-10 px-6">
                <div className="max-w-5xl mx-auto">
                    <Reveal direction="up" scale={true}>
                        <div className="glass-card p-8 bg-white dark:bg-transparent fx-stat-card">
                            <RevealGroup stagger={0.1} direction="up" className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                                {stats.map((s, i) => (
                                    <div key={i} className="space-y-1">
                                        <div className="text-3xl md:text-4xl font-black text-orange-500">{s.value}</div>
                                        <div className="text-slate-900 dark:text-white font-semibold text-sm">{s.label}</div>
                                        <div className="text-slate-500 dark:text-slate-400 text-xs">{s.sub}</div>
                                    </div>
                                ))}
                            </RevealGroup>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Feature Grid */}
            <section className="py-16 px-6">
                <RevealGroup stagger={0.08} direction="up" className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feat, i) => (
                        <div
                            key={i}
                            id={`feature-card-${i}`}
                            className="bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 p-8 rounded-3xl flex flex-col space-y-6 group hover:border-slate-300 dark:hover:border-slate-600/50 transition-all duration-300 shadow-sm dark:shadow-none fx-card relative overflow-hidden"
                        >
                            {feat.isLive && (
                                <div className="absolute top-4 right-4 flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-[10px] font-black uppercase text-green-500 tracking-wider">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                    <span>Live Demo</span>
                                </div>
                            )}

                            <div className={`w-16 h-16 rounded-2xl ${feat.bg} border ${feat.border} flex items-center justify-center ${feat.color} group-hover:scale-110 transition-transform`}>
                                {feat.icon}
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{feat.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">{feat.desc}</p>
                            </div>
                            <ul className="space-y-2">
                                {feat.points.map(pt => (
                                    <li key={pt} className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-300">
                                        <Check className="w-4 h-4 text-orange-500 flex-shrink-0" />
                                        <span>{pt}</span>
                                    </li>
                                ))}
                            </ul>
                            
                            <button 
                                onClick={() => {
                                    if (feat.title.includes('Security')) {
                                        navigate(isLoggedIn ? '/dashboard' : '/register');
                                    } else {
                                        navigate(feat.path);
                                    }
                                }}
                                className={`mt-auto w-full py-3.5 px-6 rounded-xl font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center space-x-2 border
                                    ${feat.color} ${feat.bg} ${feat.border} hover:scale-[1.02] active:scale-95
                                `}
                            >
                                <span>{feat.isLive ? 'Launch Feature' : 'Learn More'}</span>
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </RevealGroup>
            </section>

            {/* API Section */}
            <section className="py-20 px-6">
                <div className="max-w-5xl mx-auto glass-card p-8 md:p-12">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <Reveal direction="left" delay={0.1}>
                                <div className="inline-flex items-center space-x-2 bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 px-4 py-1.5 rounded-full text-xs font-bold uppercase">
                                    <Cpu className="w-3 h-3" /> <span>Developer API</span>
                                </div>
                            </Reveal>
                            <Reveal direction="left" delay={0.2}>
                                <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Integrate Fuel Delivery Into Any Platform</h2>
                            </Reveal>
                            <Reveal direction="left" delay={0.3}>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                    Our REST API supports OAuth 2.0, webhooks for real-time delivery events, and a sandbox environment for testing. Build corporate dashboards, fleet apps, or marketplace integrations.
                                </p>
                            </Reveal>
                            <Reveal direction="left" delay={0.4}>
                                <button 
                                    id="api-docs-btn" 
                                    onClick={() => navigate('/services/corporate-fleet')}
                                    className="btn-orange px-6 py-3 rounded-xl font-bold inline-flex items-center space-x-2 text-sm fx-glow-hover"
                                >
                                    <span>View API Docs</span>
                                    <ArrowRight className="w-4 h-4"/>
                                </button>
                            </Reveal>
                        </div>
                        {/* Code snippet mockup */}
                        <Reveal direction="right" delay={0.3} scale={true} className="bg-slate-950 border border-slate-800 rounded-2xl p-6 font-mono text-sm overflow-x-auto shadow-2xl">
                            <div className="flex items-center space-x-2 mb-4">
                                <span className="w-3 h-3 rounded-full bg-red-500" />
                                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                                <span className="w-3 h-3 rounded-full bg-green-500" />
                                <span className="ml-3 text-slate-500 text-xs">POST /v2/delivery/create</span>
                            </div>
                            <pre className="text-slate-300 text-xs leading-relaxed">{`{
  "api_key": "fx_live_••••••",
  "location": {
    "lat": 18.5204,
    "lng": 73.8567
  },
  "fuel_type": "petrol",
  "quantity_litres": 20,
  "vehicle_id": "MH12AB1234",
  "priority": "standard"
}`}</pre>
                            <div className="mt-4 pt-4 border-t border-slate-800">
                                <p className="text-green-400 text-xs">→ 200 OK • delivery_id: "DEL_9f2a3..."</p>
                                <p className="text-green-400 text-xs">→ ETA: 18 minutes</p>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-6">
                <div className="max-w-3xl mx-auto text-center space-y-8">
                    <Reveal direction="up">
                        <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">Experience All Features Today</h2>
                    </Reveal>
                    <Reveal direction="up" delay={0.1}>
                        <p className="text-slate-600 dark:text-slate-400 text-lg">Sign up for free and get your first delivery within 30 minutes.</p>
                    </Reveal>
                    <Reveal direction="up" delay={0.2} className="flex flex-wrap justify-center gap-4">
                        <button id="features-cta-register" onClick={() => navigate(isLoggedIn ? '/order.html' : '/register')} className="btn-orange px-8 py-4 rounded-xl font-bold fx-btn">
                            {isLoggedIn ? 'Order Fuel Now' : 'Create Free Account'}
                        </button>
                        <button id="features-cta-tracking" onClick={() => navigate('/live-tracking')} className="px-8 py-4 rounded-xl font-bold bg-slate-800 border border-slate-700 text-white hover:bg-slate-700 transition-all fx-btn">
                            See Live Demo
                        </button>
                    </Reveal>
                </div>
            </section>
        </PageTransition>
    );
}
