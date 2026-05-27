import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, X, LogIn } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LoginRequiredModal = ({ isOpen, onClose }) => {
    const navigate = useNavigate();

    if (!isOpen) return null;

    const handleLoginRedirect = () => {
        onClose();
        navigate('/login');
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-start justify-center p-6 pt-24">
                    {/* Dark Overlay with Blur */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
                    />

                    {/* Modal Card */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.95, opacity: 0, y: 10 }}
                        className="relative w-full max-w-md glass-card p-8 text-center border-white/10 shadow-2xl shadow-orange-500/10 overflow-hidden"
                    >
                        {/* Background Decoration */}
                        <div className="absolute -top-24 -right-24 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl" />
                        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl" />

                        {/* Lock Icon */}
                        <div className="relative mx-auto w-20 h-20 bg-orange-500/10 rounded-3xl flex items-center justify-center mb-6 group">
                            <motion.div
                                animate={{ rotate: [0, -10, 10, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            >
                                <Lock className="w-10 h-10 text-orange-500" />
                            </motion.div>
                            <div className="absolute inset-0 bg-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>

                        {/* Text Content */}
                        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">Login Required 🔒</h2>
                        <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                            Please login to your account to access <span className="text-orange-500 font-bold">Live Tracking</span> and other premium features.
                        </p>

                        {/* Action Buttons */}
                        <div className="flex flex-col space-y-3 relative z-10">
                            <button
                                onClick={handleLoginRedirect}
                                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg shadow-orange-500/30 transition-all fx-btn fx-glow-hover flex items-center justify-center space-x-2"
                            >
                                <LogIn className="w-4 h-4" />
                                <span>Go to Login</span>
                            </button>
                            <button
                                onClick={onClose}
                                className="w-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 py-4 rounded-2xl font-bold text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-all fx-btn border border-transparent hover:border-slate-300 dark:hover:border-slate-700"
                            >
                                Maybe Later
                            </button>
                        </div>

                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default LoginRequiredModal;
