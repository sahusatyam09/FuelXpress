import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, Info, Zap, Droplets, Flame, Wind, CheckCircle2 } from 'lucide-react';
import { useFuelPrices } from '../context/FuelPriceContext';

const PriceDetailsModal = ({ isOpen, onClose }) => {
    const { prices, lastUpdated } = useFuelPrices();

    const fuelHighlights = [
        {
            key: 'petrol',
            label: 'Petrol',
            price: prices.petrol,
            unit: 'L',
            icon: Zap,
            color: 'orange',
            description: 'Standard unleaded gasoline optimized for modern engines.',
            features: ['High Efficiency', 'Clean Combustion']
        },
        {
            key: 'diesel',
            label: 'Diesel',
            price: prices.diesel,
            unit: 'L',
            icon: Droplets,
            color: 'blue',
            description: 'High-torque fuel designed for heavy-duty vehicles and SUVs.',
            features: ['Superior Torque', 'Long Range']
        },
        {
            key: 'cng',
            label: 'CNG',
            price: prices.cng,
            unit: 'kg',
            icon: Wind,
            color: 'green',
            description: 'Compressed Natural Gas - the eco-friendly alternative for urban commuting.',
            features: ['Low Emissions', 'Economical']
        },
        {
            key: 'autogas',
            label: 'AutoGas',
            price: prices.autogas,
            unit: 'L',
            icon: Flame,
            color: 'purple',
            description: 'LPG optimized for vehicle performance and reliability.',
            features: ['Smooth Drive', 'Reliable Ignition']
        },
        {
            key: 'lpg',
            label: 'LPG (Domestic)',
            price: prices.lpg,
            unit: 'Cyl',
            icon: Flame,
            color: 'red',
            description: 'Standard 14.2kg domestic cylinder for household and commercial use.',
            features: ['Safe Storage', 'High Heat output']
        }
    ];

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[1000] flex items-start justify-center p-6 pt-24">
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
                />
                
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="relative w-full max-w-4xl bg-white dark:bg-slate-950 rounded-[2.5rem] shadow-3xl border border-slate-200 dark:border-slate-800 overflow-hidden"
                >
                    {/* Header */}
                    <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-gradient-to-r from-orange-500/5 to-transparent">
                        <div>
                            <div className="flex items-center space-x-2 text-orange-500 mb-1">
                                <TrendingUp size={18} />
                                <span className="text-xs font-black uppercase tracking-[0.2em]">Market Intelligence</span>
                            </div>
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white">Live Fuel <span className="text-orange-500">Analytics</span></h2>
                            <p className="text-xs text-slate-500 font-bold mt-1 uppercase tracking-widest">
                                Valid as of: {lastUpdated.toLocaleTimeString()} • Real-time Updates Active
                            </p>
                        </div>
                        <button 
                            onClick={onClose}
                            className="p-3 bg-slate-100 dark:bg-slate-900 text-slate-500 hover:text-orange-500 rounded-2xl transition-all hover:rotate-90"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="p-8 max-h-[70vh] overflow-y-auto no-scrollbar grid md:grid-cols-2 gap-6">
                        {fuelHighlights.map((fuel) => {
                            const Icon = fuel.icon;
                            return (
                                <motion.div 
                                    key={fuel.key}
                                    whileHover={{ y: -4 }}
                                    className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 group transition-all"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div className={`p-3 rounded-2xl bg-${fuel.color}-500/10 text-${fuel.color}-500 group-hover:scale-110 transition-transform`}>
                                            <Icon size={24} />
                                        </div>
                                        <div className="text-right">
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Current Rate</span>
                                            <div className="flex items-baseline justify-end space-x-1">
                                                <span className="text-2xl font-black text-slate-900 dark:text-white group-hover:text-orange-500 transition-colors">₹{fuel.price}</span>
                                                <span className="text-xs font-bold text-slate-400">/{fuel.unit}</span>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2">{fuel.label}</h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                                        {fuel.description}
                                    </p>
                                    
                                    <div className="flex flex-wrap gap-2">
                                        {fuel.features.map((f, i) => (
                                            <div key={i} className="flex items-center space-x-1 bg-white dark:bg-slate-800 px-2.5 py-1 rounded-full border border-slate-100 dark:border-slate-700">
                                                <CheckCircle2 size={10} className="text-green-500" />
                                                <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-tight">{f}</span>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Footer */}
                    <div className="p-6 bg-slate-50/50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div className="flex items-center space-x-2 text-slate-500">
                            <Info size={14} />
                            <p className="text-[10px] font-bold uppercase tracking-wider">Prices include standard regional taxes and logistics fees.</p>
                        </div>
                        <button 
                            onClick={onClose}
                            className="px-8 py-3 bg-orange-500 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20"
                        >
                            Got it
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default PriceDetailsModal;
