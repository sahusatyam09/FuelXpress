import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Zap, Moon, Sun, Menu, X, LogOut, LayoutDashboard, Lock, TrendingUp } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth }  from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import Reveal, { RevealGroup } from './Reveal';
import PriceAlertModal from './PriceAlertModal';
import LoginRequiredModal from './LoginRequiredModal';
import { useFuelPrices } from '../context/FuelPriceContext';
import PriceDetailsModal from './PriceDetailsModal';

const navLinks = [
    { label: 'How it Works', to: '/how-it-works'  },
    { label: 'Features',     to: '/features'       },
    { label: 'AI Routing Manager', to: '/services/fleet-ai', protected: true },
];

const Navbar = () => {
    const location     = useLocation();
    const navigate     = useNavigate();
    const { isDark, toggleTheme } = useTheme();
    const { isLoggedIn, logout }  = useAuth();
    const { prices } = useFuelPrices();
    
    const [mobileOpen, setMobileOpen]   = useState(false);
    const [priceAlert, setPriceAlert]   = useState(false);
    const [loginRequired, setLoginRequired] = useState(false);
    const [showPriceDetails, setShowPriceDetails] = useState(false);
    
    // Scroll state for 'Moveable' Ticker
    const [scrollPos, setScrollPos] = useState(0);
    const [isVisible, setIsVisible] = useState(true);
    const [isFloating, setIsFloating] = useState(false);

    useEffect(() => {
        let lastScroll = 0;
        const handleScroll = () => {
            const current = window.pageYOffset;
            setScrollPos(current);
            
            // Logic: Detach and float when scrolling down past 120px
            // Re-reveal when scrolling up
            if (current > 120) {
                setIsFloating(true);
                setIsVisible(current < lastScroll); // Visible only when scrolling up
            } else {
                setIsFloating(false);
                setIsVisible(true);
            }
            lastScroll = current;
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (e, link) => {
        if (link.protected && !isLoggedIn) {
            e.preventDefault();
            setLoginRequired(true);
            return false;
        }
        if (mobileOpen) setMobileOpen(false);
        return true;
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50">
            {/* Announcement Bar / Moveable Ticker */}
            <motion.div 
                initial={{ y: 0 }}
                animate={{ 
                    y: isFloating && !isVisible ? -100 : 0,
                    opacity: isFloating && !isVisible ? 0 : 1
                }}
                className={`w-full transition-all duration-500 overflow-hidden ${
                    isFloating 
                        ? 'fixed top-4 left-1/2 -translate-x-1/2 max-w-[90%] sm:max-w-[400px] z-[60]' 
                        : 'relative bg-slate-100 dark:bg-slate-950/90 border-b border-slate-200 dark:border-slate-800/50'
                }`}
            >
                <div className={`flex justify-between items-center px-4 sm:px-6 py-2 backdrop-blur-md ${
                    isFloating 
                        ? 'bg-white/80 dark:bg-slate-900/80 rounded-2xl shadow-2xl border border-orange-500/20' 
                        : 'w-full'
                }`}>
                    <div className="flex items-center space-x-4 overflow-hidden">
                        <div className="flex items-center space-x-2 flex-shrink-0">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            <span className="font-black text-[10px] uppercase tracking-widest text-slate-500">Live</span>
                        </div>
                        
                        <div 
                            onClick={() => setShowPriceDetails(true)}
                            className="flex-grow overflow-hidden relative cursor-pointer hover:opacity-80 transition-opacity whitespace-nowrap ml-4"
                        >
                            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-slate-100 dark:from-slate-950 to-transparent z-10" />
                            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-slate-100 dark:from-slate-950 to-transparent z-10" />
                            
                            <motion.div 
                                animate={{ x: ["0%", "-50%"] }}
                                transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
                                className="flex space-x-12 text-[11px] font-bold font-mono text-slate-600 dark:text-slate-300 pointer-events-none py-1"
                            >
                                <div className="flex items-center space-x-6">
                                    <span>⛽ Petrol ₹{prices.petrol}</span>
                                    <span>🛢️ Diesel ₹{prices.diesel}</span>
                                    <span>💨 CNG ₹{prices.cng}</span>
                                    <span className="text-orange-500/50 hidden sm:inline">|</span>
                                </div>
                                <div className="flex items-center space-x-6">
                                    <span>⛽ Petrol ₹{prices.petrol}</span>
                                    <span>🛢️ Diesel ₹{prices.diesel}</span>
                                    <span>💨 CNG ₹{prices.cng}</span>
                                    <span className="text-orange-500/50 hidden sm:inline">|</span>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    <div className="flex items-center space-x-2 flex-shrink-0">
                        <button 
                            onClick={() => setShowPriceDetails(true)}
                            className="p-1.5 hover:bg-orange-500/10 rounded-lg text-orange-500 transition-colors"
                            title="Full Price Breakdown"
                        >
                            <TrendingUp size={14} />
                        </button>
                        <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 mx-1 hidden sm:block" />
                        <button
                            onClick={() => setPriceAlert(p => !p)}
                            className={`hidden sm:flex w-8 h-4 rounded-full relative transition-colors ${priceAlert ? 'bg-orange-500' : 'bg-slate-300 dark:bg-slate-700'}`}
                        >
                            <span className={`absolute top-0.5 left-0.5 w-3 h-3 rounded-full bg-white transition-transform ${priceAlert ? 'translate-x-4' : 'translate-x-0'}`} />
                        </button>
                    </div>
                </div>
            </motion.div>

            {/* Main Navbar */}
            <nav className="sticky top-0 w-full z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800/60 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    {/* Logo */}
                    <Reveal direction="left" delay={0.1}>
                        <Link to="/" className="flex items-center space-x-3 group">
                            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center transform rotate-12 group-hover:rotate-0 transition-all shadow-lg shadow-orange-500/30">
                                <Zap className="text-white w-6 h-6 -rotate-12 group-hover:rotate-0 transition-all" fill="currentColor" />
                            </div>
                            <span className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                                Fuel<span className="text-orange-500">Xpress</span>
                            </span>
                        </Link>
                    </Reveal>

                    {/* Desktop Nav Links */}
                    <RevealGroup stagger={0.08} direction="down" className="hidden lg:flex items-center space-x-1">
                        {navLinks.map(link => {
                            const isActive = location.pathname === link.to;
                            return (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    onClick={(e) => handleNavClick(e, link)}
                                    id={`nav-${link.to.replace(/\//g, '').replace(/-/g, '_')}`}
                                    className={`relative px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 fx-nav-item
                                        ${isActive
                                            ? 'text-orange-500'
                                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                                        }`}
                                >
                                    <span className="relative z-10">{link.label}</span>
                                    {link.protected && !isLoggedIn && (
                                        <div className="absolute -top-1 -right-1">
                                            <Lock className="w-2.5 h-2.5 text-orange-500/50" />
                                        </div>
                                    )}
                                    {isActive && (
                                        <motion.span 
                                            layoutId="nav-underline"
                                            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-orange-500" 
                                        />
                                    )}
                                </Link>
                            );
                        })}
                    </RevealGroup>

                    {/* Right Utilities */}
                    <RevealGroup stagger={0.1} direction="right" className="flex items-center space-x-3">
                        {/* Theme Toggle — connected to context */}
                        <button
                            id="dark-mode-toggle"
                            onClick={toggleTheme}
                            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                            className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-orange-500 dark:hover:text-orange-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all fx-btn"
                        >
                            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>

                        {!isLoggedIn ? (
                            <button
                                id="nav-get-started-btn"
                                onClick={() => navigate('/login')}
                                className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-full font-bold text-sm shadow-lg shadow-orange-500/30 transition-all fx-btn fx-glow-hover"
                            >
                                Get Started
                            </button>
                        ) : (
                            <div className="flex items-center space-x-2">
                                <button
                                    id="nav-dashboard"
                                    onClick={() => navigate('/dashboard')}
                                    className="flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-full font-bold text-sm shadow-lg shadow-orange-500/30 transition-all fx-btn fx-glow-hover"
                                >
                                    <LayoutDashboard className="w-4 h-4" />
                                    <span>Dashboard</span>
                                </button>
                                <button
                                    id="nav-logout"
                                    onClick={() => { logout(); navigate('/'); }}
                                    className="flex items-center space-x-2 bg-slate-100 dark:bg-slate-800 hover:bg-red-500/10 text-slate-700 dark:text-slate-300 hover:text-red-500 px-5 py-2.5 rounded-full font-bold text-sm border border-slate-200 dark:border-slate-700 hover:border-red-500/50 transition-all fx-btn"
                                >
                                    <LogOut className="w-4 h-4" />
                                    <span>Logout</span>
                                </button>
                            </div>
                        )}

                        {/* Mobile Menu Button */}
                        <button
                            className="lg:hidden p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-orange-500 transition-all fx-btn"
                            onClick={() => setMobileOpen(o => !o)}
                        >
                            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </RevealGroup>
                </div>

                {/* Mobile Menu Dropdown */}
                <AnimatePresence>
                    {mobileOpen && (
                        <>
                            {/* Backdrop */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setMobileOpen(false)}
                                className="lg:hidden fixed inset-0 z-[45] bg-slate-950/60 backdrop-blur-md"
                            />
                            
                            <motion.div 
                                initial={{ height: 0, opacity: 0, y: -20 }}
                                animate={{ height: 'auto', opacity: 1, y: 0 }}
                                exit={{ height: 0, opacity: 0, y: -20 }}
                                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                                className="lg:hidden fixed top-[110px] left-6 right-6 z-[50] bg-white dark:bg-slate-950 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-1 transition-colors duration-300 shadow-2xl overflow-hidden"
                            >
                                {navLinks.map(link => {
                                    const isActive = location.pathname === link.to;
                                    return (
                                        <Link
                                            key={link.to}
                                            to={link.to}
                                            onClick={(e) => handleNavClick(e, link)}
                                            className={`block px-5 py-4 rounded-2xl text-sm font-semibold transition-all fx-nav-item flex justify-between items-center
                                                ${isActive
                                                    ? 'bg-orange-50 dark:bg-orange-500/10 text-orange-500 border border-orange-200 dark:border-orange-500/20'
                                                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                                                }`}
                                        >
                                            <span className="font-black tracking-tight">{link.label}</span>
                                            {link.protected && !isLoggedIn && (
                                                <div className="flex items-center space-x-2">
                                                    <span className="text-[10px] font-black uppercase text-orange-500/50">Protected</span>
                                                    <Lock className="w-3.5 h-3.5 text-orange-500/50" />
                                                </div>
                                            )}
                                        </Link>
                                    );
                                })}
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>
            </nav>

            {/* Modals */}
            <PriceAlertModal 
                isOpen={priceAlert}
                onClose={() => setPriceAlert(false)}
            />
            <LoginRequiredModal 
                isOpen={loginRequired}
                onClose={() => setLoginRequired(false)}
            />
            <PriceDetailsModal 
                isOpen={showPriceDetails}
                onClose={() => setShowPriceDetails(false)}
            />
        </header>
    );
};

export default Navbar;
