import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, CheckCircle, Mail } from 'lucide-react';

const PriceAlertModal = ({ isOpen, onClose }) => {
    const [step, setStep] = useState(1);
    const [fuelType, setFuelType] = useState('petrol');
    const [targetPrice, setTargetPrice] = useState('');
    const [contact, setContact] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            await fetch('/api/alerts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fuelType, targetPrice, contact })
            });

            setTimeout(() => {
                setIsLoading(false);
                setStep(2);
                setTimeout(() => {
                    setStep(1);
                    setTargetPrice('');
                    setContact('');
                    onClose();
                }, 3000);
            }, 1000);
            
        } catch (error) {
            console.error("Alert save failed", error);
            setIsLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[1000] flex items-start justify-center p-6 pt-24 pointer-events-none">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[60] bg-slate-900/60 backdrop-blur-md pointer-events-auto"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative z-[70] w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 pointer-events-auto"
                    >
                        <div className="relative p-8">
                            <button 
                                onClick={onClose}
                                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white bg-slate-100 dark:bg-slate-800 rounded-full transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            {step === 1 ? (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                    <div className="w-14 h-14 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6">
                                        <Bell className="w-7 h-7 text-orange-500" />
                                    </div>
                                    <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Smart Price Alert</h2>
                                    <p className="text-slate-500 dark:text-slate-400 mb-8 font-medium">
                                        We'll instantly notify you when the market price drops to your target.
                                    </p>

                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Fuel Type</label>
                                                <select 
                                                    value={fuelType}
                                                    onChange={e => setFuelType(e.target.value)}
                                                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 dark:focus:border-orange-500 transition-colors font-semibold"
                                                >
                                                    <option value="petrol">Petrol (L)</option>
                                                    <option value="diesel">Diesel (L)</option>
                                                    <option value="cng">CNG (Kg)</option>
                                                    <option value="autogas">AutoGas (L)</option>
                                                    <option value="lpg">LPG (Cyl)</option>
                                                </select>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Target (₹)</label>
                                                <div className="relative">
                                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                                                    <input 
                                                        type="number"
                                                        required
                                                        placeholder="95"
                                                        value={targetPrice}
                                                        onChange={e => setTargetPrice(e.target.value)}
                                                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl pl-8 pr-4 py-3 focus:outline-none focus:border-orange-500 transition-colors font-bold"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2 pt-2">
                                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Email or Phone</label>
                                            <div className="relative">
                                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                                <input 
                                                    type="text"
                                                    required
                                                    placeholder="Enter email to notify"
                                                    value={contact}
                                                    onChange={e => setContact(e.target.value)}
                                                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-orange-500 transition-colors font-medium"
                                                />
                                            </div>
                                        </div>

                                        <button 
                                            type="submit"
                                            disabled={isLoading}
                                            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg rounded-xl py-4 transition-all shadow-xl shadow-orange-500/20 active:scale-[0.98] mt-4 flex justify-center items-center h-14"
                                        >
                                            {isLoading ? <span className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : "Set Alert"}
                                        </button>
                                    </form>
                                </motion.div>
                            ) : (
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.8 }} 
                                    animate={{ opacity: 1, scale: 1 }} 
                                    className="text-center py-8"
                                >
                                    <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle className="w-10 h-10 text-green-500" />
                                    </div>
                                    <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-3">Alert Activated!</h2>
                                    <p className="text-slate-500 dark:text-slate-400 font-medium">
                                        We will securely monitor the market and notify you before everyone else.
                                    </p>
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default PriceAlertModal;
