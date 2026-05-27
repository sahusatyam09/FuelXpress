import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Brain, Car, Bike, Truck,
    Gauge, Info, Zap, AlertTriangle,
    CheckCircle2, Sparkles, Play,
    Activity, Wind, Fuel, Map,
    ChevronRight, X
} from 'lucide-react';

const FuelPredictor = ({
    inline = false,
    initialQty = 10,
    initialFuel = 'Petrol',
    onApplyRecommendation,
    onClose
}) => {
    const navigate = useNavigate();

    // --- STATE ---
    const [fuelType, setFuelType] = useState(initialFuel);
    const [quantity, setQuantity] = useState(initialQty);
    const [vehicleType, setVehicleType] = useState('Car');
    const [mileage, setMileage] = useState(15); // Default km/L for Car
    const [condition, setCondition] = useState('Mixed');
    const [traffic, setTraffic] = useState('Medium');
    const [load, setLoad] = useState('Medium');
    const [isDemoPlaying, setIsDemoPlaying] = useState(false);

    // Auto-update mileage based on vehicle
    useEffect(() => {
        if (vehicleType === 'Bike') setMileage(45);
        if (vehicleType === 'Car') setMileage(15);
        if (vehicleType === 'Truck') setMileage(6);
    }, [vehicleType]);

    // Sync quantity if prop changes (for bidirectional sync in inline mode)
    useEffect(() => {
        if (initialQty) setQuantity(initialQty);
    }, [initialQty]);

    // --- PREDICTION LOGIC ---
    const prediction = useMemo(() => {
        const baseDistance = quantity * mileage;
        let factor = 1.0;

        // Condition adjustments
        if (condition === 'City') factor -= 0.20;
        if (condition === 'Highway') factor += 0.10;

        // Traffic adjustments
        if (traffic === 'High') factor -= 0.10;
        if (traffic === 'Low') factor += 0.05;

        // Load adjustments
        if (load === 'Heavy') factor -= 0.15;
        if (load === 'Light') factor += 0.05;

        const finalRange = Math.round(baseDistance * factor);
        const adjustedMileage = (mileage * factor).toFixed(1);

        // AI Suggestion Engine
        let suggestion = "";
        let recommendedQty = quantity;
        let confidence = "High";
        let explanation = "";

        if (finalRange < 50) {
            suggestion = `Low Range! Consider adding at least ${vehicleType === 'Bike' ? '1-2L' : '5L'} for a safer journey.`;
            recommendedQty = quantity + (vehicleType === 'Bike' ? 2 : 5);
            confidence = "Medium";
            explanation = "Your current fuel level provides minimal buffer for traffic delays.";
        } else if (traffic === 'High' && load === 'Heavy') {
            suggestion = "Challenging conditions detected. Adding 2L will optimize your fuel security.";
            recommendedQty = quantity + 2;
            confidence = "Medium";
            explanation = "High traffic and heavy loads drastically reduce your effective range.";
        } else {
            suggestion = "Optimal fuel balance attained for these parameters.";
            confidence = "High";
            explanation = "Based on your vehicle efficiency and expected driving conditions.";
        }

        return {
            range: finalRange,
            adjustedMileage,
            suggestion,
            recommendedQty,
            confidence,
            explanation,
            isSafe: finalRange >= 50
        };
    }, [quantity, mileage, condition, traffic, load, vehicleType]);

    // --- DEMO SIMULATION ---
    const runDemo = async () => {
        if (isDemoPlaying) return;
        setIsDemoPlaying(true);

        const stages = [
            { v: 'Truck', q: 40, c: 'Highway', t: 'Low', l: 'Heavy' },
            { v: 'Bike', q: 5, c: 'City', t: 'High', l: 'Light' },
            { v: 'Car', q: 15, c: 'Mixed', t: 'Medium', l: 'Medium' }
        ];

        for (const stage of stages) {
            setVehicleType(stage.v);
            setQuantity(stage.q);
            setCondition(stage.c);
            setTraffic(stage.t);
            setLoad(stage.l);
            await new Promise(r => setTimeout(r, 1200));
        }

        setIsDemoPlaying(false);
    };

    const containerVariants = {
        hidden: { opacity: 0, scale: inline ? 1 : 0.9, y: 20 },
        visible: { opacity: 1, scale: 1, y: 0 }
    };

    const InputLabel = ({ icon: Icon, label }) => (
        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 flex items-center gap-1.5">
            <Icon size={12} className="text-orange-500" />
            {label}
        </label>
    );

    const mainContent = (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            onClick={(e) => e.stopPropagation()}
            className={`flex flex-col ${inline ? 'w-full' : 'w-[380px] z-[999]'} glass-card overflow-hidden shadow-2xl border-orange-500/10`}
        >
            {/* Header */}
            <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-orange-500/10 to-blue-500/10 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-orange-500 rounded-xl shadow-lg shadow-orange-500/20 text-white">
                        <Brain size={18} />
                    </div>
                    <div>
                        <h4 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight">AI Fuel Assistant</h4>
                        <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Predictor Active</span>
                        </div>
                    </div>
                </div>
                {!inline && (
                    <button onClick={onClose} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-xl transition-colors text-slate-400">
                        <X size={16} />
                    </button>
                )}
            </div>

            <div className="p-6 space-y-6 max-h-[500px] overflow-y-auto no-scrollbar">
                {/* Result Display */}
                <div className="relative p-6 rounded-3xl bg-slate-900 dark:bg-black/40 overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Sparkles size={60} className="text-orange-500" />
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-500/70 mb-1">Estimated Range</p>
                    <div className="flex items-baseline gap-2">
                        <motion.span
                            key={prediction.range}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="text-5xl font-black text-white"
                        >
                            {prediction.range}
                        </motion.span>
                        <span className="text-xl font-bold text-slate-500 uppercase">km</span>
                    </div>

                    {/* Range Bar */}
                    <div className="mt-4 h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min((prediction.range / (vehicleType === 'Bike' ? 600 : 1000)) * 100, 100)}%` }}
                            className={`h-full bg-gradient-to-r ${prediction.isSafe ? 'from-orange-500 to-amber-400' : 'from-red-500 to-orange-500'} shadow-[0_0_10px_rgba(249,115,22,0.3)]`}
                        />
                    </div>
                    <div className="mt-3 flex justify-between text-[10px] font-bold uppercase tracking-wider">
                        <span className="text-slate-500">Eff: {prediction.adjustedMileage} km/L</span>
                        <span className={prediction.isSafe ? 'text-green-400' : 'text-red-400'}>
                            {prediction.isSafe ? '✅ Sufficient' : '⚠️ Low Coverage'}
                        </span>
                    </div>
                </div>

                {/* Inputs Grid */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                        <InputLabel icon={Fuel} label="Quantity (Liters)" />
                        <div className="flex gap-4">
                            <input
                                type="range" min="1" max={vehicleType === 'Bike' ? '20' : vehicleType === 'Car' ? '60' : '200'} step="1"
                                value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}
                                className="flex-grow h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-orange-500"
                            />
                            <input
                                type="number" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}
                                className="w-16 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1 text-sm font-bold text-slate-900 dark:text-white"
                            />
                        </div>
                    </div>

                    <div>
                        <InputLabel icon={Car} label="Vehicle" />
                        <select
                            value={vehicleType} onChange={(e) => setVehicleType(e.target.value)}
                            className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 outline-none focus:ring-1 focus:ring-orange-500"
                        >
                            <option>Bike</option>
                            <option>Car</option>
                            <option>Truck</option>
                        </select>
                    </div>

                    <div>
                        <InputLabel icon={Activity} label="Driving" />
                        <select
                            value={condition} onChange={(e) => setCondition(e.target.value)}
                            className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 outline-none focus:ring-1 focus:ring-orange-500"
                        >
                            <option>Mixed</option>
                            <option>City</option>
                            <option>Highway</option>
                        </select>
                    </div>

                    <div>
                        <InputLabel icon={Activity} label="Traffic" />
                        <select
                            value={traffic} onChange={(e) => setTraffic(e.target.value)}
                            className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 outline-none focus:ring-1 focus:ring-orange-500"
                        >
                            <option>Low</option>
                            <option>Medium</option>
                            <option>High</option>
                        </select>
                    </div>

                    <div>
                        <InputLabel icon={Activity} label="Load" />
                        <select
                            value={load} onChange={(e) => setLoad(e.target.value)}
                            className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 outline-none focus:ring-1 focus:ring-orange-500"
                        >
                            <option>Light</option>
                            <option>Medium</option>
                            <option>Heavy</option>
                        </select>
                    </div>
                </div>

                {/* AI Insight Section */}
                <div className="p-4 rounded-2xl bg-orange-500/5 border border-orange-500/20 space-y-3">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Sparkles size={14} className="text-orange-500" />
                            <span className="text-[10px] font-black tracking-widest text-slate-500 uppercase">AI Recommendation</span>
                        </div>
                        <div className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${prediction.confidence === 'High' ? 'bg-green-500/20 text-green-500' : 'bg-orange-500/20 text-orange-500'
                            }`}>
                            {prediction.confidence} Confidence
                        </div>
                    </div>
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200 leading-tight">
                        {prediction.suggestion}
                    </p>
                    <div className="flex items-start gap-2 pt-2">
                        <div className="p-1 bg-blue-500/10 rounded flex-shrink-0">
                            <Info size={10} className="text-blue-500" />
                        </div>
                        <p className="text-[10px] text-slate-500 font-medium">
                            {prediction.explanation}
                        </p>
                    </div>

                    {prediction.recommendedQty !== quantity && (
                        <button
                            onClick={() => onApplyRecommendation?.(prediction.recommendedQty)}
                            className="w-full mt-2 py-3 bg-white dark:bg-slate-900 border border-orange-500/30 rounded-xl text-orange-500 text-xs font-black uppercase tracking-wider hover:bg-orange-500 hover:text-white transition-all transform active:scale-[0.98]"
                        >
                            Apply AI Suggestion ({prediction.recommendedQty}L)
                        </button>
                    )}
                </div>

                {/* demo button */}
                <div className="flex gap-3">
                    <button
                        onClick={runDemo}
                        disabled={isDemoPlaying}
                        className="flex-grow py-3 bg-slate-900 dark:bg-slate-800 text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-slate-700 transition-all disabled:opacity-50"
                    >
                        <Play size={12} fill="currentColor" />
                        {isDemoPlaying ? 'Simulating...' : 'Run Simulation'}
                    </button>

                    {!inline && (
                        <button
                            onClick={() => {
                                navigate(`/order.html?qty=${quantity}&v=${vehicleType}&fuel=${fuelType}`);
                                onClose?.();
                            }}
                            className="px-6 py-3 bg-orange-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition-all flex items-center gap-2"
                        >
                            Order Now <ChevronRight size={12} />
                        </button>
                    )}
                </div>
            </div>

            {/* Subtle Footer */}
            <div className="p-4 bg-slate-50 dark:bg-white/5 text-center">
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-[0.3em]">Smart Energy Logistics Layer 1.0</p>
            </div>
        </motion.div>
    );

    if (inline) return mainContent;

    return (
        <div className="fixed inset-0 z-[1000] flex items-start justify-center pointer-events-none p-4 pt-24 min-h-full">
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-slate-950/60 backdrop-blur-md pointer-events-auto"
            />
            
            <motion.div 
                drag
                dragMomentum={false}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative z-[1001] w-full max-w-[400px] pointer-events-auto max-h-[90vh] overflow-hidden flex flex-col cursor-grab active:cursor-grabbing shadow-3xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-slate-300 dark:bg-slate-700 rounded-full z-[1002] opacity-50" />
                {mainContent}
            </motion.div>
        </div>
    );
};

export default FuelPredictor;
