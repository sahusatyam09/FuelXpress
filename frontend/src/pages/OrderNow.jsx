import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
    MapPin,
    Droplets,
    Truck,
    Clock,
    CheckCircle2,
    Zap,
    Car,
    Plus,
    Calendar,
    ChevronRight,
    ArrowLeft,
    Timer,
    Navigation,
    ChevronLeft,
    ChevronDown,
    CalendarDays
} from 'lucide-react';
import { formatToIST } from '../utils/dateUtils';
import FuelPredictor from '../components/FuelPredictor';
import { useFuelPrices } from '../context/FuelPriceContext';

// Fix for default Leaflet icons in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// Custom Marker Icons (Truck, User)
const truckIcon = L.divIcon({
    html: `
        <div class="relative">
            <div class="w-12 h-12 bg-orange-500 rounded-2xl rotate-45 border-2 border-white/20 flex items-center justify-center shadow-[0_0_30px_rgba(249,115,22,0.4)] text-white">
                <div class="-rotate-45 text-xl">🚚</div>
            </div>
            <div class="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-black/40 rounded-full blur-[2px]"></div>
        </div>
    `,
    className: 'custom-div-icon',
    iconSize: [48, 48],
    iconAnchor: [24, 24]
});

const userIcon = L.divIcon({
    html: `
        <div class="relative">
            <div class="w-8 h-8 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.5)] text-white relative z-10">
                <div class="text-sm">📍</div>
            </div>
            <div class="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-40 scale-150"></div>
            <div class="absolute inset-x-0 -bottom-8 flex justify-center">
                <div class="bg-slate-900/80 backdrop-blur-sm px-2 py-0.5 rounded-full border border-white/10 shadow-xl">
                    <span class="text-[8px] font-black text-white uppercase whitespace-nowrap tracking-widest">Your Location</span>
                </div>
            </div>
        </div>
    `,
    className: 'custom-div-icon',
    iconSize: [32, 32],
    iconAnchor: [16, 16]
});

// Map View Update Component
function ChangeView({ center, zoom }) {
    const map = useMap();
    useEffect(() => {
        map.setView(center, zoom, { animate: true, duration: 1 });
    }, [center, zoom, map]);
    return null;
}

const OrderNow = () => {
    const { getPricePerUnit, prices } = useFuelPrices();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const isEmergency = searchParams.get('emergency') === 'true';

    // --- STATE ---
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(true);
    const [submittingOrder, setSubmittingOrder] = useState(false);

    // Auto-filled from Auth Context / Database
    const [address, setAddress] = useState("Locating you...");
    const [vehicle, setVehicle] = useState('My Sedan');
    const [userId, setUserId] = useState(null);
    const [userEmail, setUserEmail] = useState('');

    const [userPos, setUserPos] = useState([28.6139, 77.2090]); // Default to Delhi
    const [confirmed, setConfirmed] = useState(false);

    // Form selections
    const [fuelType, setFuelType] = useState('Petrol');
    const [quantity, setQuantity] = useState(10);
    const [amount, setAmount] = useState(quantity * getPricePerUnit(fuelType));
    const [timeSlot, setTimeSlot] = useState('Emergency (ASAP)');
    const [scheduledDate, setScheduledDate] = useState(null);
    const [scheduledTime, setScheduledTime] = useState('');

    // Custom Picker States
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [viewDate, setViewDate] = useState(new Date()); // Native date object for stability

    const datePickerRef = useRef(null);
    const timePickerRef = useRef(null);

    // Simulation state
    const [truckPos, setTruckPos] = useState([28.6339, 77.2290]);
    const [eta, setEta] = useState(12);

    // Dynamic Fuel Rate
    const currentRate = getPricePerUnit(fuelType);

    // --- EFFECTS ---
    useEffect(() => {
        // Automatically inject user's MongoDB profile details
        const savedUser = JSON.parse(localStorage.getItem('user'));
        if (savedUser) {
            setVehicle(savedUser.vehicle || 'Unknown Vehicle');
            setAddress(savedUser.location || "Locating Delivery Address...");
            setUserId(savedUser._id);
            setUserEmail(savedUser.email);
        }

        // Simple geolocation simulation
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const { latitude, longitude } = pos.coords;
                    setUserPos([latitude, longitude]);
                    setAddress("Central Plaza, Area 4, Smart City"); // Simulated reverse-geocode
                    setTruckPos([latitude + 0.015, longitude + 0.015]);
                    setLoading(false);
                },
                () => {
                    setAddress("Manual Location: Smart City Hub");
                    setLoading(false);
                }
            );
        }

        // --- Handle AI Params from Homepage ---
        const aiQty = searchParams.get('qty');
        const aiFuel = searchParams.get('fuel');
        const aiVehicle = searchParams.get('v');

        if (aiQty) {
            const val = Number(aiQty);
            setQuantity(val);
            setAmount((val * currentRate).toFixed(0));
        }
        if (aiFuel) setFuelType(aiFuel);
        if (aiVehicle) setVehicle(aiVehicle);

        // Click-away listener for custom pickers
        const handleClickOutside = (event) => {
            if (datePickerRef.current && !datePickerRef.current.contains(event.target) && (timePickerRef.current && !timePickerRef.current.contains(event.target))) {
                setShowDatePicker(false);
                setShowTimePicker(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Sync amount when quantity or fuelType (rate) changes
    useEffect(() => {
        setAmount((quantity * currentRate).toFixed(0));
    }, [quantity, fuelType, prices]);

    // Calendar Helpers
    const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
    const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    const formatDate = (date) => {
        if (!date) return "Select Delivery Date";
        return `${date.getDate()} ${months[date.getMonth()].slice(0, 3)} ${date.getFullYear()}`;
    };

    const timeSlots = ["08:00 AM", "10:00 AM", "12:00 PM", "02:00 PM", "04:00 PM", "06:00 PM", "08:00 PM", "10:00 PM"];

    // Truck movement simulation after confirmation
    useEffect(() => {
        if (confirmed && eta > 0) {
            const interval = setInterval(() => {
                setEta(prev => Math.max(0, prev - 1));
                setTruckPos(prev => [
                    prev[0] + (userPos[0] - prev[0]) * 0.1,
                    prev[1] + (userPos[1] - prev[1]) * 0.1
                ]);
            }, 3000);
            return () => clearInterval(interval);
        }
    }, [confirmed, eta, userPos]);

    // --- HANDLERS ---
    const detectLocation = () => {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser");
            return;
        }

        setAddress("Detecting precise location...");
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const { latitude, longitude } = pos.coords;
                setUserPos([latitude, longitude]);
                // Simulate reverse geocoding for UI polish
                setAddress("Current Location: Sector V, Tech Hub, Building 4");
            },
            (err) => {
                console.error(err);
                setAddress("Location access denied. Please type manually.");
            }
        );
    };

    const handleQuantityChange = (val) => {
        const qty = parseFloat(val) || 0;
        setQuantity(qty);
    };

    const handleAmountChange = (val) => {
        const amt = val === '' ? 0 : parseFloat(val);
        setAmount(val);
        if (amt >= 0) {
            setQuantity(parseFloat((amt / currentRate).toFixed(2)));
        }
    };

    const handlePlaceOrder = async () => {
        if (submittingOrder) return;
        setSubmittingOrder(true);

        const DELIVERY_CHARGE = timeSlot === 'Emergency (ASAP)' ? 149 : 49;
        const fuelCost = parseFloat(quantity) * currentRate;
        const total = (fuelCost + DELIVERY_CHARGE).toFixed(2);

        // Wait for the button animation to finish then navigate
        setTimeout(() => {
            // Open Live Tracking in a new tab after 2 seconds (as requested)
            setTimeout(() => {
                window.open('/live-tracking', '_blank');
            }, 2000);

            const scheduleParams = timeSlot === 'Scheduled' ? `&date=${scheduledDate?.toISOString()}&time=${scheduledTime}` : '';
            navigate(`/payment.html?fuel=${fuelType}&qty=${quantity}&total=${total}&delivery=${DELIVERY_CHARGE}&fuelCost=${fuelCost.toFixed(0)}&address=${encodeURIComponent(address)}&lat=${userPos[0]}&lng=${userPos[1]}${scheduleParams}`);
            
            // Reset state shortly after navigation to clear UI if user comes back
            setTimeout(() => setSubmittingOrder(false), 1000);
        }, 800);
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="min-h-screen pt-[140px] pb-12 px-6 flex flex-col justify-center">
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch min-h-[700px]">

                {/* --- LEFT COLUMN: THE FORM --- */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}
                    className="glass-card p-8 flex flex-col justify-between"
                >
                    <div className="mb-10">
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center space-x-4">
                                <button 
                                    onClick={() => navigate(-1)} 
                                    className="w-10 h-10 flex items-center justify-center bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-500 hover:text-orange-500 transition-all hover:scale-110 active:scale-90"
                                >
                                    <ChevronLeft className="w-6 h-6" />
                                </button>
                                <div>
                                    <div className="flex items-center space-x-2 text-orange-500 mb-1">
                                        <Truck className="w-4 h-4" />
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">Priority Dispatch</span>
                                    </div>
                                    <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Order<span className="text-orange-500">Xpress</span></h1>
                                </div>
                            </div>
                            
                            {/* Visual Step Indicator */}
                            <div className="hidden sm:flex items-center space-x-2">
                                {[1, 2, 3].map((s) => (
                                    <div key={s} className="flex items-center">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black border-2 transition-all
                                            ${confirmed ? 'bg-orange-500 border-orange-500 text-white' : (s === 1 ? 'bg-orange-500 border-orange-500 text-white scale-110 shadow-lg shadow-orange-500/20' : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400')}`}>
                                            {confirmed ? <CheckCircle2 size={14} /> : s}
                                        </div>
                                        {s < 3 && <div className={`w-6 h-0.5 ${confirmed ? 'bg-orange-500' : 'bg-slate-200 dark:bg-slate-800'}`} />}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Emergency Mode Banner */}
                        {isEmergency && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="mb-8 p-6 bg-red-500 rounded-[2rem] flex items-center space-x-4 shadow-[0_0_30px_rgba(239,68,68,0.2)]"
                            >
                                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-white shrink-0">
                                    <Zap className="w-6 h-6 animate-pulse" fill="white" />
                                </div>
                                <div>
                                    <p className="text-white font-black text-sm uppercase tracking-widest">Priority Emergency Surcharge</p>
                                    <p className="text-white/80 text-[10px] font-bold tracking-tight mt-0.5">A dynamic dispatch fee of <strong>₹149</strong> has been applied for immediate service.</p>
                                </div>
                            </motion.div>
                        )}

                        {/* Step 1: Address */}
                        <motion.div variants={itemVariants} className="space-y-4 mb-8">
                            <label className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                                <MapPin className="w-4 h-4 text-orange-500" /> <span>Delivery Hub</span>
                            </label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                                    <Navigation className="w-5 h-5 text-orange-500/50 group-hover:text-orange-500 transition-colors" />
                                </div>
                                <input
                                    className="w-full bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-[1.5rem] py-5 pl-14 pr-16 text-lg text-slate-900 dark:text-white font-black focus:border-orange-500 outline-none transition-all shadow-sm"
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                    placeholder="Confirm exact coordinates..."
                                />
                                <button
                                    onClick={detectLocation}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-slate-50 dark:bg-slate-900 hover:bg-orange-500 text-slate-400 hover:text-white rounded-xl transition-all active:scale-95 flex items-center justify-center border border-slate-100 dark:border-slate-800"
                                >
                                    <MapPin className="w-5 h-5" />
                                </button>
                            </div>
                        </motion.div>

                        {/* Step 2: Fuel Type */}
                        <motion.div variants={itemVariants} className="space-y-4 mb-8">
                            <label className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                                <Droplets className="w-4 h-4 text-orange-500" /> <span>Fuel Selection</span>
                            </label>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {[
                                    { id: 'Petrol', label: 'Petrol', icon: Zap, color: 'orange', price: prices.petrol },
                                    { id: 'Power Petrol', label: 'Power', icon: Zap, color: 'red', price: prices.petrol + 2 },
                                    { id: 'Diesel', label: 'Diesel', icon: Droplets, color: 'blue', price: prices.diesel },
                                    { id: 'CNG', label: 'CNG', icon: CheckCircle2, color: 'green', price: prices.cng },
                                    { id: 'LPG', label: 'LPG', icon: CheckCircle2, color: 'purple', price: prices.lpg }
                                ].map((fuel) => {
                                    const Icon = fuel.icon;
                                    const isActive = fuelType === fuel.id;
                                    return (
                                        <button
                                            key={fuel.id}
                                            onClick={() => setFuelType(fuel.id)}
                                            className={`relative p-4 rounded-3xl border-2 transition-all duration-300 group overflow-hidden
                                                ${isActive
                                                    ? `border-${fuel.color}-500 bg-${fuel.color}-500/10 shadow-lg`
                                                    : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/40 hover:border-orange-500/30'
                                                }`}
                                        >
                                            {isActive && (
                                                <div className={`absolute top-0 right-0 w-8 h-8 bg-${fuel.color}-500 flex items-center justify-center rounded-bl-2xl text-white`}>
                                                    <CheckCircle2 size={12} />
                                                </div>
                                            )}
                                            
                                            <div className="flex flex-col items-center space-y-2 relative z-10">
                                                <div className={`p-3 rounded-2xl ${isActive ? `bg-${fuel.color}-500 text-white` : 'bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:text-orange-500'} transition-colors`}>
                                                    <Icon size={20} />
                                                </div>
                                                <div className="text-center">
                                                    <span className={`text-xs font-black block leading-none ${isActive ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>{fuel.label}</span>
                                                    <span className={`text-[9px] font-bold ${isActive ? `text-${fuel.color}-500` : 'text-slate-400'}`}>₹{fuel.price || currentRate}/L</span>
                                                </div>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </motion.div>

                        {/* Step 3: Quantity & Amount (Sync) */}
                        <motion.div variants={itemVariants} className="space-y-6 mb-8 bg-slate-50 dark:bg-slate-900/40 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800">
                            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                                <div className="space-y-4 flex-1">
                                    <label className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                                        <Droplets className="w-4 h-4 text-orange-500" /> <span>Precision Volume (L)</span>
                                    </label>
                                    <div className="relative group">
                                        <input
                                            type="number"
                                            value={quantity}
                                            onChange={(e) => handleQuantityChange(e.target.value)}
                                            className="w-full bg-white dark:bg-slate-950 border-2 border-slate-100 dark:border-slate-800 rounded-2xl py-5 px-6 text-3xl font-black text-slate-900 dark:text-white focus:border-orange-500 outline-none transition-all shadow-sm group-hover:shadow-md"
                                        />
                                        <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col items-end">
                                            <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest">Litres</span>
                                            <span className="text-[8px] font-bold text-slate-400">Min 10L</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="hidden sm:flex flex-col items-center justify-center pb-6">
                                    <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center border border-orange-500/20">
                                        <Navigation className="w-5 h-5 text-orange-500 rotate-90" />
                                    </div>
                                </div>

                                <div className="space-y-4 flex-1">
                                    <label className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-[0.2em] text-orange-500">
                                        <Zap className="w-4 h-4" /> <span>Auto-Sync Budget (₹)</span>
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute left-6 top-1/2 -translate-y-1/2">
                                            <span className="text-2xl font-black text-orange-500">₹</span>
                                        </div>
                                        <input
                                            type="number"
                                            value={amount}
                                            onChange={(e) => handleAmountChange(e.target.value)}
                                            className="w-full bg-white dark:bg-slate-950 border-2 border-orange-500/20 rounded-2xl py-5 pl-12 pr-6 text-3xl font-black text-slate-900 dark:text-white focus:border-orange-500 outline-none transition-all shadow-sm group-hover:shadow-md"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="relative pt-4">
                                <div className="absolute -top-1 left-0 right-0 flex justify-between px-1">
                                    <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">Emergency (10L)</span>
                                    <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">Max (500L)</span>
                                </div>
                                <input
                                    type="range" min="10" max="500" step="5" value={quantity}
                                    onChange={(e) => handleQuantityChange(e.target.value)}
                                    className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full appearance-none cursor-pointer accent-orange-500"
                                />
                                <div className="flex justify-between mt-6">
                                    {[20, 50, 100, 250].map(v => (
                                        <button
                                            key={v}
                                            onClick={() => handleQuantityChange(v)}
                                            className={`px-5 py-2.5 rounded-xl text-[10px] font-black tracking-widest uppercase transition-all
                                                ${quantity === v ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' : 'bg-white dark:bg-slate-800 text-slate-500 hover:text-orange-500 border border-slate-100 dark:border-slate-700'}`}
                                        >
                                            {v}L
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* Step 4: Vehicle & Time (Horizontal Group) */}
                        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Asset Profile</label>
                                <button className="w-full p-4 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl flex items-center justify-between group hover:border-orange-500/30 transition-all shadow-sm">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 rounded-xl bg-orange-500/5 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                                            <Car size={18} />
                                        </div>
                                        <div className="text-left">
                                            <span className="text-[10px] font-black text-slate-400 uppercase block leading-none mb-1">Vehicle</span>
                                            <span className="text-sm font-black text-slate-900 dark:text-white tracking-tight">{vehicle}</span>
                                        </div>
                                    </div>
                                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-orange-500 transition-colors" />
                                </button>
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Delivery Priority</label>
                                <div className="flex bg-slate-100/50 dark:bg-slate-950/50 border border-slate-100 dark:border-slate-800 p-1.5 rounded-2xl h-[64px] shadow-inner">
                                    {[
                                        { id: 'Emergency (ASAP)', label: 'Emergency', icon: Zap },
                                        { id: 'Scheduled', label: 'Schedule', icon: CalendarDays }
                                    ].map((t) => {
                                        const Icon = t.icon;
                                        const isActive = timeSlot === t.id;
                                        return (
                                            <button
                                                key={t.id}
                                                onClick={() => setTimeSlot(t.id)}
                                                className={`flex-1 rounded-xl flex items-center justify-center space-x-2 transition-all duration-300
                                                    ${isActive 
                                                        ? (t.label === 'Emergency' ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' : 'bg-orange-500 text-white shadow-lg shadow-orange-500/20') 
                                                        : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                                                    }`}
                                            >
                                                <Icon size={14} className={isActive ? 'animate-pulse' : ''} />
                                                <span className="text-[10px] font-black uppercase tracking-widest">{t.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </motion.div>

                        {/* Step 5: Conditional Schedule Inputs (PREMIUM UI) */}
                        <AnimatePresence>
                            {timeSlot === 'Scheduled' && (
                                <motion.div
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10"
                                >
                                    {/* --- MODERN DATE PICKER --- */}
                                    <div className="relative" ref={datePickerRef}>
                                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-3 block flex items-center gap-2">
                                            <CalendarDays className="w-3.5 h-3.5 text-orange-500" /> Delivery Date
                                        </label>
                                        <button
                                            onClick={() => setShowDatePicker(!showDatePicker)}
                                            className={`w-full group px-5 py-4 rounded-2xl border-2 flex items-center justify-between transition-all duration-300 shadow-lg ${showDatePicker ? 'bg-orange-500 border-orange-500 scale-[1.02]' : 'bg-white dark:bg-slate-900 border-transparent hover:border-orange-500/30'}`}
                                        >
                                            <span className={`text-sm font-black ${scheduledDate ? (showDatePicker ? 'text-white' : 'text-slate-950 dark:text-white') : (showDatePicker ? 'text-white/60' : 'text-slate-400')}`}>
                                                {formatDate(scheduledDate)}
                                            </span>
                                            <ChevronDown className={`w-4 h-4 transition-transform duration-500 ${showDatePicker ? 'rotate-180 text-white' : 'text-orange-500'}`} />
                                        </button>

                                        <AnimatePresence>
                                            {showDatePicker && (
                                                <div className="fixed inset-0 z-[1000] flex items-start justify-center p-6 pt-24">
                                                    {/* Standard Backdrop */}
                                                    <motion.div
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 1 }}
                                                        exit={{ opacity: 0 }}
                                                        onClick={() => setShowDatePicker(false)}
                                                        className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
                                                    />
                                                    
                                                    <motion.div
                                                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                                        className="relative z-[1001] w-full max-w-[340px] bg-white dark:bg-slate-950 rounded-3xl p-6 shadow-3xl border border-slate-100 dark:border-slate-800 overflow-hidden"
                                                    >
                                                    {/* Calendar Header */}
                                                    <div className="flex items-center justify-between mb-6">
                                                        <div className="flex flex-col">
                                                            <span className="text-orange-500 text-[10px] font-black uppercase tracking-widest leading-none mb-1">Pick a Date</span>
                                                            <h3 className="text-slate-900 font-black text-lg">{months[viewDate.getMonth()]} {viewDate.getFullYear()}</h3>
                                                        </div>
                                                        <div className="flex gap-2">
                                                            <button
                                                                onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))}
                                                                className="w-8 h-8 rounded-full bg-slate-50 hover:bg-orange-50 text-slate-400 hover:text-orange-600 flex items-center justify-center transition-colors"
                                                            >
                                                                <ChevronLeft className="w-4 h-4" />
                                                            </button>
                                                            <button
                                                                onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))}
                                                                className="w-8 h-8 rounded-full bg-slate-50 hover:bg-orange-50 text-slate-400 hover:text-orange-600 flex items-center justify-center transition-colors"
                                                            >
                                                                <ChevronRight className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    </div>

                                                    {/* Week Days */}
                                                    <div className="grid grid-cols-7 gap-1 mb-2">
                                                        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
                                                            <span key={d} className="text-center text-[10px] font-black text-slate-300 py-2">{d}</span>
                                                        ))}
                                                    </div>

                                                    {/* Days Grid */}
                                                    <div className="grid grid-cols-7 gap-1">
                                                        {[...Array(getFirstDayOfMonth(viewDate.getFullYear(), viewDate.getMonth()))].map((_, i) => (
                                                            <div key={`empty-${i}`} />
                                                        ))}
                                                        {(() => {
                                                            const today = new Date();
                                                            today.setHours(0,0,0,0);
                                                            const indiaTodayStr = formatToIST(new Date(), { dateStyle: 'medium' });

                                                            return [...Array(getDaysInMonth(viewDate.getFullYear(), viewDate.getMonth()))].map((_, i) => {
                                                                const day = i + 1;
                                                                const d = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
                                                                const isPast = d < today;
                                                                const currentDayStr = formatToIST(d, { dateStyle: 'medium' });
                                                                const isToday = indiaTodayStr === currentDayStr;
                                                                const isSelected = scheduledDate && 
                                                                    scheduledDate.getDate() === d.getDate() && 
                                                                    scheduledDate.getMonth() === d.getMonth() && 
                                                                    scheduledDate.getFullYear() === d.getFullYear();

                                                                return (
                                                                    <button
                                                                        key={day}
                                                                        disabled={isPast}
                                                                        onClick={() => {
                                                                            setScheduledDate(d);
                                                                            setShowDatePicker(false);
                                                                        }}
                                                                        className={`w-9 h-9 text-xs font-black rounded-xl flex items-center justify-center transition-all duration-300 relative group
                                                                            ${isSelected ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/40' : (isToday ? 'bg-orange-50 dark:bg-orange-500/10 text-orange-600' : (isPast ? 'text-slate-200 dark:text-slate-800 cursor-not-allowed' : 'text-slate-950 dark:text-white hover:bg-orange-50 dark:hover:bg-slate-900'))}`}
                                                                    >
                                                                        {day}
                                                                        {isToday && !isSelected && <div className="absolute bottom-1 w-1 h-1 bg-orange-500 rounded-full" />}
                                                                    </button>
                                                                );
                                                            });
                                                        })()}
                                                    </div>
                                                </motion.div>
                                                </div>
                                            )}
                                        </AnimatePresence>
                                    </div>

                                    {/* --- MODERN TIME PICKER --- */}
                                    <div className="relative" ref={timePickerRef}>
                                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-3 block flex items-center gap-2">
                                            <Clock className="w-3.5 h-3.5 text-orange-500" /> Delivery Time
                                        </label>
                                        <button
                                            onClick={() => setShowTimePicker(!showTimePicker)}
                                            className={`w-full group px-5 py-4 rounded-2xl border-2 flex items-center justify-between transition-all duration-300 shadow-lg ${showTimePicker ? 'bg-orange-500 border-orange-500 scale-[1.02]' : 'bg-white dark:bg-slate-900 border-transparent hover:border-orange-500/30'}`}
                                        >
                                            <span className={`text-sm font-black ${scheduledTime ? (showTimePicker ? 'text-white' : 'text-slate-950 dark:text-white') : (showTimePicker ? 'text-white/60' : 'text-slate-400')}`}>
                                                {scheduledTime || "Select Time Slot"}
                                            </span>
                                            <ChevronDown className={`w-4 h-4 transition-transform duration-500 ${showTimePicker ? 'rotate-180 text-white' : 'text-orange-500'}`} />
                                        </button>

                                        <AnimatePresence>
                                            {showTimePicker && (
                                                <div className="fixed inset-0 z-[1000] flex items-start justify-center p-6 pt-24">
                                                    {/* Standard Backdrop */}
                                                    <motion.div
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 1 }}
                                                        exit={{ opacity: 0 }}
                                                        onClick={() => setShowTimePicker(false)}
                                                        className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
                                                    />

                                                    <motion.div
                                                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                                        className="relative z-[1001] w-full max-w-[340px] bg-white dark:bg-slate-950 rounded-3xl p-3 shadow-3xl border border-slate-100 dark:border-slate-800 max-h-[400px] overflow-y-auto custom-scrollbar"
                                                    >
                                                        <div className="grid grid-cols-1 gap-1">
                                                            {timeSlots.map(slot => (
                                                                <button
                                                                    key={slot}
                                                                    onClick={() => {
                                                                        setScheduledTime(slot);
                                                                        setShowTimePicker(false);
                                                                    }}
                                                                    className={`w-full p-4 text-left rounded-xl transition-all duration-300 flex items-center justify-between group
                                                                        ${scheduledTime === slot ? 'bg-orange-500 text-white shadow-md' : 'text-slate-950 dark:text-white hover:bg-orange-50 dark:hover:bg-slate-900/60 hover:text-orange-600'}`}
                                                                >
                                                                    <span className="font-black text-sm tracking-tight">{slot}</span>
                                                                    {scheduledTime === slot ? (
                                                                        <CheckCircle2 className="w-4 h-4" />
                                                                    ) : (
                                                                        <Clock className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                                    )}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </motion.div>
                                                </div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* AI Range Predictor Assistant */}
                        <motion.div variants={itemVariants} className="mt-8">
                            <FuelPredictor
                                inline={true}
                                initialQty={quantity}
                                initialFuel={fuelType}
                                onApplyRecommendation={(newQty) => {
                                    setQuantity(newQty);
                                }}
                            />
                        </motion.div>

                        {/* Live Price Breakdown */}
                        <motion.div variants={itemVariants} className="mt-6">
                            <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
                                <div className="p-6 border-b border-slate-800 bg-gradient-to-r from-orange-500/5 to-transparent flex justify-between items-center">
                                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Transaction Summary</h3>
                                    <div className="flex items-center space-x-1 text-orange-500">
                                        <Zap size={10} className="animate-pulse" />
                                        <span className="text-[8px] font-black uppercase tracking-widest">Real-time Rates</span>
                                    </div>
                                </div>
                                <div className="p-6 space-y-4">
                                    <div className="flex justify-between items-center">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold text-slate-300">{fuelType} Full-up</span>
                                            <span className="text-[10px] text-slate-500 font-medium">{quantity} Litres × ₹{currentRate}</span>
                                        </div>
                                        <span className="text-sm font-black text-white">₹{(quantity * currentRate).toFixed(0)}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold text-slate-300">Logistics & Delivery</span>
                                            <span className="text-[10px] text-slate-500 font-medium">{timeSlot === 'Emergency (ASAP)' ? 'Priority Dispatch' : 'Standard Delivery'}</span>
                                        </div>
                                        <span className={`text-sm font-black ${timeSlot === 'Emergency (ASAP)' ? 'text-red-400' : 'text-white'}`}>
                                            ₹{timeSlot === 'Emergency (ASAP)' ? '149' : '49'}
                                        </span>
                                    </div>
                                    
                                    <div className="pt-4 border-t border-dashed border-slate-700">
                                        <div className="flex justify-between items-end">
                                            <div>
                                                <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest block mb-1">Total Payable</span>
                                                <span className="text-[8px] text-slate-500 font-bold uppercase tracking-tighter">Includes GST & Dynamic Surcharge</span>
                                            </div>
                                            <div className="text-right">
                                                <span className={`text-3xl font-black ${timeSlot === 'Emergency (ASAP)' ? 'text-red-400' : 'text-orange-500'} tracking-tighter`}>
                                                    ₹{(quantity * currentRate + (timeSlot === 'Emergency (ASAP)' ? 149 : 49)).toFixed(0)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>{/* end content wrapper */}

                    <motion.div variants={itemVariants} className="mt-12">
                        {!confirmed ? (
                            <button
                                onClick={() => setConfirmed(true)}
                                className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 py-6 rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] shadow-2xl hover:bg-orange-500 dark:hover:bg-orange-500 hover:text-white transition-all flex items-center justify-center space-x-3 active:scale-[0.98]"
                            >
                                <span>Lock Selections</span>
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        ) : (
                            <button
                                onClick={handlePlaceOrder}
                                disabled={submittingOrder}
                                className="w-full bg-orange-500 py-6 rounded-[2rem] text-white font-black text-xl uppercase tracking-widest shadow-[0_20px_40px_rgba(249,115,22,0.3)] hover:shadow-[0_25px_50px_rgba(249,115,22,0.4)] transition-all flex items-center justify-center space-x-4 active:scale-[0.98] disabled:opacity-50"
                            >
                                <span>{submittingOrder ? 'Processing...' : 'Deploy Tanker Now'}</span>
                                {!submittingOrder && <Zap className="w-6 h-6 fill-current animate-pulse" />}
                            </button>
                        )}
                        <div className="flex items-center justify-center space-x-2 mt-6">
                            <CheckCircle2 size={12} className="text-green-500" />
                            <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-black">Encrypted Checkout Active</p>
                        </div>
                    </motion.div>
                </motion.div>

                {/* --- RIGHT COLUMN: THE MAP --- */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="relative overflow-hidden rounded-[2.5rem] bg-slate-950 border border-slate-800 shadow-3xl flex flex-col group"
                >
                    <div className="absolute top-6 left-6 right-6 z-[1000] flex justify-between items-center pointer-events-none">
                        <div className="glass-card-light px-4 py-2 flex items-center space-x-3">
                            <div className="flex space-x-1">
                                <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                                <div className="w-2 h-2 rounded-full bg-orange-500 animate-bounce" />
                            </div>
                            <span className="text-[10px] font-black tracking-widest text-slate-700 dark:text-orange-500 uppercase">Live Fleet Tracking</span>
                        </div>

                        <AnimatePresence>
                            {confirmed && (
                                <motion.div
                                    initial={{ y: -50, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    className="glass-card-light px-4 py-2 flex items-center space-x-3 border-orange-500/30"
                                >
                                    <Clock className="w-4 h-4 text-orange-500" />
                                    <div className="text-[10px] uppercase font-bold tracking-wider">
                                        <span className="text-slate-500">ETA:</span> <span className="text-orange-500">{eta} minutes</span>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Leaflet Map */}
                    <div className="flex-grow w-full h-full relative">
                        {loading ? (
                            <div className="absolute inset-0 flex items-center justify-center bg-slate-950 z-50">
                                <Zap className="w-12 h-12 text-orange-500 animate-spin" />
                            </div>
                        ) : (
                            <MapContainer
                                center={userPos}
                                zoom={15}
                                style={{ height: "100%", width: "100%", filter: "none" }}
                                zoomControl={false}
                                className="z-10"
                            >
                                <TileLayer
                                    url="https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png"
                                    attribution='&copy; <a href="https://stadiamaps.com/">Stadia Maps</a>'
                                />

                                <ChangeView center={confirmed ? [(userPos[0] + truckPos[0]) / 2, (userPos[1] + truckPos[1]) / 2] : userPos} zoom={confirmed ? 14 : 15} />

                                <Marker position={userPos} icon={userIcon}>
                                    <Popup className="custom-popup">You are here</Popup>
                                </Marker>

                                {confirmed && (
                                    <Marker position={truckPos} icon={truckIcon}>
                                        <Popup>FuelXpress Tanker</Popup>
                                    </Marker>
                                )}

                                {!confirmed && (
                                    <>
                                        <Marker position={[userPos[0] + 0.005, userPos[1] + 0.005]} icon={truckIcon} />
                                        <Marker position={[userPos[0] - 0.003, userPos[1] + 0.008]} icon={truckIcon} />
                                        <Marker position={[userPos[0] + 0.01, userPos[1] - 0.005]} icon={truckIcon} />
                                    </>
                                )}

                                <Circle
                                    center={userPos}
                                    radius={2000}
                                    pathOptions={{ color: '#f97316', fillColor: '#f97316', fillOpacity: 0.05, weight: 1, dashArray: '5, 10' }}
                                />
                            </MapContainer>
                        )}
                    </div>

                    {/* Bottom Status Panel */}
                    <div className="absolute bottom-6 left-6 right-6 z-[1000] pointer-events-none">
                        <div className="glass-card-light p-5 space-y-4 shadow-3xl">
                            <div className="flex justify-between items-center">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                                        <Truck className="w-5 h-5 text-orange-500" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Active Tanker</p>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">Xpress-781 (Sector-V)</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] text-slate-500 font-bold uppercase">Distance</p>
                                    <p className="text-sm font-black text-orange-500">2.4 km</p>
                                </div>
                            </div>

                            {confirmed && (
                                <div className="h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: '0%' }}
                                        animate={{ width: '65%' }}
                                        transition={{ duration: 2, ease: "easeOut" }}
                                        className="h-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)]"
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Custom Styles Injection */}
            <style dangerouslySetInnerHTML={{
                __html: `
                .leaflet-container { 
                    background: #020617 !important;
                }
                .custom-popup .leaflet-popup-content-wrapper {
                    background: rgba(255, 255, 255, 0.95) !important;
                    color: #0f172a !important;
                    border-radius: 12px !important;
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0,0,0,0.1);
                    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                }
                .custom-popup .leaflet-popup-tip {
                    background: rgba(255, 255, 255, 0.95) !important;
                }
                .leaflet-bar { border: none !important; }
                input[type='range']::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    height: 24px;
                    width: 24px;
                    border-radius: 50%;
                    background: #f97316;
                    cursor: pointer;
                    box-shadow: 0 0 10px rgba(249, 115, 22, 0.5);
                    border: 3px solid white;
                }
            `}} />
        </div>
    );
};

export default OrderNow;
