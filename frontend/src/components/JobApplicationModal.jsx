import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Briefcase, Mail, User, Phone, Link2, FileText, Loader2 } from 'lucide-react';

export default function JobApplicationModal({ isOpen, onClose, roleTitle }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        portfolioLink: '',
        coverLetter: ''
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await fetch('/api/careers/apply', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...formData, role: roleTitle })
            });
            const data = await response.json();

            if (data.success) {
                setSuccess(true);
                setTimeout(() => {
                    setSuccess(false);
                    onClose();
                }, 3000);
            } else {
                setError(data.message || 'Submission failed');
            }
        } catch (err) {
            setError('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
            >
                <motion.div
                    initial={{ scale: 0.9, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 20 }}
                    className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative"
                >
                    {/* Header */}
                    <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-500">
                                <Briefcase className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-lg">Apply for Role</h3>
                                <p className="text-orange-500 text-xs font-bold uppercase tracking-widest">{roleTitle}</p>
                            </div>
                        </div>
                        <button onClick={onClose} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Body */}
                    <div className="p-6">
                        {success ? (
                            <div className="py-12 text-center text-green-400 flex flex-col items-center">
                                <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6">
                                    <Send className="w-10 h-10" />
                                </div>
                                <h2 className="text-2xl font-black text-white mb-2">Application Received!</h2>
                                <p className="text-sm font-medium">Our talent team will review your profile and reach out shortly.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                {error && <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold rounded-xl text-center">{error}</div>}
                                
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Full Name</label>
                                        <div className="relative">
                                            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                            <input required name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" className="w-full bg-slate-950 border border-slate-800 text-white text-sm rounded-xl py-3 pl-10 pr-4 focus:border-orange-500/50 outline-none" />
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Email</label>
                                        <div className="relative">
                                            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                            <input required type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" className="w-full bg-slate-950 border border-slate-800 text-white text-sm rounded-xl py-3 pl-10 pr-4 focus:border-orange-500/50 outline-none" />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Phone Number</label>
                                        <div className="relative">
                                            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                            <input required type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" className="w-full bg-slate-950 border border-slate-800 text-white text-sm rounded-xl py-3 pl-10 pr-4 focus:border-orange-500/50 outline-none" />
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Resume / Portfolio Link</label>
                                        <div className="relative">
                                            <Link2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                            <input required type="url" name="portfolioLink" value={formData.portfolioLink} onChange={handleChange} placeholder="https://drive.google.com/..." className="w-full bg-slate-950 border border-slate-800 text-white text-sm rounded-xl py-3 pl-10 pr-4 focus:border-orange-500/50 outline-none" />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Cover Letter (Optional)</label>
                                    <div className="relative">
                                        <FileText className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                                        <textarea name="coverLetter" value={formData.coverLetter} onChange={handleChange} placeholder="Why are you a great fit?" rows="3" className="w-full bg-slate-950 border border-slate-800 text-white text-sm rounded-xl py-3 pl-10 pr-4 focus:border-orange-500/50 outline-none resize-none"></textarea>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full mt-4 bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-black shadow-lg shadow-orange-500/20 transition-all flex items-center justify-center space-x-2"
                                >
                                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                                        <><span>Submit Application</span><Send className="w-4 h-4" /></>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
