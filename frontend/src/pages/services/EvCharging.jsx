import React from 'react';
import { ArrowRight, Zap, Clock, Globe, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageTransition from '../../components/PageTransition';
import ServiceInquiryModal from '../../components/ServiceInquiryModal';

const plugTypes = [
    { type: 'Type 2 (Mennekes)', compat: 'Tata Nexon EV, MG ZS EV, Hyundai Kona', speed: '22 kW AC', color: 'bg-blue-500' },
    { type: 'CCS2 (Combo)',      compat: 'Hyundai Ioniq 5, Kia EV6, BYD Atto',    speed: '50 kW DC', color: 'bg-green-500' },
    { type: 'CHAdeMO',           compat: 'Nissan Leaf (imports), older EVs',        speed: '50 kW DC', color: 'bg-purple-500' },
    { type: 'GB/T (China)',      compat: 'BYD Seal, BYD Dolphin, Ora Funky Cat',   speed: '60 kW DC', color: 'bg-orange-500' },
];

export default function EvCharging() {
    const navigate = useNavigate();
    const [isModalOpen, setIsModalOpen] = React.useState(false);

    return (
        <PageTransition>
            <ServiceInquiryModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                serviceTitle="Mobile EV Charging" 
                defaultSubject="EV Charging Waitlist Inquiry"
            />
            <section className="pt-20 pb-16 px-6">
                <div className="max-w-5xl mx-auto space-y-8">
                    <div className="inline-flex items-center space-x-2 bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
                        <Zap className="w-3 h-3" /> <span>EV Charging — Coming Soon</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight">
                        Mobile EV Charging. <span className="text-green-500">Wherever You Are.</span>
                    </h1>
                    <p className="text-xl text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed">
                        Our fleet of mobile EV charging units can dispatch to your home, office, or roadside location — giving your electric vehicle a fast charge without you ever needing to find a charging station. Range anxiety, solved.
                    </p>
                    <div className="flex items-start space-x-4 glass-card p-6 max-w-lg">
                        <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center flex-shrink-0">
                            <Clock className="w-5 h-5 text-green-500" />
                        </div>
                        <div>
                            <p className="font-bold text-slate-900 dark:text-white">Early Access Launching Q3 2025</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Sign up below to be the first in your city when we launch.</p>
                        </div>
                    </div>
                    <button onClick={() => setIsModalOpen(true)} className="btn-orange" style={{ background: '#22c55e' }}>
                        Join the Waitlist <ArrowRight className="ml-2 w-4 h-4" />
                    </button>
                </div>
            </section>

            {/* Plug types */}
            <section className="py-20 px-6">
                <div className="max-w-5xl mx-auto space-y-10">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white text-center">Compatible EV Plug Types</h2>
                    <div className="grid sm:grid-cols-2 gap-6">
                        {plugTypes.map(p => (
                            <div key={p.type} className="glass-card p-7 flex items-start space-x-5">
                                <div className={`w-4 h-16 rounded-full ${p.color} flex-shrink-0`} />
                                <div>
                                    <h3 className="font-bold text-slate-900 dark:text-white">{p.type}</h3>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest my-1">{p.speed} Charging</p>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">{p.compat}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How it works */}
            <section className="py-16 px-6 bg-slate-50 dark:bg-transparent">
                <div className="max-w-4xl mx-auto space-y-8">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white text-center">How Mobile EV Charging Works</h2>
                    <div className="grid sm:grid-cols-3 gap-6 text-center">
                        {[
                            { icon: '📍', title: 'Request at Your Location', desc: 'Open FuelXpress, switch to EV mode, and pin your current location.' },
                            { icon: '⚡', title: 'Our Unit Dispatches',       desc: 'A mobile Level 2 or DC Fast Charger dispatches to you from our network.' },
                            { icon: '🔋', title: 'Charge & Go',               desc: 'Our technician connects the charger and stays until you have enough range.' },
                        ].map(s => (
                            <div key={s.title} className="glass-card p-8 space-y-4">
                                <div className="text-4xl">{s.icon}</div>
                                <h3 className="font-bold text-slate-900 dark:text-white">{s.title}</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400">{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 px-6">
                <div className="max-w-3xl mx-auto text-center space-y-6">
                    <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">Be First When We Launch</h2>
                    <p className="text-slate-500 dark:text-slate-400">Early access members get 3 free charging sessions. Leave your details and we'll reach out when EV charging goes live in your city.</p>
                    <button onClick={() => setIsModalOpen(true)} className="btn-orange">
                        Join Waitlist <ArrowRight className="ml-2 w-4 h-4" />
                    </button>
                </div>
            </section>
        </PageTransition>
    );
}
