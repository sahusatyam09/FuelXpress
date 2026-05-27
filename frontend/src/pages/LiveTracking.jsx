import React, { useState, useEffect } from 'react';
import { MapPin, Clock, User, Truck, Phone, Zap, Navigation, CheckCircle, AlertCircle, ChevronRight, Droplets } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import Reveal, { RevealGroup } from '../components/Reveal';

const driverInfo = {
    name: 'Vikram Singh',
    rating: 4.9,
    trips: 1247,
    vehicle: 'TN 09 AX 7832',
    capacity: '500L Petrol Tanker',
    phone: '+91 98765 43210',
    avatar: 'V',
};

// Compact SVG map with animated truck
const MapCanvas = ({ truckPos }) => (
    <div className="relative w-full h-full overflow-hidden bg-slate-100 dark:bg-slate-900 transition-colors duration-500">
        {/* Grid overlay */}
        <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                    <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" className="text-slate-200 dark:text-slate-800" strokeWidth="0.5"/>
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Roads */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
            {/* Main horizontal road */}
            <rect x="0" y="45%" width="100%" height="32" fill="currentColor" className="text-slate-200 dark:text-slate-800" rx="4"/>
            <line x1="0" y1="46.8%" x2="100%" y2="46.8%" stroke="#f59e0b" strokeWidth="1" strokeDasharray="20,15" opacity="0.4"/>
            {/* Vertical road */}
            <rect x="35%" y="0" width="28" height="100%" fill="currentColor" className="text-slate-200 dark:text-slate-800" rx="4"/>
            {/* Secondary road */}
            <rect x="0" y="20%" width="100%" height="18" fill="currentColor" className="text-slate-200 dark:text-slate-800" rx="3" opacity="0.6"/>
            <rect x="0" y="72%" width="100%" height="18" fill="currentColor" className="text-slate-200 dark:text-slate-800" rx="3" opacity="0.6"/>
            {/* Vertical secondary */}
            <rect x="65%" y="0" width="18" height="100%" fill="currentColor" className="text-slate-200 dark:text-slate-800" rx="3" opacity="0.6"/>
            <rect x="15%" y="0" width="18" height="100%" fill="currentColor" className="text-slate-200 dark:text-slate-800" rx="3" opacity="0.6"/>

            {/* Route highlight path */}
            <motion.path
                initial={{ strokeDashoffset: 1000, opacity: 0 }}
                animate={{ strokeDashoffset: 0, opacity: 0.7 }}
                transition={{ duration: 2, ease: "easeInOut" }}
                d={`M ${truckPos.x}% 47% L 36.5% 47% L 36.5% 47%`}
                fill="none" stroke="#f97316" strokeWidth="3" strokeDasharray="8,4"
            />

            {/* Destination pin area */}
            <circle cx="36.5%" cy="47%" r="40" fill="rgba(249,115,22,0.08)" />
            <circle cx="36.5%" cy="47%" r="20" fill="rgba(249,115,22,0.12)" />
        </svg>

        {/* City labels */}
        <RevealGroup stagger={0.2} direction="up" className="absolute inset-0 pointer-events-none">
            <div className="absolute top-[18%] left-[25%] text-slate-600 text-xs font-medium">Koregaon Park</div>
            <div className="absolute top-[18%] left-[55%] text-slate-600 text-xs font-medium">Kalyani Nagar</div>
            <div className="absolute top-[70%] left-[22%] text-slate-600 text-xs font-medium">Viman Nagar</div>
            <div className="absolute top-[70%] left-[55%] text-slate-600 text-xs font-medium">Hadapsar</div>
        </RevealGroup>

        {/* Animated Truck */}
        <div
            className="absolute transition-all duration-1000 ease-linear"
            style={{ left: `${truckPos.x}%`, top: 'calc(47% - 16px)', transform: 'translateX(-50%)' }}
        >
            <div className="relative">
                <div className="absolute -inset-4 rounded-full bg-orange-500/20 animate-ping" />
                <motion.div 
                    animate={{ y: [0, -2, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/50 z-10 relative"
                >
                    <Truck className="w-5 h-5 text-white" />
                </motion.div>
            </div>
        </div>

        {/* Destination Pin */}
        <div className="absolute" style={{ left: 'calc(36.5% - 16px)', top: 'calc(47% - 36px)' }}>
            <motion.div 
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', damping: 12 }}
                className="flex flex-col items-center"
            >
                <div className="w-8 h-8 rounded-full bg-white border-4 border-orange-500 shadow-lg shadow-orange-500/40 beacon-pulse" />
                <div className="w-0.5 h-4 bg-orange-500" />
            </motion.div>
        </div>

        {/* Map watermark */}
        <Reveal direction="left" delay={1} className="absolute bottom-4 right-4 flex items-center space-x-1 bg-white/80 dark:bg-slate-900/80 backdrop-blur px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-800">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-slate-500 dark:text-slate-400 text-xs font-medium">Live Tracking Active</span>
        </Reveal>

        {/* N indicator */}
        <div className="absolute top-4 left-4 w-8 h-8 rounded-full bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
            <Navigation className="w-4 h-4 text-slate-500 dark:text-slate-400" />
        </div>

        {/* Zoom mockup controls */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col space-y-1">
            <button className="w-8 h-8 bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-500 dark:text-slate-300 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition text-lg font-bold fx-btn">+</button>
            <button className="w-8 h-8 bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-500 dark:text-slate-300 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition text-lg font-bold fx-btn">−</button>
        </div>
    </div>
);

const SIM_STATES = {
    PAYMENT_SUCCESS: 'payment_success',
    SEARCHING: 'searching',
    PREPARING: 'preparing',
    TRANSIT: 'transit',
    DELIVERED: 'delivered'
};

const smartMessages = [
    "Payment verified. Securing your order...",
    "Allocating the nearest fuel station hub...",
    "Expert assigned! Vikram Singh is reaching the hub...",
    "Fuel quality check in progress...",
    "Loading fuel and performing safety checks...",
    "Beginning journey to your location...",
    "Optimizing route based on live traffic...",
    "Almost there! Preparing for delivery... ⛽"
];

// Helper: Overlay Component
const SimulationOverlay = ({ type, order }) => {
    const displayId = order?._id ? order._id.slice(-8).toUpperCase() : 'FX-9283-XP';
    const displayPrice = order?.totalPrice ? `₹${order.totalPrice.toLocaleString()}.00` : '₹3,450.00';

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6"
        >
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" />
            <motion.div 
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 1.05, opacity: 0, y: -20 }}
                className="relative glass-card p-10 max-w-md w-full text-center space-y-6 border-white/10 shadow-2xl"
            >
                {type === SIM_STATES.PAYMENT_SUCCESS ? (
                    <>
                        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle className="w-10 h-10 text-green-500" />
                        </div>
                        <h2 className="text-3xl font-black text-white">Payment Successful</h2>
                        <div className="space-y-1">
                            <p className="text-slate-400 font-medium">Order ID: #{displayId}</p>
                            <p className="text-slate-500 text-sm">Amount: {displayPrice} Paid</p>
                        </div>
                        <div className="pt-4">
                            <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: '100%' }}
                                    transition={{ duration: 2.5 }}
                                    className="h-full bg-green-500"
                                />
                            </div>
                            <p className="text-xs text-slate-500 mt-2 font-bold uppercase tracking-widest">Initializing Tracking...</p>
                        </div>
                    </>
                ) : (
                    <>
                        <div className="relative w-24 h-24 mx-auto mb-6">
                            <div className="absolute inset-0 bg-orange-500/20 rounded-full animate-ping" />
                            <div className="absolute inset-2 bg-orange-500/10 rounded-full animate-pulse" />
                            <div className="relative w-full h-full bg-slate-800 rounded-full border border-slate-700 flex items-center justify-center">
                                <MapPin className="w-10 h-10 text-orange-500" />
                            </div>
                        </div>
                        <h2 className="text-3xl font-black text-white">Finding Truck</h2>
                        <p className="text-slate-400 font-medium leading-relaxed">Connecting with the nearest available fuel expert in your area...</p>
                        
                        <div className="flex justify-center space-x-2 pt-4">
                            {[0, 1, 2].map(i => (
                                <motion.div 
                                    key={i}
                                    animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.2, 1] }}
                                    transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                                    className="w-2 h-2 bg-orange-500 rounded-full"
                                />
                            ))}
                        </div>
                    </>
                )}
            </motion.div>
        </motion.div>
    );
};

export default function LiveTracking() {
    const navigate = useNavigate();
    
    // Core Simulation States
    const [simState, setSimState] = useState(SIM_STATES.PAYMENT_SUCCESS);
    const [activeMsgIndex, setActiveMsgIndex] = useState(0);
    const [truckPos, setTruckPos] = useState({ x: 75 });
    const [eta, setEta] = useState(15);
    const [prepProgress, setPrepProgress] = useState(0);
    
    // Real order data (from local storage for demo)
    const [latestOrder, setLatestOrder] = useState(null);
    const [loadingOrder, setLoadingOrder] = useState(true);

    // Initial sequence trigger
    useEffect(() => {
        if (simState === SIM_STATES.PAYMENT_SUCCESS) {
            setTimeout(() => setSimState(SIM_STATES.SEARCHING), 3000);
        } else if (simState === SIM_STATES.SEARCHING) {
            setTimeout(() => setSimState(SIM_STATES.PREPARING), 3500);
        }
    }, [simState]);

    // Data fetching
    useEffect(() => {
        const localUser = JSON.parse(localStorage.getItem('user'));
        if (localUser?._id) {
            fetch(`/api/orders?userId=${localUser._id}`)
                .then(res => res.json())
                .then(data => {
                    if (data && data.length > 0) {
                        setLatestOrder(data[0]);
                    }
                    setLoadingOrder(false);
                })
                .catch(() => setLoadingOrder(false));
        } else {
            setLoadingOrder(false);
        }
    }, []);

    // Prep Progress Simulation
    useEffect(() => {
        if (simState === SIM_STATES.PREPARING) {
            const interval = setInterval(() => {
                setPrepProgress(prev => {
                    if (prev >= 100) {
                        clearInterval(interval);
                        setTimeout(() => setSimState(SIM_STATES.TRANSIT), 1000);
                        return 100;
                    }
                    return prev + 1;
                });
            }, 60);
            return () => clearInterval(interval);
        }
    }, [simState]);

    // Smart Messages Cycling
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveMsgIndex(prev => (prev + 1) % smartMessages.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    // Simulated Truck Movement (Only in TRANSIT state)
    useEffect(() => {
        if (simState === SIM_STATES.TRANSIT) {
            const interval = setInterval(() => {
                setTruckPos(prev => {
                    const next = prev.x - 0.2; // Slower, smoother movement
                    if (next <= 36.5) {
                        setSimState(SIM_STATES.DELIVERED);
                        return { x: 36.5 };
                    }
                    return { x: next };
                });
                setEta(prev => (prev > 1 ? prev - (Math.random() > 0.8 ? 1 : 0) : 1));
            }, 800);
            return () => clearInterval(interval);
        }
    }, [simState]);

    // Demo Trigger
    const runDemo = () => {
        setSimState(SIM_STATES.PAYMENT_SUCCESS);
        setTruckPos({ x: 75 });
        setEta(15);
        setPrepProgress(0);
        setActiveMsgIndex(0);
    };

    // Timeline steps mapped to simulation state
    const getStatusSteps = () => {
        const isDone = (stateList) => stateList.includes(simState) || simState === SIM_STATES.DELIVERED;
        return [
            { label: 'Payment Done', done: true, time: '10:42 AM' },
            { label: 'Finding Driver', done: isDone([SIM_STATES.PREPARING, SIM_STATES.TRANSIT]), active: simState === SIM_STATES.SEARCHING },
            { label: 'Fuel Preparation', done: isDone([SIM_STATES.TRANSIT]), active: simState === SIM_STATES.PREPARING },
            { label: 'En Route to You', done: simState === SIM_STATES.DELIVERED, active: simState === SIM_STATES.TRANSIT },
            { label: 'Delivery Complete', done: simState === SIM_STATES.DELIVERED, active: simState === SIM_STATES.DELIVERED },
        ];
    };

    const statusStepsLive = getStatusSteps();

    return (
        <PageTransition>
            <AnimatePresence>
                {[SIM_STATES.PAYMENT_SUCCESS, SIM_STATES.SEARCHING].includes(simState) && (
                    <SimulationOverlay type={simState} order={latestOrder} />
                )}
            </AnimatePresence>

            {/* Full-screen layout */}
            <div className={`flex flex-col lg:flex-row h-[calc(100vh-130px)] min-h-[700px] overflow-hidden transition-all duration-1000 ${[SIM_STATES.PAYMENT_SUCCESS, SIM_STATES.SEARCHING].includes(simState) ? 'blur-xl scale-110' : 'blur-0 scale-100'}`}>

                {/* === LEFT SIDEBAR === */}
                <aside className="w-full lg:w-96 flex-shrink-0 bg-slate-900/50 backdrop-blur-2xl border-r border-slate-800 flex flex-col overflow-y-auto">

                    {/* Order Header */}
                    <Reveal direction="down" className="p-6 border-b border-slate-800">
                        <div className="flex items-center justify-between mb-3">
                            {loadingOrder ? (
                                <span className="text-xs font-bold uppercase tracking-widest text-slate-400 animate-pulse">Loading order...</span>
                            ) : latestOrder ? (
                                <span className="text-xs font-bold uppercase tracking-widest text-slate-300">Order #{latestOrder._id?.slice(-8).toUpperCase()}</span>
                            ) : (
                                <span className="text-xs font-bold uppercase tracking-widest text-orange-500/80">#FX-9283-XP</span>
                            )}
                            <div className="flex items-center space-x-2">
                                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                                <span className="text-orange-400 text-[10px] font-black uppercase tracking-tighter">Live Status</span>
                            </div>
                        </div>
                        <h1 className="text-2xl font-extrabold text-white">Live Tracking</h1>
                        
                        {/* Smart Message Display */}
                        <div className="mt-4 h-6 overflow-hidden relative">
                            <AnimatePresence mode="wait">
                                <motion.p 
                                    key={activeMsgIndex}
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    exit={{ y: -20, opacity: 0 }}
                                    className="text-slate-300 text-xs font-bold uppercase tracking-wider absolute inset-0"
                                >
                                    {smartMessages[activeMsgIndex]}
                                </motion.p>
                            </AnimatePresence>
                        </div>
                    </Reveal>


                    {/* ETA / Fuel Prep Card */}
                    <div className="p-6 border-b border-slate-800">
                        <Reveal direction="up" delay={0.2} scale={true}>
                            {simState === SIM_STATES.PREPARING ? (
                                <div className="bg-slate-800/40 border border-slate-700/50 rounded-3xl p-6 relative overflow-hidden transition-all duration-500">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center space-x-3">
                                            <div className="p-2 bg-orange-500/10 rounded-lg">
                                                <Droplets className="w-5 h-5 text-orange-500" />
                                            </div>
                                            <span className="text-white font-bold text-sm">Fuel Filling Stage</span>
                                        </div>
                                        <span className="text-orange-500 font-black text-lg">{prepProgress}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden mb-3">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            animate={{ width: `${prepProgress}%` }}
                                            className="h-full bg-gradient-to-r from-orange-600 to-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.4)]"
                                        />
                                    </div>
                                    <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Ensuring safety and quality standards</p>
                                </div>
                            ) : (
                                <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl p-6 relative overflow-hidden shadow-xl shadow-orange-500/20 fx-card">
                                    <Zap className="absolute -right-4 -bottom-4 w-24 h-24 text-white/10" />
                                    <p className="text-orange-100 text-sm font-medium mb-1 uppercase tracking-wide">Estimated Arrival</p>
                                    <div className="flex items-baseline space-x-2">
                                        <span className="text-6xl font-black text-white leading-none">{simState === SIM_STATES.DELIVERED ? '0' : eta}</span>
                                        <span className="text-2xl font-bold text-orange-200">min</span>
                                    </div>
                                    <div className="mt-4 bg-white/20 rounded-full h-2 relative">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: simState === SIM_STATES.DELIVERED ? '100%' : `${Math.max(10, ((15 - eta) / 15) * 100)}%` }}
                                            className="bg-white rounded-full h-2 shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                                        />
                                    </div>
                                    <p className="text-orange-200 text-xs mt-3 font-medium">
                                        {simState === SIM_STATES.DELIVERED ? 'Your fuel has arrived!' : `Truck is ${Math.round((75 - truckPos.x) * 3)}m away from your pin`}
                                    </p>
                                </div>
                            )}
                        </Reveal>
                    </div>

                    {/* Driver Card */}
                    <div className="p-6 border-b border-slate-800">
                        <Reveal direction="up" delay={0.3}>
                            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 ml-1">Your Driver</p>
                            <div className="flex items-center space-x-4 mb-4">
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-orange-500/20 flex-shrink-0 fx-card">
                                    {driverInfo.avatar}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-white font-bold text-lg">{driverInfo.name}</h3>
                                    <div className="flex items-center space-x-1">
                                        <span className="text-yellow-400">★</span>
                                        <span className="text-white font-semibold text-sm">{driverInfo.rating}</span>
                                        <span className="text-slate-500 text-xs">· {driverInfo.trips.toLocaleString()} trips</span>
                                    </div>
                                </div>
                                <a
                                    href={`tel:${driverInfo.phone}`}
                                    id="call-driver-btn"
                                    className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-orange-500/50 hover:bg-orange-500/10 transition-all flex-shrink-0 fx-btn"
                                >
                                    <Phone className="w-5 h-5" />
                                </a>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <div className="flex items-center space-x-3 text-xs bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                                    <Truck className="w-4 h-4 text-orange-500 flex-shrink-0" />
                                    <span className="text-slate-400 font-bold truncate">{driverInfo.vehicle}</span>
                                </div>
                                <div className="flex items-center space-x-3 text-xs bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                                    <Navigation className="w-4 h-4 text-orange-500 flex-shrink-0" />
                                    <span className="text-slate-400 font-bold truncate">Verified</span>
                                </div>
                            </div>
                        </Reveal>
                    </div>

                    {/* Status Timeline */}
                    <div className="p-6 flex-1">
                        <Reveal direction="right" delay={0.4}>
                            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-6 ml-1">Delivery Status</p>
                            <div className="relative space-y-0">
                                <AnimatePresence mode="popLayout">
                                    {statusStepsLive.map((status, i) => (
                                        <motion.div 
                                            key={i} 
                                            initial={{ x: -20, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            transition={{ delay: i * 0.1 }}
                                            className="flex items-start space-x-4 relative group"
                                        >
                                            {/* Connector line */}
                                            {i < statusStepsLive.length - 1 && (
                                                <div className={`absolute left-[15px] top-8 w-0.5 h-8 transition-all duration-700 ${status.done ? 'bg-orange-500' : 'bg-slate-800'}`} />
                                            )}
                                            <motion.div 
                                                animate={status.active ? { scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] } : {}}
                                                transition={{ repeat: Infinity, duration: 2 }}
                                                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0 z-10 transition-all duration-300 ${
                                                status.active
                                                    ? 'bg-orange-500 border-2 border-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.6)]'
                                                    : status.done
                                                        ? 'bg-orange-500/20 border border-orange-500/40'
                                                        : 'bg-slate-800 border border-slate-700'
                                            }`}>
                                                {status.done
                                                    ? <CheckCircle className={`w-4 h-4 ${status.active ? 'text-white' : 'text-orange-500'}`} />
                                                    : <div className={`w-2 h-2 rounded-full ${status.active ? 'bg-orange-500' : 'bg-slate-700'}`} />
                                                }
                                            </motion.div>
                                            <div className="pb-8 flex-1">
                                                <div className="flex items-center justify-between">
                                                    <p className={`font-bold text-sm tracking-tight transition-colors ${status.active ? 'text-orange-400' : status.done ? 'text-white' : 'text-slate-500'}`}>
                                                        {status.label}
                                                        {status.active && <span className="ml-2 inline-flex w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping" />}
                                                    </p>
                                                    <span className="text-[10px] text-slate-500 font-black uppercase">{status.time}</span>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </Reveal>
                    </div>

                    {/* Actions */}
                    <div className="p-6 border-t border-slate-800/60 flex flex-col space-y-3">
                        <button 
                            onClick={runDemo}
                            className="w-full px-4 py-4 rounded-2xl bg-orange-500/10 border border-orange-500/30 text-orange-500 font-black text-xs uppercase tracking-[0.2em] hover:bg-orange-500 hover:text-white transition-all fx-btn fx-glow-hover"
                        >
                            Run Demo Simulation
                        </button>
                        <button id="track-cancel-btn" className="w-full px-4 py-4 rounded-2xl bg-slate-800 border border-slate-700 text-slate-500 font-bold text-xs uppercase tracking-widest hover:text-white hover:border-red-500/50 hover:bg-red-500/5 transition-all fx-btn">
                            Cancel Order
                        </button>
                    </div>
                </aside>

                {/* === MAP AREA === */}
                <div className="flex-1 relative overflow-hidden">
                    {/* SVG map with animated truck */}
                    <div className="relative w-full h-full overflow-hidden bg-slate-100 dark:bg-slate-900 transition-colors duration-500">
                        {/* Grid overlay */}
                        <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
                            <defs>
                                <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                                    <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" className="text-slate-200 dark:text-slate-800" strokeWidth="0.5"/>
                                </pattern>
                            </defs>
                            <rect width="100%" height="100%" fill="url(#grid)" />
                        </svg>

                        {/* Roads and Paths */}
                        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 1000" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                            {/* Main road */}
                            <rect x="0" y="450" width="1000" height="32" fill="currentColor" className="text-slate-200 dark:text-slate-800" rx="4"/>
                            <line x1="0" y1="468" x2="1000" y2="468" stroke="#f59e0b" strokeWidth="1" strokeDasharray="20,15" opacity="0.4"/>
                            
                            {/* Vertical road */}
                            <rect x="350" y="0" width="28" height="1000" fill="currentColor" className="text-slate-200 dark:text-slate-800" rx="4"/>
                            
                            {/* Static Ghost Path (The target route) */}
                            <path
                                d="M 750 470 L 365 470"
                                fill="none" 
                                stroke="currentColor" 
                                strokeWidth="2" 
                                className="text-slate-200 dark:text-slate-800"
                                opacity="0.4"
                            />

                            {/* Animated Route Reveal */}
                            <motion.path
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: simState === SIM_STATES.TRANSIT ? 1 : simState === SIM_STATES.DELIVERED ? 1 : 0 }}
                                transition={{ duration: 30, ease: "linear" }}
                                d="M 750 470 L 365 470"
                                fill="none" 
                                stroke="#f97316" 
                                strokeWidth="4" 
                                strokeLinecap="round"
                                strokeDasharray="10 8"
                            />

                            {/* Destination Pulse */}
                            <circle cx="365" cy="470" r="40" fill="rgba(249,115,22,0.08)" />
                            <circle cx="365" cy="470" r="20" fill="rgba(249,115,22,0.12)" />
                        </svg>

                        {/* City labels */}
                        <RevealGroup stagger={0.2} direction="up" className="absolute inset-0 pointer-events-none">
                            <div className="absolute top-[18%] left-[25%] text-slate-600 dark:text-slate-300 font-black uppercase text-[10px] tracking-widest bg-white/20 dark:bg-black/10 backdrop-blur-sm px-2 py-1 rounded">Koregaon Park</div>
                            <div className="absolute top-[18%] left-[55%] text-slate-600 dark:text-slate-300 font-black uppercase text-[10px] tracking-widest bg-white/20 dark:bg-black/10 backdrop-blur-sm px-2 py-1 rounded">Kalyani Nagar</div>
                            <div className="absolute top-[70%] left-[22%] text-slate-600 dark:text-slate-300 font-black uppercase text-[10px] tracking-widest bg-white/20 dark:bg-black/10 backdrop-blur-sm px-2 py-1 rounded">Viman Nagar</div>
                            <div className="absolute top-[70%] left-[55%] text-slate-600 dark:text-slate-300 font-black uppercase text-[10px] tracking-widest bg-white/20 dark:bg-black/10 backdrop-blur-sm px-2 py-1 rounded">Hadapsar</div>
                        </RevealGroup>

                        {/* Animated Truck (Launch from Depot logic) */}
                        <AnimatePresence>
                            {(simState === SIM_STATES.TRANSIT || simState === SIM_STATES.DELIVERED) && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="absolute transition-all duration-1000 ease-linear"
                                    style={{ left: `${truckPos.x}%`, top: 'calc(47% - 20px)', transform: 'translateX(-50%)' }}
                                >
                                    <div className="relative group">
                                        <div className="absolute -inset-6 rounded-full bg-orange-500/20 animate-ping" />
                                        <div className="absolute -inset-4 rounded-full bg-orange-500/10 animate-pulse" />
                                        <motion.div 
                                            whileHover={{ scale: 1.2 }}
                                            className="w-12 h-12 rounded-2xl bg-orange-500 flex items-center justify-center shadow-[0_10px_30px_rgba(249,115,22,0.5)] z-10 relative border-2 border-orange-400"
                                        >
                                            <Truck className="w-6 h-6 text-white" />
                                        </motion.div>
                                        
                                        {/* Truck Label */}
                                        <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white dark:bg-slate-800 px-3 py-1.5 rounded-full shadow-xl border border-slate-200 dark:border-slate-700 whitespace-nowrap text-[10px] font-black text-orange-500 flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                                            {simState === SIM_STATES.DELIVERED ? 'ARRIVED' : 'DELIVERING'}
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* User Destination Pin */}
                        <div className="absolute" style={{ left: 'calc(36.5% - 16px)', top: 'calc(47% - 40px)' }}>
                            <motion.div 
                                initial={{ y: -100, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ type: 'spring', damping: 12 }}
                                className="flex flex-col items-center"
                            >
                                <div className="relative">
                                    <div className="absolute -inset-8 bg-orange-500/5 rounded-full animate-pulse blur-xl" />
                                    <div className="w-8 h-10 flex items-center justify-center">
                                        <MapPin className="w-8 h-8 text-orange-600 dark:text-orange-500 drop-shadow-[0_10px_20px_rgba(249,115,22,0.4)]" fill="currentColor" />
                                    </div>
                                </div>
                                <div className="bg-white dark:bg-slate-800 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 shadow-xl mt-2">
                                    <span className="text-[9px] font-black text-slate-500 tracking-widest uppercase">My Location</span>
                                </div>
                            </motion.div>
                        </div>

                        {/* Depot / Hub Pin */}
                        <div className="absolute" style={{ left: 'calc(75% - 16px)', top: 'calc(47% - 36px)' }}>
                            <div className="flex flex-col items-center opacity-40 group hover:opacity-100 transition-opacity">
                                <div className="p-2 bg-slate-200 dark:bg-slate-800 rounded-lg border border-slate-300 dark:border-slate-700">
                                    <Zap className="w-4 h-4 text-slate-500" />
                                </div>
                                <span className="text-[9px] font-bold text-slate-400 mt-2 uppercase tracking-tighter">Fuel Hub</span>
                            </div>
                        </div>

                        {/* Map HUD Components */}
                        <div className="absolute bottom-6 right-6 flex flex-col items-end space-y-3">
                            <Reveal direction="left" delay={1} className="flex items-center space-x-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl px-4 py-2 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl">
                                <div className="flex -space-x-2">
                                    {[1,2,3].map(i => <div key={i} className="w-6 h-6 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-500">{i}</div>)}
                                </div>
                                <span className="text-slate-500 dark:text-slate-300 text-[10px] font-black uppercase tracking-widest">3 Experts Nearby</span>
                            </Reveal>
                            
                            <div className="flex space-x-2">
                                <button className="w-10 h-10 bg-white/90 dark:bg-slate-900/90 backdrop-blur border border-slate-200 dark:border-slate-700 rounded-xl text-slate-500 dark:text-slate-300 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all shadow-lg fx-btn">+</button>
                                <button className="w-10 h-10 bg-white/90 dark:bg-slate-900/90 backdrop-blur border border-slate-200 dark:border-slate-700 rounded-xl text-slate-500 dark:text-slate-300 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all shadow-lg fx-btn">−</button>
                            </div>
                        </div>

                        <div className="absolute top-6 left-6 pointer-events-none">
                            <Reveal direction="down" className="glass-card px-4 py-2 flex items-center space-x-3 border-orange-500/20 shadow-xl">
                                <Navigation className="w-4 h-4 text-orange-500" />
                                <span className="text-slate-200 text-[10px] font-black uppercase tracking-widest">G-Map Engine v2.4</span>
                            </Reveal>
                        </div>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
}
