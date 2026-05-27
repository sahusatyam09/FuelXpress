import React from 'react';
import { ArrowRight, Zap, Globe, Shield, Users, Heart, Target } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import ServiceInquiryModal from '../components/ServiceInquiryModal';

const values = [
    {
        icon: <Shield className="w-8 h-8 text-green-500" />,
        bg: 'bg-green-50 dark:bg-green-500/10',
        border: 'border-green-200 dark:border-green-500/20',
        title: 'Safety First',
        desc: 'Every FuelXpress tanker meets government safety standards. Our drivers are certified, insured, and trained in hazardous material handling. Your safety is our non-negotiable.',
    },
    {
        icon: <Zap className="w-8 h-8 text-orange-500" />,
        bg: 'bg-orange-50 dark:bg-orange-500/10',
        border: 'border-orange-200 dark:border-orange-500/20',
        title: 'Speed & Reliability',
        desc: 'We guarantee fuel at your location in under 30 minutes or your delivery fee is refunded. Our AI dispatch engine works 24/7 to match the closest available tanker to every order.',
    },
    {
        icon: <Globe className="w-8 h-8 text-blue-500" />,
        bg: 'bg-blue-50 dark:bg-blue-500/10',
        border: 'border-blue-200 dark:border-blue-500/20',
        title: 'Sustainability',
        desc: "We're investing in EV mobile charging infrastructure and optimizing delivery routes to reduce our carbon footprint. Our goal is carbon-neutral operations by 2030.",
    },
];

const milestones = [
    { year: '2021', event: 'Founded in Pune with 3 tankers and a big idea.' },
    { year: '2022', event: 'Expanded to 5 metro cities. 10,000 deliveries milestone.' },
    { year: '2023', event: 'Raised Series A. Launched corporate fleet program.' },
    { year: '2024', event: '480+ tankers, 11 cities, 9,600+ happy customers.' },
    { year: '2025', event: 'Launching EV mobile charging and national expansion.' },
];

export default function AboutUs() {
    const navigate = useNavigate();
    const [isModalOpen, setIsModalOpen] = React.useState(false);

    return (
        <PageTransition>
            <ServiceInquiryModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                serviceTitle="FuelXpress Partnership" 
                defaultSubject="General About Us Inquiry"
            />
            {/* Hero */}
            <section className="pt-20 pb-16 px-6">
                <div className="max-w-5xl mx-auto space-y-8">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-xs font-bold uppercase tracking-widest">
                        Our Story
                    </div>
                    <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight">
                        We're Redefining <br /><span className="text-orange-500">How the World Refuels.</span>
                    </h1>
                    <p className="text-xl text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed">
                        FuelXpress was born from a simple frustration: why do we still need to drive to a fuel station in 2021? Our founders — engineers from the logistics and fintech worlds — set out to turn the $400 billion fuel retail market on its head by bringing fuel delivery into the on-demand economy.
                    </p>
                </div>
            </section>

            {/* Mission Banner */}
            <section className="py-12 px-6">
                <div className="max-w-5xl mx-auto glass-card p-10 md:p-14 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent rounded-3xl" />
                    <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-orange-500 mb-3">Our Mission</p>
                            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                                "To make fuel as easy to get as calling an Uber — everywhere, every time."
                            </h2>
                        </div>
                        <div className="grid grid-cols-2 gap-5">
                            {[
                                { num: '480+', label: 'Active Tankers' },
                                { num: '11+',  label: 'Cities' },
                                { num: '9,600+', label: 'Deliveries' },
                                { num: '< 30m', label: 'Avg Wait' },
                            ].map(s => (
                                <div key={s.label} className="text-center p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/50">
                                    <div className="text-2xl font-black text-orange-500">{s.num}</div>
                                    <div className="text-xs font-medium text-slate-400 mt-1">{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-20 px-6">
                <div className="max-w-5xl mx-auto space-y-10">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white text-center">
                        What We Stand For
                    </h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {values.map(v => (
                            <div key={v.title} className="glass-card p-8 flex flex-col space-y-5">
                                <div className={`w-16 h-16 rounded-2xl ${v.bg} border ${v.border} flex items-center justify-center`}>
                                    {v.icon}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{v.title}</h3>
                                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-20 px-6 bg-slate-50 dark:bg-transparent">
                <div className="max-w-3xl mx-auto space-y-10">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white text-center">Our Journey</h2>
                    <div className="space-y-0">
                        {milestones.map((m, i) => (
                            <div key={i} className="flex items-start space-x-6 relative pb-8">
                                <div className="flex flex-col items-center">
                                    <div className="w-12 h-12 rounded-full bg-orange-500 text-white flex items-center justify-center text-xs font-black z-10 flex-shrink-0 shadow-lg shadow-orange-500/30">
                                        {m.year.slice(2)}
                                    </div>
                                    {i < milestones.length - 1 && <div className="w-0.5 flex-1 bg-slate-200 dark:bg-slate-800 mt-2 min-h-[2rem]" />}
                                </div>
                                <div className="pt-2 pb-4">
                                    <p className="text-xs font-bold text-orange-500 mb-1">{m.year}</p>
                                    <p className="text-slate-700 dark:text-slate-300 font-medium">{m.event}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-6">
                <div className="max-w-3xl mx-auto text-center space-y-8">
                    <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">Join the Revolution</h2>
                    <p className="text-slate-500 dark:text-slate-400 text-lg">Be part of the team redefining global energy distribution.</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <button onClick={() => navigate('/careers')} className="btn-orange">
                            View Open Roles <ArrowRight className="ml-2 w-4 h-4" />
                        </button>
                        <button onClick={() => setIsModalOpen(true)} className="px-8 py-4 rounded-xl font-bold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
                            Contact Us
                        </button>
                    </div>
                </div>
            </section>
        </PageTransition>
    );
}
