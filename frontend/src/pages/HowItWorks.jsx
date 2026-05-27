import React, { useState } from 'react';
import { MapPin, Smartphone, Fuel, CheckCircle2, ArrowRight, ChevronDown, ChevronUp, Zap, Shield, Clock, Navigation } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import Reveal, { RevealGroup } from '../components/Reveal';
import { useAuth } from '../context/AuthContext';

const steps = [
    {
        id: 1, icon: '📍', emoji: <MapPin className="w-8 h-8 text-orange-400" />,
        title: 'Set Your Location',
        subtitle: 'Drop a pin',
        desc: "Open the FuelXpress app and set your location on the map. You can drag the pin to your exact spot so our driver knows exactly where to find you.",
        tech: ['GPS Location', 'Map Search', 'Address Matching'],
        color: 'from-orange-500/20 to-transparent',
        border: 'border-orange-500/30',
    },
    {
        id: 2, icon: '⛽', emoji: <Fuel className="w-8 h-8 text-blue-400" />,
        title: 'Choose Fuel & Amount',
        subtitle: 'Simple Selection',
        desc: 'Select the type of fuel you need and the quantity in liters. You will see the current price clearly before you confirm.',
        tech: ['Live Pricing', 'Fuel Options', 'Clear Billing'],
        color: 'from-blue-500/20 to-transparent',
        border: 'border-blue-500/30',
    },
    {
        id: 3, icon: '🚚', emoji: <Navigation className="w-8 h-8 text-purple-400" />,
        title: 'Track Your Delivery',
        subtitle: 'Live Map Updates',
        desc: 'Our system finds the nearest available driver and sends them to you. You can watch the delivery truck move in real-time on your screen.',
        tech: ['Delivery Tracking', 'Real-time Updates', 'Estimated Arrival'],
        color: 'from-purple-500/20 to-transparent',
        border: 'border-purple-500/30',
    },
    {
        id: 4, icon: '✅', emoji: <CheckCircle2 className="w-8 h-8 text-green-400" />,
        title: 'Fueled Up',
        subtitle: 'Easy Completion',
        desc: 'The driver fills your tank while you stay comfortable. Payment is handled securely through the app, and you get a digital receipt immediately.',
        tech: ['Secure Payment', 'Digital Receipts', 'Driver Support'],
        color: 'from-green-500/20 to-transparent',
        border: 'border-green-500/30',
    },
];

const faqs = [
    { q: 'How fast is the average delivery?',                 a: 'Our average delivery time is 22 minutes. We guarantee delivery within 30 minutes or you get your delivery fee refunded.' },
    { q: 'What fuel types do you offer?',                     a: 'We deliver Petrol (Regular & Premium), High-Speed Diesel, and AdBlue. EV fast-charging booking support is coming soon.' },
    { q: 'Is there a minimum order quantity?',                 a: 'Yes, the minimum order is 5 liters. There is no maximum — our tankers carry up to 1,000 liters for bulk corporate orders.' },
    { q: 'How do I pay?',                                     a: 'We accept UPI, all major credit/debit cards, net banking, and our FuelXpress Wallet with cashback benefits.' },
    { q: 'Is the fuel quality certified?',                    a: 'Absolutely. All our fuel is sourced directly from authorized OMC depots and comes with a digital quality certificate for every delivery.' },
    { q: 'Can I schedule a delivery in advance?',             a: 'Yes! You can schedule a delivery up to 7 days in advance. Great for morning routines, road trip prep, or corporate fleet maintenance.' },
];

export default function HowItWorks() {
    const [openFaq, setOpenFaq] = useState(null);
    const navigate = useNavigate();
    const { isLoggedIn } = useAuth();

    return (
        <PageTransition>
            {/* Hero */}
            <section className="pt-20 pb-16 px-6 text-center">
                <div className="max-w-4xl mx-auto space-y-6">
                    <Reveal direction="down" delay={0.1}>
                        <div className="inline-block px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-xs font-bold uppercase tracking-widest">
                            The Process
                        </div>
                    </Reveal>
                    <Reveal delay={0.2}>
                        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight">
                            Fuel at Your Door in <span className="text-orange-500">4 Simple Steps</span>
                        </h1>
                    </Reveal>
                    <Reveal delay={0.3}>
                        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                            From tapping the app to a full tank — here's the science, technology, and logistics behind every FuelXpress delivery.
                        </p>
                    </Reveal>
                </div>
            </section>

            {/* Steps */}
            <section className="py-12 px-6">
                <RevealGroup stagger={0.2} direction="up" className="max-w-5xl mx-auto space-y-8">
                    {steps.map((step, i) => (
                        <div key={step.id} className="bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/50 rounded-3xl p-8 md:p-12 transition-all shadow-sm dark:shadow-none fx-card">
                            <div className="grid md:grid-cols-5 gap-8 items-start">
                                {/* Step number + icon */}
                                <div className="md:col-span-1 flex flex-col items-center md:items-start space-y-4">
                                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} border ${step.border} flex items-center justify-center text-3xl group-hover:scale-110 transition-transform`}>
                                        {step.icon}
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span className="text-5xl font-black text-slate-200 dark:text-slate-700 leading-none">0{step.id}</span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="md:col-span-4 space-y-6">
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">{step.subtitle}</p>
                                        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">{step.title}</h2>
                                    </div>
                                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">{step.desc}</p>

                                    {/* Tech Pills */}
                                    <div className="flex flex-wrap gap-2">
                                        {step.tech.map(t => (
                                            <span key={t} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/50 text-slate-600 dark:text-slate-300 rounded-full text-xs font-medium fx-glow-hover cursor-default">
                                                ⚙️ {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Connector arrow */}
                            {i < steps.length - 1 && (
                                <div className="flex justify-center mt-8 md:justify-start md:ml-10">
                                    <ArrowRight className="w-6 h-6 text-slate-700 rotate-90 animate-bounce" />
                                </div>
                            )}
                        </div>
                    ))}
                </RevealGroup>
            </section>

            {/* Trust Badges */}
            <section className="py-20 px-6">
                <RevealGroup stagger={0.1} direction="up" className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-6">
                    {[
                        { icon: <Shield className="w-8 h-8 text-green-500"/>, title: 'BIS Certified Fuel',      desc: 'Every litre sourced from BIS-approved depots with full traceability.' },
                        { icon: <Clock className="w-8 h-8 text-blue-500"/>,   title: '30-Min Guarantee',        desc: 'We deliver in under 30 minutes or your delivery fee is refunded.' },
                        { icon: <Zap className="w-8 h-8 text-orange-500"/>,   title: 'Zero App Crashes',        desc: 'Our platform has a 99.98% uptime with redundant server infrastructure.' },
                    ].map((badge, i) => (
                        <div key={i} className="bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/50 rounded-3xl p-8 flex flex-col items-center text-center space-y-4 shadow-sm dark:shadow-none transition-all fx-card">
                            <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/50 group-hover:scale-110 transition-transform">{badge.icon}</div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{badge.title}</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{badge.desc}</p>
                        </div>
                    ))}
                </RevealGroup>
            </section>

            {/* FAQ */}
            <section className="py-20 px-6">
                <div className="max-w-3xl mx-auto space-y-8">
                    <div className="text-center space-y-4">
                        <Reveal direction="down">
                            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">Frequently Asked Questions</h2>
                        </Reveal>
                        <Reveal direction="down" delay={0.1}>
                            <p className="text-slate-600 dark:text-slate-400">Everything you need to know before your first delivery.</p>
                        </Reveal>
                    </div>
                    <RevealGroup stagger={0.08} direction="up" className="space-y-3">
                        {faqs.map((faq, i) => (
                            <div
                                key={i}
                                className={`glass-card overflow-hidden transition-all duration-300 fx-card ${openFaq === i ? 'border-orange-500/30 ring-1 ring-orange-500/20' : ''}`}
                            >
                                <button
                                    id={`faq-${i}`}
                                    className="w-full flex justify-between items-center p-6 text-left"
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                >
                                    <span className="font-semibold text-slate-900 dark:text-white pr-4">{faq.q}</span>
                                    {openFaq === i
                                        ? <ChevronUp className="w-5 h-5 text-orange-500 flex-shrink-0" />
                                        : <ChevronDown className="w-5 h-5 text-slate-500 flex-shrink-0" />
                                    }
                                </button>
                                {openFaq === i && (
                                    <Reveal direction="down" duration={0.3}>
                                        <div className="px-6 pb-6 text-slate-400 leading-relaxed border-t border-slate-200 dark:border-slate-800 pt-4">
                                            {faq.a}
                                        </div>
                                    </Reveal>
                                )}
                            </div>
                        ))}
                    </RevealGroup>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-6">
                <div className="max-w-3xl mx-auto text-center space-y-8">
                    <Reveal direction="up">
                        <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">Ready to Try It?</h2>
                    </Reveal>
                    <Reveal direction="up" delay={0.1}>
                        <p className="text-slate-600 dark:text-slate-400 text-lg">Your first delivery fee is on us. Sign up and get fuel in under 30 minutes.</p>
                    </Reveal>
                    <Reveal direction="up" delay={0.2}>
                        <button
                            id="how-it-works-cta"
                            onClick={() => navigate(isLoggedIn ? '/order.html' : '/register')}
                            className="btn-orange px-10 py-4 rounded-xl font-bold text-lg inline-flex items-center space-x-2 fx-btn fx-glow-hover"
                        >
                            <span>{isLoggedIn ? 'Order Fuel Now' : 'Get Started Free'}</span>
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </Reveal>
                </div>
            </section>
        </PageTransition>
    );
}
