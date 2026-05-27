import React, { useEffect, useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    LayoutDashboard, User, Package, MapPin, Bell, Settings, LogOut,
    Zap, ChevronRight, ArrowUpRight, TrendingUp, Clock, CreditCard,
    Plus, Truck, Check, AlertCircle, BarChart2, Droplets, ShieldCheck,
    Edit2, Save, X, Loader2, Moon, Sun, Monitor, Mail, Smartphone, Globe, Info
} from 'lucide-react';
import AnimatedBackground from '../components/AnimatedBackground';
import { motion, animate, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import Reveal, { RevealGroup } from '../components/Reveal';
import { formatToIST } from '../utils/dateUtils';

// ────────────────────────────────────────────────────────────────
//  PREMIUM MICRO-INTERACTIONS
// ────────────────────────────────────────────────────────────────
const Magnetic = ({ children, strength = 0.5 }) => {
    const ref = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouse = (e) => {
        const { clientX, clientY } = e;
        const { height, width, left, top } = ref.current.getBoundingClientRect();
        const middleX = clientX - (left + width / 2);
        const middleY = clientY - (top + height / 2);
        setPosition({ x: middleX * strength, y: middleY * strength });
    };

    const reset = () => setPosition({ x: 0, y: 0 });

    const { x, y } = position;
    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouse}
            onMouseLeave={reset}
            animate={{ x, y }}
            transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
        >
            {children}
        </motion.div>
    );
};

// ────────────────────────────────────────────────────────────────
//  DATA
// ────────────────────────────────────────────────────────────────
const sidebarLinks = [
    { icon: LayoutDashboard, label: 'Overview', to: '/dashboard', active: true },
    { icon: Package, label: 'My Orders', to: '/dashboard' },
    { icon: MapPin, label: 'Track Delivery', to: '/live-tracking' },
    { icon: Bell, label: 'Notifications', to: '/dashboard', badge: 3 },
    { icon: User, label: 'Profile', to: '/dashboard' },
    { icon: Settings, label: 'Settings', to: '/dashboard' },
];

const fuelUsage = [
    { type: 'Petrol Regular', percent: 65, color: 'bg-orange-500', litres: '145L' },
    { type: 'High-Speed Diesel', percent: 25, color: 'bg-blue-500', litres: '55L' },
    { type: 'Petrol Premium', percent: 10, color: 'bg-purple-500', litres: '22L' },
];

const paymentMethods = [
    { type: 'Visa', last4: '4242', expiry: '12/26', color: 'from-blue-600 to-blue-800', default: true },
    { type: 'Mastercard', last4: '1234', expiry: '09/25', color: 'from-slate-700 to-slate-900', default: false },
];

const monthlyData = [30, 55, 45, 70, 50, 80, 60, 90, 75, 45, 85, 65];

// ────────────────────────────────────────────────────────────────
//  COMPONENTS
// ────────────────────────────────────────────────────────────────
const CountUp = ({ to, duration = 2, suffix = '' }) => {
    const count = useMotionValue(0);
    const rounded = useTransform(count, Math.round);
    const [display, setDisplay] = useState(0);

    useEffect(() => {
        const animation = animate(count, to, { duration, ease: "easeOut" });
        return animation.stop;
    }, [to, count, duration]);

    useEffect(() => {
        return rounded.on("change", (v) => setDisplay(v));
    }, [rounded]);

    return <span>{display}{suffix}</span>;
};

const PlaceholderView = ({ title, desc, icon: Icon }) => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-12 text-center flex flex-col items-center justify-center">
        <div className="w-20 h-20 bg-slate-800/50 rounded-3xl flex items-center justify-center mb-6 text-slate-500">
            <Icon size={40} />
        </div>
        <h2 className="text-2xl font-black text-slate-950 dark:text-white mb-2">{title}</h2>
        <p className="text-slate-950 dark:text-slate-300 font-bold">{desc}</p>
    </motion.div>
);

const EmptyState = () => (
    <div className="glass-card p-12 text-center flex flex-col items-center border border-dashed border-slate-700/50 my-8">
        <div className="w-24 h-24 bg-orange-500/10 rounded-full flex items-center justify-center mb-6">
            <Package size={40} className="text-orange-500" />
        </div>
        <h2 className="text-xl font-bold text-slate-950 dark:text-white mb-2">No Orders Yet</h2>
        <p className="text-slate-950 dark:text-slate-300 mb-6 font-bold">Your order history is empty. Time to fuel up!</p>
        <Link to="/order.html" className="btn-orange px-6 py-3 rounded-xl font-bold text-sm">Place First Order</Link>
    </div>
);

const MembershipCard = ({ user }) => (
    <div className="bg-slate-950 border border-slate-800 rounded-[2.5rem] p-8 relative overflow-hidden group shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50" />
        <div className="absolute -right-24 -top-24 w-64 h-64 bg-orange-500/5 rounded-full blur-[80px]" />
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
            <div className="flex items-center space-x-6 w-full lg:w-auto">
                <div className="relative">
                    <div className="w-20 h-20 rounded-[2rem] bg-orange-500 flex items-center justify-center text-white shadow-[0_0_30px_rgba(249,115,22,0.3)]">
                        <User size={40} strokeWidth={2.5} />
                    </div>
                    <div className="absolute -inset-2 border border-orange-500/20 rounded-[2.2rem] animate-pulse" />
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-orange-500/50" />
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-orange-500/50" />
                </div>
                
                <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-500">Logistics Executive</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    </div>
                    <h3 className="text-4xl font-black text-white tracking-tight">{user.name?.split(' ')[0] || 'DRIVER'}<span className="text-slate-500">.ID</span></h3>
                    <div className="flex items-center space-x-3">
                        <span className="font-mono text-[9px] text-slate-950 dark:text-slate-400 tracking-widest font-black">{user._id?.slice(-12).toUpperCase()}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-700" />
                        <span className="font-black text-[10px] text-white uppercase tracking-widest">Level: Elite Platinum</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full lg:w-auto">
                <div className="bg-white/[0.03] border border-white/5 p-4 rounded-2xl min-w-[140px]">
                    <p className="text-[9px] font-black uppercase tracking-widest text-slate-950 dark:text-slate-400 mb-2">Registered Vessel</p>
                    <p className="text-xs font-black text-white truncate uppercase tracking-tight">{user.vehicle || 'UNSPECIFIED'}</p>
                    <div className="w-full bg-slate-800/50 h-[2px] mt-3 rounded-full overflow-hidden">
                        <div className="bg-orange-500/40 w-full h-full" />
                    </div>
                </div>
                <div className="bg-white/[0.03] border border-white/5 p-4 rounded-2xl min-w-[140px]">
                    <p className="text-[9px] font-black uppercase tracking-widest text-slate-950 dark:text-slate-400 mb-2">Sector Locale</p>
                    <p className="text-xs font-black text-white truncate uppercase tracking-tight">{user.location || 'GLOBAL'}</p>
                    <div className="flex space-x-1 mt-3">
                        {[1,2,3,4,5].map(i => <div key={i} className={`w-1.5 h-1.5 rounded-full ${i <= 3 ? 'bg-orange-500/60' : 'bg-slate-800'}`} />)}
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const OrderDetailView = ({ order, onBack }) => {
    const milestones = [
        { label: 'Order Placed', time: order.createdAt, done: true, icon: Check },
        { label: 'Awaiting Confirmation', time: new Date(new Date(order.createdAt).getTime() + 60000).toISOString(), done: true, icon: Clock },
        { label: 'Fuel Dispatched', time: new Date(new Date(order.createdAt).getTime() + 300000).toISOString(), done: order.status !== 'Pending', icon: Truck },
        { label: 'Delivered', time: new Date(new Date(order.createdAt).getTime() + 900000).toISOString(), done: order.status === 'Delivered', icon: ShieldCheck },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
        >
            <div className="flex items-center justify-between">
                <button 
                    onClick={onBack}
                    className="flex items-center space-x-2 text-slate-500 hover:text-orange-500 transition-colors group"
                >
                    <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:border-orange-500/50">
                        <ChevronRight className="w-4 h-4 rotate-180" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest">Back to Archive</span>
                </button>
                <div className="text-right">
                    <p className="text-[9px] font-black uppercase tracking-widest text-slate-950 dark:text-slate-400">MISSION ID</p>
                    <p className="text-sm font-black text-white">#{order._id?.slice(-8).toUpperCase()}</p>
                </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                    <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2.5rem] relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full -mr-16 -mt-16 blur-2xl" />
                        <div className="flex items-center space-x-4 mb-8">
                            <div className="w-14 h-14 rounded-2xl bg-orange-500 flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
                                <Zap size={28} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black text-white tracking-tight">{order.fuelType} Delivery</h3>
                                <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-1">VOL: {order.quantity}L</p>
                            </div>
                        </div>

                        <div className="space-y-4 pt-6 border-t border-white/5">
                            <div className="flex justify-between items-center">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Unit Price</span>
                                <span className="text-sm font-black text-white font-mono">₹106.50/L</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Service Fee</span>
                                <span className="text-sm font-black text-white font-mono">₹49.00</span>
                            </div>
                            <div className="flex justify-between items-center pt-4 border-t border-white/5">
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white">TOTAL PAYOUT</span>
                                <span className="text-3xl font-black text-orange-500 tracking-tighter">₹{order.totalPrice}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2.5rem]">
                    <h3 className="text-[10px] font-black text-white uppercase tracking-[0.3em] mb-8">JOURNAL TIMELINE</h3>
                    <div className="space-y-6">
                        {milestones.map((step, idx) => (
                            <div key={idx} className="flex items-start space-x-4">
                                <div className="flex flex-col items-center">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all ${
                                        step.done 
                                            ? 'bg-orange-500 border-orange-400 text-white shadow-lg shadow-orange-500/20' 
                                            : 'bg-slate-900 border-slate-800 text-slate-700'
                                    }`}>
                                        <step.icon size={18} />
                                    </div>
                                    {idx < milestones.length - 1 && (
                                        <div className={`w-[1px] h-10 my-1 ${step.done ? 'bg-orange-500/30' : 'bg-slate-800'}`} />
                                    )}
                                </div>
                                <div className="pt-1">
                                    <h4 className={`text-[10px] font-black uppercase tracking-widest ${step.done ? 'text-white' : 'text-slate-700'}`}>
                                        {step.label}
                                    </h4>
                                    <p className={`text-[9px] font-black font-mono mt-0.5 uppercase ${step.done ? 'text-orange-500' : 'text-slate-800'}`}>
                                        {formatToIST(step.time, { dateStyle: 'medium', timeStyle: 'short' })}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default function Dashboard() {
    const navigate = useNavigate();
    const { isLoggedIn, logout } = useAuth();
    const [user, setUser] = useState({ name: 'User' });
    const [activeSection, setActiveSection] = useState('Overview');
    const [barsVisible, setBarsVisible] = useState(false);
    const [currentDay, setCurrentDay] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({ name: '', email: '', phone: '', vehicle: '', location: '' });
    const [updatingProfile, setUpdatingProfile] = useState(false);
    const [profileError, setProfileError] = useState('');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [settingsForm, setSettingsForm] = useState({ appearance: 'system', notifications: { email: true, sms: false, push: true }, marketing: { newsletter: false } });
    const [settingsSuccess, setSettingsSuccess] = useState(false);
    const [orders, setOrders] = useState([]);
    const [loadingData, setLoadingData] = useState(true);

    useEffect(() => {
        if (!isLoggedIn) navigate('/login');
        setCurrentDay(formatToIST(new Date(), { dateStyle: 'full' }));
        
        const localUser = JSON.parse(localStorage.getItem('user'));
        if (localUser) {
            setUser(localUser);
            setEditForm({ name: localUser.name || '', email: localUser.email || '', phone: localUser.phone || '', vehicle: localUser.vehicle || '', location: localUser.location || '' });
            if (localUser.settings) setSettingsForm(localUser.settings);
        }

        const url = localUser?._id ? `/api/orders?userId=${localUser._id}` : '/api/orders';
        fetch(url).then(res => res.json()).then(data => {
            setOrders(Array.isArray(data) ? data.reverse() : []);
            setLoadingData(false);
        }).catch(() => setLoadingData(false));

        setTimeout(() => setBarsVisible(true), 400);
    }, [isLoggedIn, navigate]);

    const totalOrders = orders.length;
    const totalFuel = orders.reduce((sum, o) => sum + (o.quantity || 0), 0);
    const totalSpent = orders.reduce((sum, o) => sum + (o.totalPrice || 0), 0);
    const loyaltyPoints = Math.floor(totalSpent / 10);

    const liveStatCards = [
        { label: 'Total Orders', value: totalOrders, suffix: '', sub: 'All time', icon: Package, color: 'text-orange-400' },
        { label: 'Fuel Consumed', value: totalFuel, suffix: 'L', sub: 'All time', icon: Droplets, color: 'text-blue-400' },
        { label: 'Loyalty Points', value: loyaltyPoints, suffix: '', sub: `Redeem for ₹${Math.floor(loyaltyPoints / 10)}`, icon: TrendingUp, color: 'text-green-400' },
    ];

    const handleProfileSave = async () => {
        setUpdatingProfile(true);
        setProfileError('');
        try {
            const response = await fetch('/api/profile', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: user._id, ...editForm })
            });
            const data = await response.json();
            if (data.success) {
                setUser(data.user);
                localStorage.setItem('user', JSON.stringify(data.user));
                setIsEditing(false);
            } else { setProfileError(data.message || 'Update failed'); }
        } catch { setProfileError('Network Error'); } finally { setUpdatingProfile(false); }
    };

    const handleSettingsSave = async (newSettings) => {
        setSettingsSuccess(false);
        try {
            const response = await fetch('/api/profile', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: user._id, settings: newSettings || settingsForm })
            });
            const data = await response.json();
            if (data.success) {
                setUser(data.user);
                localStorage.setItem('user', JSON.stringify(data.user));
                setSettingsSuccess(true);
                setTimeout(() => setSettingsSuccess(false), 3000);
            }
        } catch (err) { console.error(err); }
    };

    const toggleNotification = (key) => {
        const updated = { ...settingsForm, notifications: { ...settingsForm.notifications, [key]: !settingsForm.notifications[key] } };
        setSettingsForm(updated);
        handleSettingsSave(updated);
    };

    const updateAppearance = (val) => {
        const updated = { ...settingsForm, appearance: val };
        setSettingsForm(updated);
        handleSettingsSave(updated);
    };

    const updateMarketing = () => {
        const updated = { ...settingsForm, marketing: { newsletter: !settingsForm.marketing.newsletter } };
        setSettingsForm(updated);
        handleSettingsSave(updated);
    };

    return (
        <PageTransition>
            <div className="min-h-screen bg-transparent text-white font-sans flex overflow-hidden">
                <AnimatedBackground />

                <aside className="w-80 flex-shrink-0 border-r border-slate-800 bg-slate-950/40 backdrop-blur-[40px] flex flex-col p-8 fixed h-full z-20 shadow-[20px_0_40px_rgba(0,0,0,0.2)]">
                    <Reveal direction="down" delay={0.1}>
                        <Magnetic strength={0.2}>
                            <Link to="/" className="flex items-center space-x-4 mb-12 px-2 group">
                                <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center transform rotate-12 group-hover:rotate-0 transition-all shadow-xl shadow-orange-500/20">
                                    <Zap className="text-white w-7 h-7 -rotate-12 group-hover:rotate-0 transition-all" fill="currentColor" />
                                </div>
                                <span className="text-3xl font-black tracking-tighter text-white">FUEL<span className="text-orange-500">X</span></span>
                            </Link>
                        </Magnetic>
                    </Reveal>

                    <RevealGroup stagger={0.05} direction="right" className="flex-1 space-y-1">
                        {sidebarLinks.map((item, idx) => {
                            const isExternal = item.to !== '/dashboard';
                            const isActive = isExternal ? false : activeSection === item.label;
                            return (
                                <Magnetic key={idx} strength={isActive ? 0.1 : 0.3}>
                                    <button
                                        onClick={() => { if (!isExternal) { setActiveSection(item.label); setSelectedOrder(null); } else { navigate(item.to); } }}
                                        className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all group relative overflow-hidden active:scale-95 ${isActive ? 'bg-orange-500 text-white font-black shadow-[0_0_30px_rgba(249,115,22,0.4)]' : 'text-slate-950 dark:text-slate-300 hover:text-white dark:hover:text-white hover:bg-orange-500 hover:shadow-[0_0_20px_rgba(249,115,22,0.3)]'}`}
                                    >
                                        <div className="flex items-center space-x-4 relative z-10">
                                            <item.icon size={18} strokeWidth={isActive ? 3 : 2} />
                                            <span className="text-[10px] font-black uppercase tracking-[0.2em]">{item.label}</span>
                                        </div>
                                        {item.badge && <span className="w-5 h-5 rounded-full bg-orange-500 text-white text-[9px] font-black flex items-center justify-center relative z-10 border border-white/20">{item.badge}</span>}
                                    </button>
                                </Magnetic>
                            );
                        })}
                    </RevealGroup>

                        <div className="mt-auto pt-8 border-t border-white/5 flex flex-col space-y-3">
                        {user?.email === 'sahusatyam244005@gmail.com' && (
                            <Magnetic strength={0.4}>
                                <button onClick={() => window.open('/admin', '_blank')} className="w-full flex items-center space-x-3 px-4 py-3 text-[10px] font-black uppercase tracking-widest text-red-600 dark:text-red-400 bg-red-500/5 border border-red-500/20 rounded-2xl hover:bg-red-500 hover:text-white transition-all">
                                    <ShieldCheck size={16} /> <span>Admin Console</span>
                                </button>
                            </Magnetic>
                        )}
                        <Magnetic strength={0.4}>
                            <button onClick={() => { logout(); navigate('/'); }} className="w-full flex items-center space-x-3 px-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-950 dark:text-slate-500 hover:text-red-500 transition-all">
                                <LogOut size={16} /> <span>Disconnect</span>
                            </button>
                        </Magnetic>
                    </div>
                </aside>

                <main className="ml-80 flex-1 p-12 h-screen overflow-y-auto relative z-10 no-scrollbar">
                    <AnimatePresence mode="wait">
                        <motion.div key={selectedOrder ? 'detail' : activeSection} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
                            {selectedOrder ? <OrderDetailView order={selectedOrder} onBack={() => setSelectedOrder(null)} /> : (
                                <>
                                            <header className="flex justify-between items-end mb-16">
                                        <div className="space-y-2">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-8 h-[2px] bg-orange-500" />
                                                <p className="text-orange-500 text-[9px] font-black uppercase tracking-[0.5em]">{currentDay}</p>
                                            </div>
                                            <h1 className="text-6xl font-black tracking-tighter uppercase text-slate-950 dark:text-white">COMMANDER <span className="text-slate-700 dark:text-slate-400">{user?.name?.split(' ')[0]}</span></h1>
                                        </div>
                                        <Magnetic strength={0.5}>
                                            <button onClick={() => navigate('/order.html')} className="bg-orange-500 px-10 py-5 rounded-[2rem] font-black text-[10px] uppercase tracking-[0.3em] flex items-center space-x-4 shadow-[0_0_50px_rgba(249,115,22,0.3)] hover:scale-105 transition-all">
                                                <Plus size={20} strokeWidth={3} /> <span>Initiate Log</span>
                                            </button>
                                        </Magnetic>
                                    </header>

                                    {loadingData ? <div className="animate-pulse space-y-8"><div className="h-64 bg-slate-900 rounded-[2.5rem]" /><div className="grid grid-cols-3 gap-6"><div className="h-32 bg-slate-900 rounded-[2.5rem]" /><div className="h-32 bg-slate-900 rounded-[2.5rem]" /><div className="h-32 bg-slate-900 rounded-[2.5rem]" /></div></div> : (
                                        <>
                                            {activeSection === 'Overview' && (
                                                <div className="space-y-10">
                                                    <MembershipCard user={user} />
                                                    {orders.length === 0 ? <EmptyState /> : (
                                                        <>
                                                            <div className="grid md:grid-cols-3 gap-6">
                                                                {liveStatCards.map((stat, i) => (
                                                                    <div key={i} className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2.5rem] relative overflow-hidden group">
                                                                        <div className="flex justify-between items-start mb-6">
                                                                            <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center text-orange-500 border border-white/5"><stat.icon size={20} /></div>
                                                                            <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">REAL-TIME SYNC</span>
                                                                        </div>
                                                                        <p className="text-[9px] font-black text-slate-200 uppercase tracking-widest mb-1">{stat.label}</p>
                                                                        <div className="flex items-baseline space-x-2">
                                                                            <span className="text-4xl font-black tracking-tighter"><CountUp to={stat.value} suffix={stat.suffix} /></span>
                                                                            <span className="text-[9px] font-black text-orange-500 uppercase">{stat.sub}</span>
                                                                        </div>
                                                                    </div>
                                                                ))}
                                                            </div>

                                                            <div className="grid lg:grid-cols-5 gap-6">
                                                                <div className="lg:col-span-3 bg-slate-900/40 border border-slate-800 rounded-[2.5rem] p-10">
                                                                    <div className="flex justify-between items-center mb-10">
                                                                        <h3 className="text-[10px] font-black uppercase tracking-[0.3em]">MISSION LOGS</h3>
                                                                        <Magnetic strength={0.3}>
                                                                            <button onClick={() => setActiveSection('My Orders')} className="text-[9px] font-black text-orange-500 uppercase tracking-widest hover:translate-x-1 transition-all">VIEW ARCHIVE →</button>
                                                                        </Magnetic>
                                                                    </div>
                                                                    <div className="space-y-4">
                                                                        {orders.slice(0, 4).map((o, i) => (
                                                                            <div key={i} onClick={() => setSelectedOrder(o)} className="flex items-center justify-between p-6 bg-white/[0.02] border border-white/5 rounded-3xl hover:border-orange-500/40 transition-all cursor-pointer group">
                                                                                <div className="flex items-center space-x-6">
                                                                                    <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center text-slate-500 group-hover:text-orange-500 group-hover:bg-orange-500/10 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6"><Zap size={20} /></div>
                                                                                    <div>
                                                                                        <p className="text-xs font-black uppercase tracking-tight text-slate-950 dark:text-white">{o.fuelType}</p>
                                                                                        <p className="text-[9px] font-black text-slate-950 dark:text-slate-400 uppercase tracking-widest mt-1">{formatToIST(o.createdAt, { dateStyle: 'medium' })}</p>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="text-right group-hover:translate-x-1 transition-transform">
                                                                                    <p className="text-lg font-black tracking-tighter group-hover:text-orange-500 transition-colors">₹{o.totalPrice}</p>
                                                                                    <p className="text-[9px] font-black text-green-500 uppercase tracking-widest mt-0.5 group-hover:text-green-400">{o.status || 'COMPLETE'}</p>
                                                                                </div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </div>

                                                                <div className="lg:col-span-2 space-y-6">
                                                                    <div className="bg-slate-900/40 border border-slate-800 rounded-[2.5rem] p-8">
                                                                        <h3 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] mb-8 text-center">ANALYTICS ENGINE</h3>
                                                                        <div className="flex items-end justify-between h-32 px-4">
                                                                            {monthlyData.map((v, i) => (
                                                                                <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${(v/100)*100}%` }} className={`w-1.5 rounded-full ${i === 11 ? 'bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.5)]' : 'bg-slate-800'}`} />
                                                                            ))}
                                                                        </div>
                                                                        <div className="flex justify-between mt-6 px-1 text-[8px] font-black text-slate-950 dark:text-slate-500">
                                                                            {['J','F','M','A','M','J','J','A','S','O','N','D'].map((m, i) => <span key={i} className={i === 11 ? 'text-orange-500' : ''}>{m}</span>)}
                                                                        </div>
                                                                    </div>
                                                                    <div className="bg-slate-900/40 border border-slate-800 rounded-[2.5rem] p-8">
                                                                        <h3 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] mb-6">FUEL MATRIX</h3>
                                                                        <div className="space-y-6">
                                                                            {fuelUsage.map((f, i) => (
                                                                                <div key={i} className="space-y-2">
                                                                                    <div className="flex justify-between text-[9px] font-black uppercase tracking-widest">
                                                                                        <span className="text-slate-950 dark:text-slate-300">{f.type}</span>
                                                                                        <span className="text-orange-500">{f.percent}%</span>
                                                                                    </div>
                                                                                    <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                                                                                        <motion.div initial={{ width: 0 }} animate={{ width: `${f.percent}%` }} className={`h-full ${f.color}`} />
                                                                                    </div>
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </>
                                                    )}
                                                </div>
                                            )}

                                            {activeSection === 'My Orders' && (
                                                <div className="space-y-8">
                                                    <h2 className="text-3xl font-black tracking-tight uppercase">TRANSACTION ARCHIVE</h2>
                                                    <div className="bg-slate-900/40 border border-slate-800 rounded-[2.5rem] overflow-hidden">
                                                        <div className="grid grid-cols-4 p-8 border-b border-white/5 text-[9px] font-black text-slate-950 dark:text-slate-300 uppercase tracking-widest bg-white/5">
                                                            <span>Reference</span><span>Type</span><span>Volume</span><span>Payout</span>
                                                        </div>
                                                        {orders.map((o, i) => (
                                                            <div key={i} onClick={() => setSelectedOrder(o)} className="grid grid-cols-4 p-8 border-b border-white/5 hover:bg-orange-500/10 transition-all cursor-pointer group hover:pl-10 relative">
                                                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange-500 scale-y-0 group-hover:scale-y-100 transition-transform origin-center" />
                                                                <span className="text-orange-500 font-black tracking-tighter group-hover:scale-110 transition-transform inline-block">#{o._id?.slice(-8).toUpperCase()}</span>
                                                                <span className="text-xs font-black uppercase tracking-tight text-slate-950 dark:text-white group-hover:text-orange-500 transition-colors">{o.fuelType}</span>
                                                                <span className="text-slate-950 dark:text-slate-400 font-mono text-xs font-black group-hover:text-white transition-colors">{o.quantity}L</span>
                                                                <span className="text-white font-black text-lg tracking-tighter group-hover:text-orange-500 transition-colors">₹{o.totalPrice}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {activeSection === 'Profile' && (
                                                <div className="space-y-10">
                                                    <div className="flex justify-between items-center">
                                                        <h2 className="text-3xl font-black tracking-tight uppercase">PERSONNEL FILE</h2>
                                                        <Magnetic strength={0.3}>
                                                            <button onClick={() => isEditing ? handleProfileSave() : setIsEditing(true)} className={`px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${isEditing ? 'bg-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)]' : 'bg-orange-500 shadow-[0_0_30px_rgba(249,115,22,0.3)]'}`}>
                                                                {updatingProfile ? <Loader2 size={16} className="animate-spin" /> : (isEditing ? 'SYNC DATA' : 'MODIFY DATA')}
                                                            </button>
                                                        </Magnetic>
                                                    </div>
                                                    <div className="bg-slate-900/40 border border-slate-800 p-12 rounded-[2.5rem] relative overflow-hidden">
                                                        <div className="flex items-center space-x-12 mb-16">
                                                            <div className="w-40 h-40 bg-slate-800 rounded-[3rem] border-2 border-slate-700 flex items-center justify-center text-6xl font-black text-orange-500 shadow-2xl relative">
                                                                {user.name?.[0]}
                                                                <div className="absolute -inset-2 border border-orange-500/20 rounded-[3.2rem] animate-pulse" />
                                                            </div>
                                                            <div className="space-y-4">
                                                                {isEditing ? <input value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})} className="bg-white/5 border border-white/10 rounded-xl p-4 text-2xl font-black w-full" /> : <h3 className="text-5xl font-black tracking-tighter uppercase">{user.name}</h3>}
                                                                <p className="text-slate-500 font-mono tracking-widest text-sm uppercase">{user.email}</p>
                                                            </div>
                                                        </div>
                                                        <div className="grid md:grid-cols-2 gap-8">
                                                            {[
                                                                { label: 'Network Contact', key: 'phone', val: user.phone, icon: Smartphone },
                                                                { label: 'Assigned Vessel', key: 'vehicle', val: user.vehicle, icon: Truck },
                                                                { label: 'Sector Location', key: 'location', val: user.location, icon: MapPin },
                                                                { label: 'Commission Date', key: 'createdAt', val: user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A', icon: Clock, readOnly: true },
                                                            ].map(f => (
                                                                <div key={f.label} className="p-8 bg-white/[0.02] border border-white/5 rounded-3xl group hover:border-orange-500/20 transition-all">
                                                                    <p className="text-[10px] font-black text-slate-950 dark:text-slate-500 uppercase tracking-[0.3em] mb-4">{f.label}</p>
                                                                    {isEditing && !f.readOnly ? <input value={editForm[f.key]} onChange={e => setEditForm({...editForm, [f.key]: e.target.value})} className="bg-transparent border-b border-orange-500/30 text-white font-black w-full outline-none py-2" /> : <p className="text-white font-black text-lg uppercase tracking-tight">{f.val || 'NULL'}</p>}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {activeSection === 'Settings' && (
                                                <div className="space-y-10">
                                                    <h2 className="text-3xl font-black tracking-tight uppercase">SYSTEM CONFIG</h2>
                                                    <div className="grid md:grid-cols-2 gap-8">
                                                        <div className="bg-slate-900/40 border border-slate-800 p-10 rounded-[2.5rem]">
                                                            <h3 className="text-[10px] font-black text-slate-950 dark:text-slate-500 uppercase tracking-[0.3em] mb-10">VISUAL ENVIRONMENT</h3>
                                                            <div className="grid grid-cols-3 gap-4">
                                                                {['light', 'dark', 'system'].map(t => (
                                                                    <Magnetic key={t} strength={0.2}>
                                                                        <button onClick={() => updateAppearance(t)} className={`w-full p-6 rounded-2xl border transition-all font-black text-[10px] uppercase tracking-widest ${settingsForm.appearance === t ? 'bg-orange-500 border-orange-500 shadow-lg' : 'bg-white/5 border-white/5 text-slate-500 hover:bg-white/10'}`}>{t}</button>
                                                                    </Magnetic>
                                                                ))}
                                                            </div>
                                                        </div>
                                                        <div className="bg-slate-900/40 border border-slate-800 p-10 rounded-[2.5rem]">
                                                            <h3 className="text-[10px] font-black text-slate-950 dark:text-slate-500 uppercase tracking-[0.3em] mb-10">COMM LINKS</h3>
                                                            <div className="space-y-6">
                                                                {['email', 'sms', 'push'].map(n => (
                                                                    <div key={n} className="flex justify-between items-center group">
                                                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-950 dark:text-slate-400 group-hover:text-white transition-colors">{n} Notifications</span>
                                                                        <button onClick={() => toggleNotification(n)} className={`w-12 h-6 rounded-full p-1 transition-all ${settingsForm.notifications[n] ? 'bg-orange-500' : 'bg-slate-800'}`}><motion.div animate={{ x: settingsForm.notifications[n] ? 24 : 0 }} className="w-4 h-4 bg-white rounded-full" /></button>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="bg-slate-900/40 border border-slate-800 p-10 rounded-[2.5rem] border-dashed text-center">
                                                        <ShieldCheck className="mx-auto mb-6 text-slate-800" size={40} />
                                                        <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em]">Quantum Encryption Vault Active</p>
                                                    </div>
                                                </div>
                                            )}
                                        </>
                                    )}
                                </>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>
        </PageTransition>
    );
}
