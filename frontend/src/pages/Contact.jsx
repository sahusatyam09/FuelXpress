import React, { useState } from 'react';
import { ArrowRight, Send, Mail, Phone, Clock, MapPin } from 'lucide-react';
import PageTransition from '../components/PageTransition';

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [status, setStatus] = useState('idle'); // idle, loading, success, error

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        
        // Simulate local success without backend dependency
        setTimeout(() => {
            setStatus('success');
        }, 800);
    };

    return (
        <PageTransition>
            {/* Hero */}
            <section className="pt-20 pb-12 px-6">
                <div className="max-w-5xl mx-auto space-y-6">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-xs font-bold uppercase tracking-widest">
                        Get in Touch
                    </div>
                    <h1 className="text-5xl font-extrabold text-slate-900 dark:text-white">
                        We're Here <span className="text-orange-500">24/7.</span>
                    </h1>
                    <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl">
                        Questions about your delivery, corporate pricing, or just want to say hello? Our team responds within 2 business hours.
                    </p>
                </div>
            </section>

            <section className="py-12 px-6">
                <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-10">

                    {/* Contact Form */}
                    <div className="lg:col-span-3 glass-card p-8 space-y-6">
                        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Send Us a Message</h2>
                        {status === 'success' ? (
                            <div className="text-center py-12 space-y-4">
                                <div className="text-5xl">✅</div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Message Received!</h3>
                                <p className="text-slate-500 dark:text-slate-400">Our team will get back to you within 2 business hours.</p>
                                <button onClick={() => setStatus('idle')} className="text-sm text-orange-500 font-bold hover:underline">
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                {status === 'error' && (
                                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
                                        ❌ Something went wrong. Please try again.
                                    </div>
                                )}
                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div className="space-y-1.5">
                                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Full Name</label>
                                        <input
                                            type="text"
                                            required
                                            value={form.name}
                                            onChange={e => setForm({...form, name: e.target.value})}
                                            placeholder="Arjun Sharma"
                                            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-orange-500 transition-colors text-sm"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Email Address</label>
                                        <input
                                            type="email"
                                            required
                                            value={form.email}
                                            onChange={e => setForm({...form, email: e.target.value})}
                                            placeholder="arjun@company.in"
                                            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-orange-500 transition-colors text-sm"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Subject</label>
                                    <select
                                        value={form.subject}
                                        onChange={e => setForm({...form, subject: e.target.value})}
                                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-orange-500 transition-colors text-sm"
                                    >
                                        <option value="">Select a topic…</option>
                                        <option>Delivery Issue</option>
                                        <option>Corporate / Fleet Inquiry</option>
                                        <option>Bulk Order Quote</option>
                                        <option>Billing & Payments</option>
                                        <option>Partnership</option>
                                        <option>Press & Media</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Message</label>
                                    <textarea
                                        rows={5}
                                        required
                                        value={form.message}
                                        onChange={e => setForm({...form, message: e.target.value})}
                                        placeholder="Tell us how we can help…"
                                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-orange-500 transition-colors text-sm resize-none"
                                    />
                                </div>
                                <button 
                                    type="submit" 
                                    disabled={status === 'loading'}
                                    id="contact-submit-btn" 
                                    className="btn-orange w-full justify-center disabled:opacity-50"
                                >
                                    {status === 'loading' ? (
                                        <div className="flex items-center space-x-2">
                                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            <span>Sending...</span>
                                        </div>
                                    ) : (
                                        <><Send className="mr-2 w-4 h-4" /> Send Message</>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>

                    {/* Contact Info */}
                    <div className="lg:col-span-2 space-y-5">
                        {[
                            { icon: <Mail className="w-5 h-5 text-orange-500" />, label: 'Email Support', val: 'support@fuelxpress.in', sub: 'Response within 2 hours', href: 'mailto:support@fuelxpress.in' },
                            { icon: <Phone className="w-5 h-5 text-blue-500" />,  label: 'Toll-Free Hotline', val: '1800-123-4567', sub: '24/7 live support', href: 'tel:+911800123456' },
                            { icon: <Clock className="w-5 h-5 text-green-500" />, label: 'Operating Hours', val: '24 hours a day', sub: '7 days a week, 365 days a year', href: null },
                            { icon: <MapPin className="w-5 h-5 text-purple-500" />,label: 'Headquarters', val: 'Koregaon Park, Pune 411001', sub: 'Maharashtra, India', href: null },
                        ].map(c => (
                            <div key={c.label} className="glass-card p-6 flex items-start space-x-4">
                                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
                                    {c.icon}
                                </div>
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">{c.label}</p>
                                    {c.href
                                        ? <a href={c.href} className="font-bold text-slate-900 dark:text-white hover:text-orange-500 transition-colors text-sm">{c.val}</a>
                                        : <p className="font-bold text-slate-900 dark:text-white text-sm">{c.val}</p>
                                    }
                                    <p className="text-xs text-slate-400 mt-0.5">{c.sub}</p>
                                </div>
                            </div>
                        ))}

                        <div className="glass-card p-6 bg-orange-500/5 border border-orange-500/20">
                            <p className="text-sm font-bold text-orange-500 mb-1">⚡ Emergency Fuel?</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">For immediate roadside fuel delivery, skip the form and order directly in the app. Average response time: 22 minutes.</p>
                        </div>
                    </div>
                </div>
            </section>
        </PageTransition>
    );
}
