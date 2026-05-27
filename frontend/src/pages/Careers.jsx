import React, { useState } from 'react';
import { ArrowRight, MapPin, Briefcase, Code, Truck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import JobApplicationModal from '../components/JobApplicationModal';

const roles = [
    {
        icon: <Truck className="w-6 h-6 text-orange-500" />,
        title: 'Delivery Driver (Fuel Tanker)',
        location: 'Pune / Mumbai / Bangalore',
        type: 'Full-Time',
        dept: 'Operations',
        desc: "Join our fleet as a certified fuel delivery driver. You'll operate a BIS-certified tanker, follow safety protocols, and be the face of FuelXpress for thousands of customers. Valid HMV license required.",
        requirements: ['Valid HMV driving license', 'HMVL + Fuel Handling certification', 'Smartphone proficiency', '2+ years commercial driving'],
    },
    {
        icon: <Code className="w-6 h-6 text-blue-500" />,
        title: 'Senior Backend Engineer (Node.js)',
        location: 'Remote / Pune HQ',
        type: 'Full-Time',
        dept: 'Engineering',
        desc: "Scale our real-time dispatch platform serving 480+ vehicles and thousands of daily orders. You'll work on our fleet routing engine, payment infrastructure, and the API platform used by enterprise partners.",
        requirements: ['5+ years Node.js / TypeScript', 'Experience with distributed systems', 'PostgreSQL + Redis expertise', 'AWS or GCP background'],
    },
    {
        icon: <Briefcase className="w-6 h-6 text-purple-500" />,
        title: 'Growth Marketing Manager',
        location: 'Mumbai / Remote',
        type: 'Full-Time',
        dept: 'Marketing',
        desc: "Own the growth funnel from awareness to retention. You'll drive user acquisition via performance marketing, lead the referral program, and analyze cohort data to optimize LTV across our 11-city footprint.",
        requirements: ['4+ years growth / performance marketing', 'Experience with Meta Ads & Google UAC', 'Analytical mindset with SQL basics', 'Startup experience preferred'],
    },
];

const perks = [
    { icon: '🌍', title: 'Remote-Friendly',    desc: 'Engineering roles are remote-first.' },
    { icon: '💰', title: 'Competitive Pay',     desc: 'Market-rate + ESOP for early joiners.' },
    { icon: '🏥', title: 'Health Insurance',    desc: 'Full family coverage from day 1.' },
    { icon: '⚡', title: 'Fast Growth',         desc: 'Series A startup — own meaningful work.' },
];

export default function Careers() {
    const [openRole, setOpenRole] = useState(null);
    const [applyingRole, setApplyingRole] = useState(null);
    const navigate = useNavigate();
    return (
        <PageTransition>
            <JobApplicationModal 
                isOpen={!!applyingRole} 
                onClose={() => setApplyingRole(null)} 
                roleTitle={applyingRole} 
            />
            <section className="pt-20 pb-16 px-6">
                <div className="max-w-5xl mx-auto space-y-8">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 text-xs font-bold uppercase tracking-widest">
                        Careers
                    </div>
                    <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight">
                        Build the Future of <span className="text-orange-500">Energy Delivery.</span>
                    </h1>
                    <p className="text-xl text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed">
                        We're a passionate, fast-moving team on a mission to redefine how the world refuels. If you want to work on hard problems that matter, drive real impact, and grow fast — you're in the right place.
                    </p>
                    <div className="flex items-center space-x-4">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">3 Open Roles · Actively Hiring</span>
                    </div>
                </div>
            </section>

            {/* Perks */}
            <section className="py-10 px-6 bg-slate-50 dark:bg-transparent border-y border-slate-200 dark:border-slate-800">
                <div className="max-w-5xl mx-auto grid sm:grid-cols-4 gap-5">
                    {perks.map(p => (
                        <div key={p.title} className="flex items-center space-x-3">
                            <span className="text-2xl">{p.icon}</span>
                            <div>
                                <p className="font-bold text-slate-900 dark:text-white text-sm">{p.title}</p>
                                <p className="text-xs text-slate-400">{p.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Roles */}
            <section className="py-20 px-6">
                <div className="max-w-5xl mx-auto space-y-5">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-8">Open Positions</h2>
                    {roles.map((role, i) => (
                        <div key={i} className={`glass-card overflow-hidden transition-all ${openRole === i ? 'ring-2 ring-orange-500/40' : ''}`}>
                            <button
                                id={`career-role-${i}`}
                                className="w-full p-8 flex items-start justify-between text-left"
                                onClick={() => setOpenRole(openRole === i ? null : i)}
                            >
                                <div className="flex items-start space-x-5">
                                    <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
                                        {role.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{role.title}</h3>
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center space-x-1">
                                                <MapPin className="w-3 h-3" /> <span>{role.location}</span>
                                            </span>
                                            <span className="text-xs px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400">{role.type}</span>
                                            <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">{role.dept}</span>
                                        </div>
                                    </div>
                                </div>
                                <ArrowRight className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform mt-1 ${openRole === i ? 'rotate-90' : ''}`} />
                            </button>
                            {openRole === i && (
                                <div className="px-8 pb-8 border-t border-slate-200 dark:border-slate-800 pt-6 space-y-5">
                                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{role.desc}</p>
                                    <div>
                                        <p className="font-bold text-slate-900 dark:text-white text-sm mb-3">Requirements</p>
                                        <ul className="space-y-1">
                                            {role.requirements.map(r => (
                                                <li key={r} className="flex items-center space-x-2 text-sm text-slate-500 dark:text-slate-400">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0" />
                                                    <span>{r}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <button
                                        id={`apply-${i}`}
                                        onClick={() => setApplyingRole(role.title)}
                                        className="btn-orange text-sm px-6 py-3"
                                    >
                                        Apply for This Role <ArrowRight className="ml-2 w-4 h-4" />
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-16 px-6 bg-slate-50 dark:bg-transparent">
                <div className="max-w-3xl mx-auto text-center space-y-6">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Don't See the Right Role?</h2>
                    <p className="text-slate-500 dark:text-slate-400">We grow our team by referrals and culture fit more than job boards. Drop us your CV and tell us how you can contribute.</p>
                    <button onClick={() => navigate('/contact')} className="btn-orange">
                        Send an Open Application
                    </button>
                </div>
            </section>
        </PageTransition>
    );
}
