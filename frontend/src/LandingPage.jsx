import React, { useState, useEffect, useRef } from 'react';
import { 
    Droplets, MapPin, CheckCircle, 
    Navigation, ShieldCheck, Clock, Star, Map, ArrowRight,
    CarFront, Truck, Zap, Newspaper, Globe, TrendingUp, Brain
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from './components/PageTransition';
import Reveal, { RevealGroup } from './components/Reveal';
import { useAuth } from './context/AuthContext';
import FeatureSection from './components/FeatureSection';
import FuelPredictor from './components/FuelPredictor';

const LandingPage = () => {
    const navigate = useNavigate();
    const { isLoggedIn } = useAuth();
    
    // Slider state
    const [isSliderPaused, setIsSliderPaused] = useState(false);
    const [showAIAssistant, setShowAIAssistant] = useState(false);
    const scrollRef = useRef(null);
    
    const realReviews = [
        { name: 'Arjun Sharma', car: 'Fortuner Legender', text: 'FuelXpress saved my weekend trip. They arrived in 15 minutes. Unbelievable service!' },
        { name: 'Priya Menon', car: 'BMW X5', text: 'The app is so smooth and the driver was professional. Will definitely use again.' },
        { name: 'Rahul Verma', car: 'Tata Nexon Fleet', text: 'We use FuelXpress for our entire corporate fleet. Game-changing for our business.' },
        { name: 'Sonia Gupta', car: 'Audi A4 Driver', text: 'Never thought fuel delivery could be this elegant. The tracking is spot on.' },
        { name: 'Vikram Singh', car: 'Mahindra XUV700', text: 'Great initiative! Saved me from a long queue at the station during rush hour.' },
        { name: 'Ananya Iyer', car: 'Mercedes GLC', text: 'Quality fuel and excellent behavior. The delivery person even checked my tire pressure!' },
        { name: 'Kabir Das', car: 'Uber Fleet XL', text: 'As a commercial driver, time is money. This app helps me stay on the road longer.' },
        { name: 'Meera Reddy', car: 'Honda City', text: 'Super reliable and transparent pricing. No hidden charges, just great service.' },
        { name: 'Rohan Mehta', car: 'Skoda Slavia', text: 'The interface is beautiful and works like a charm. Highly recommended for busy folks.' },
        { name: 'Zoya Khan', car: 'Hyundai Creta', text: 'Called them at 2 AM on a highway. They actually found me! Life savers.' },
        { name: 'Aditya Raj', car: 'Toyota Innova', text: 'Seamless payment and professional staff. The fuel quantity was exactly as ordered.' },
        { name: 'Ishita Paul', car: 'VW Taigun', text: 'Love the eco-friendly approach. Clean delivery and no spillages.' },
        { name: 'Sameer Sen', car: 'Kia Seltos', text: 'Best fuel delivery app in the market right now. Simple, fast, and secure.' },
        { name: 'Tara Jain', car: 'MG Hector', text: 'The AI routing is actually visible on the map. Very impressed with the tech.' },
        { name: 'Amit Kumar', car: 'Maruti Vitara', text: 'Been a customer for 6 months. Consistency is their superpower. Always on time.' }
    ];

    // Triple the reviews for infinite native scroll
    const displayReviews = [...realReviews, ...realReviews, ...realReviews];

    // Initial centering on middle set
    useEffect(() => {
        if (scrollRef.current) {
            const container = scrollRef.current;
            const scrollWidth = container.scrollWidth;
            container.scrollLeft = scrollWidth / 3;
        }
    }, [displayReviews.length]);

    // Handle smooth infinite resets
    const handleScroll = () => {
        if (!scrollRef.current) return;
        const container = scrollRef.current;
        const scrollWidth = container.scrollWidth;
        const setWidth = scrollWidth / 3;

        if (container.scrollLeft < setWidth / 2) {
            container.scrollLeft += setWidth;
        } else if (container.scrollLeft > setWidth * 2.5) {
            container.scrollLeft -= setWidth;
        }
    };

    const scrollByCard = (direction) => {
        if (!scrollRef.current) return;
        const container = scrollRef.current;
        const cardWidth = container.offsetWidth / (window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3);
        container.scrollBy({ left: direction * cardWidth, behavior: 'smooth' });
    };

    useEffect(() => {
        if (isSliderPaused) return;

        const interval = setInterval(() => {
            scrollByCard(1);
        }, 3000);

        return () => clearInterval(interval);
    }, [isSliderPaused]);

    return (
        <PageTransition>
            {/* 1. Hero Section */}
            <section className="py-24 lg:py-36 px-6">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8 relative z-10">
                        <Reveal direction="down" delay={0.1}>
                            <div className="inline-flex items-center space-x-2 bg-orange-500/10 border border-orange-500/20 text-orange-500 px-4 py-1.5 rounded-full font-bold text-sm tracking-wide">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
                                </span>
                                <span>RELIABLE FUEL DELIVERY</span>
                            </div>
                        </Reveal>
                        <Reveal delay={0.2}>
                            <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white">
                                Get Fuel Delivered <span className="text-orange-500 block mt-2">When You Need It.</span>
                            </h1>
                        </Reveal>
                        <Reveal delay={0.3}>
                            <p className="text-lg lg:text-xl text-slate-500 dark:text-slate-400 leading-relaxed max-w-lg">
                                Don't let a low tank slow you down. We bring quality fuel directly to your location, saving you a trip to the station.
                            </p>
                        </Reveal>
                        <Reveal delay={0.4} direction="up" distance={20}>
                            <div className="flex flex-wrap gap-4 pt-4">
                                {isLoggedIn && (
                                    <>
                                        <button 
                                            id="hero-order-now"
                                            onClick={() => navigate('/order.html')}
                                            className="btn-orange font-bold text-lg flex items-center group fx-glow-hover"
                                        >
                                            Order Now
                                            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"/>
                                        </button>
                                        
                                        <button 
                                            onClick={() => setShowAIAssistant(!showAIAssistant)}
                                            className="px-6 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl font-bold flex items-center gap-3 transition-all hover:border-orange-500/50 hover:shadow-lg group fx-btn"
                                        >
                                            <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all">
                                                <Brain size={18} />
                                            </div>
                                            <span className="text-slate-700 dark:text-slate-300">AI Range Assistant</span>
                                        </button>
                                    </>
                                )}
                                {!isLoggedIn && (
                                    <button 
                                        id="hero-get-started"
                                        onClick={() => navigate('/login')}
                                        className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-8 py-4 rounded-xl font-bold text-lg transition-all fx-btn"
                                    >
                                        Get Started
                                    </button>
                                )}
                            </div>
                        </Reveal>
                        <div className="flex items-center space-x-6 pt-2">
                            {[
                                { num: '9,600+', label: 'Deliveries' },
                                { num: '< 30m',  label: 'Avg. ETA'   },
                                { num: '4.9★',   label: 'Rating'     },
                            ].map(s => (
                                <div key={s.label} className="text-center">
                                    <div className="text-xl font-black text-orange-500">{s.num}</div>
                                    <div className="text-xs text-slate-400 font-medium">{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <Reveal direction="left" delay={0.5} scale={true}>
                        <div className="relative z-0 group fx-float">
                            <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-yellow-400/10 rounded-3xl blur-3xl" />
                            <img 
                                src="/assets/hero_illustration_1775465660828.png" 
                                alt="Fuel Delivery Driver"
                                className="relative w-full h-auto rounded-3xl object-cover shadow-2xl transform transition-transform duration-700 group-hover:scale-[1.02]"
                            />
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* 2. Problem Section */}
            <section className="py-24 px-6">
                <div className="max-w-4xl mx-auto text-center space-y-12">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white">
                        Don't Get Stuck with an <span className="text-orange-500">Empty Tank</span>
                    </h2>
                    <Reveal direction="up" scale={true}>
                        <div className="glass-card p-8 md:p-12 relative overflow-hidden group fx-card">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-orange-500" />
                            <div className="flex flex-col items-center space-y-8">
                                <div className="relative">
                                    <CarFront className="w-24 h-24 text-red-500" />
                                    <div className="absolute -top-4 -right-4 bg-slate-100 dark:bg-slate-900 rounded-full p-2 animate-bounce">
                                        <span className="text-2xl">⛽</span>
                                    </div>
                                </div>
                                <div className="w-full max-w-md bg-slate-200 dark:bg-slate-900 rounded-full h-6 p-1 border border-slate-200 dark:border-slate-700">
                                    <div className="bg-gradient-to-r from-red-600 to-red-400 h-full rounded-full w-[15%] relative animate-pulse">
                                        <span className="absolute -top-8 -right-8 text-red-500 dark:text-red-400 font-bold text-sm bg-red-500/10 px-2 py-1 rounded">FUEL LOW</span>
                                    </div>
                                </div>
                                <p className="text-xl text-slate-600 dark:text-slate-300 font-medium">Whether you're at home or on the road, we're here to help.</p>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* 3. Solution Section */}
            <section className="py-24 px-6 relative overflow-hidden">
                {/* Premium Background Accent */}
                <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[120px] -z-10" />
                
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                    <Reveal direction="right" scale={true}>
                        <div className="glass-card-interactive p-4 sm:p-8 relative overflow-hidden fx-card h-full min-h-[420px] lg:min-h-0 ring-1 ring-slate-200/50 dark:ring-white/5">
                            {/* Inner Glow Accent */}
                            <div className="absolute -top-24 -right-24 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl" />
                            
                            <div className="relative w-full h-full min-h-[380px] bg-white/40 dark:bg-slate-900/40 rounded-3xl border border-white/20 dark:border-white/5 shadow-[inset_0_2px_12px_rgba(0,0,0,0.02)] overflow-hidden flex items-center justify-center">
                                {/* Abstract Map Grid */}
                                <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
                                
                                <div className="relative w-full h-[300px] max-w-[400px]">
                                    {/* The Path (Animated Dotted Line) */}
                                    <svg className="absolute inset-0 w-full h-full overflow-visible">
                                        {/* Background Path for Depth */}
                                        <path
                                            d="M 50 250 Q 150 200 200 100"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="3"
                                            className="text-slate-200 dark:text-slate-800"
                                            opacity="0.2"
                                        />
                                        {/* Animated Path */}
                                        <motion.path
                                            d="M 50 250 Q 150 200 200 100"
                                            fill="none"
                                            stroke="#f97316"
                                            strokeWidth="3"
                                            strokeDasharray="8 6"
                                            initial={{ pathLength: 0, opacity: 0 }}
                                            animate={{ pathLength: 1, opacity: 1 }}
                                            transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1, ease: "easeInOut" }}
                                        />
                                    </svg>

                                    {/* User Location Pin */}
                                    <motion.div 
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ delay: 0.5, type: "spring" }}
                                        className="absolute top-[80px] left-[180px] z-20"
                                    >
                                        <div className="relative">
                                            <div className="absolute -inset-4 bg-orange-500/30 rounded-full animate-ping" />
                                            <div className="absolute -inset-2 bg-orange-500/20 rounded-full animate-pulse" />
                                            <div className="absolute inset-0 scale-150 blur-xl bg-orange-500/40 rounded-full" />
                                            <MapPin className="w-10 h-10 text-orange-600 dark:text-orange-500 filter drop-shadow-[0_4px_10px_rgba(249,115,22,0.4)]" fill="currentColor" />
                                        </div>
                                    </motion.div>

                                    {/* The Moving Delivery Truck */}
                                    <motion.div
                                        initial={{ offsetDistance: "0%", opacity: 0 }}
                                        animate={{ offsetDistance: "100%", opacity: 1 }}
                                        transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 0.5, ease: "linear" }}
                                        style={{ 
                                            position: "absolute",
                                            offsetPath: "path('M 50 250 Q 150 200 200 100')",
                                            offsetRotate: "auto 90deg"
                                        }}
                                        className="z-30"
                                    >
                                        <div className="relative flex flex-col items-center">
                                            <div className="absolute -top-12 bg-white dark:bg-slate-800 text-[10px] font-black px-3 py-1.5 rounded-full shadow-[0_10px_25px_rgba(0,0,0,0.1)] border border-slate-100 dark:border-slate-700 whitespace-nowrap mb-2 animate-bounce flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                                                EN ROUTE
                                            </div>
                                            <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-white/50 dark:border-slate-700/50 group-hover:scale-110 transition-transform">
                                                <Truck className="w-8 h-8 text-green-500 dark:text-green-400 drop-shadow-sm" />
                                            </div>
                                        </div>
                                    </motion.div>

                                    {/* Start Location Indicator */}
                                    <div className="absolute bottom-[40px] left-[40px] z-10">
                                        <div className="relative">
                                            <div className="absolute -inset-3 bg-slate-400/20 rounded-full animate-pulse" />
                                            <div className="w-5 h-5 bg-white dark:bg-slate-800 rounded-full border-[3px] border-slate-300 dark:border-slate-600 shadow-lg flex items-center justify-center">
                                                <div className="w-1.5 h-1.5 bg-slate-500 rounded-full" />
                                            </div>
                                        </div>
                                        <span className="text-[10px] font-black text-slate-500/60 mt-3 block uppercase tracking-[0.15em] text-center">Fuel Hub</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                    <div className="space-y-10 lg:pl-8">
                        <div className="space-y-6">
                            <Reveal>
                                <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.1]">
                                    A Simple <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">Solution</span>
                                </h2>
                            </Reveal>
                            <Reveal delay={0.1}>
                                <p className="text-xl text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                                    Our platform connects you with the nearest delivery truck to bring fuel to your exact location, saving your time for what matters.
                                </p>
                            </Reveal>
                        </div>
                        
                        <RevealGroup stagger={0.15} direction="up" className="space-y-4">
                            {[
                                { text: "Fast and reliable service", delay: "0" },
                                { text: "Quality fuel delivery", delay: "1" },
                                { text: "Easy and safe experience", delay: "2" }
                            ].map((item, i) => (
                                <motion.div 
                                    key={i}
                                    whileHover={{ x: 10 }}
                                    className="group flex items-center space-x-5 p-4 rounded-2xl transition-all hover:bg-white/50 dark:hover:bg-white/5 border border-transparent hover:border-slate-200/50 dark:hover:border-white/5 cursor-default"
                                >
                                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500/10 to-amber-500/5 border border-orange-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <CheckCircle className="w-6 h-6 text-orange-500" />
                                    </div>
                                    <span className="text-lg font-bold text-slate-700 dark:text-slate-200 tracking-tight group-hover:text-orange-500 transition-colors">
                                        {item.text}
                                    </span>
                                </motion.div>
                            ))}
                        </RevealGroup>
                    </div>
                </div>
            </section>

            {/* 4. Product Solutions & Features */}
            <FeatureSection />

            {/* 5. Insights & Industry News */}
            <section className="py-24 px-6 overflow-hidden relative">
                {/* Decorative Background Elements */}
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[120px] -z-10 animate-pulse" />
                <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] -z-10" />
                
                <div className="max-w-7xl mx-auto space-y-16 relative z-10">
                    <div className="text-center space-y-4">
                        <Reveal direction="down">
                            <div className="inline-block px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-xs font-black uppercase tracking-[0.2em] mb-2 shadow-sm">
                                Blog & Articles
                            </div>
                        </Reveal>
                        <Reveal>
                            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                                FuelXpress <span className="text-orange-500">Insights</span>
                            </h2>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed">Fueling the conversation on the next generation of energy logistics.</p>
                        </Reveal>
                    </div>

                    <RevealGroup stagger={0.15} direction="up" className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { 
                                icon: <Newspaper className="w-8 h-8 text-blue-500"/>,  
                                title: "Industry Change",
                                headline: "How On-Demand Fuel Delivery is Changing the Industry", 
                                desc: "Discover how the shift to mobile delivery is optimizing fleet logistics and reducing carbon footprints globally.",
                                link: "https://www.geotab.com/blog/on-demand-fuel-delivery/"
                            },
                            { 
                                icon: <TrendingUp className="w-8 h-8 text-green-500"/>, 
                                title: "Industry News",
                                headline: "Latest Updates on the Fuel Delivery Sector",
                                desc: "Stay informed with real-time industry news and regulatory updates on the evolving door-to-door fuel delivery landscape across India.",
                                link: "https://energy.economictimes.indiatimes.com/tag/fuel+delivery"
                            },
                            { 
                                icon: <Globe className="w-8 h-8 text-orange-500"/>,      
                                title: "Smart Future",
                                headline: "Future of Fuel Delivery in Smart Cities",
                                desc: "Exploring the integration of AI-driven delivery networks within the evolving landscape of sustainable urban infrastructure.",
                                link: "https://www.smartcitiesworld.net/news/the-future-of-fuel-delivery-in-smart-cities-7542"
                            }
                        ].map((post, i) => (
                            <a 
                                key={i} 
                                href={post.link} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="group block h-full"
                            >
                                <div className="glass-card p-10 h-full transition-all duration-500 flex flex-col items-start space-y-6 fx-card border-slate-200/80 dark:border-white/5 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:bg-white/90 dark:bg-slate-900/40 dark:hover:bg-slate-900/60 hover:scale-[1.03] hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)] ring-1 ring-transparent hover:ring-orange-500/20">
                                    <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 flex items-center justify-center transition-transform duration-500 group-hover:rotate-[10deg] group-hover:bg-orange-500/10">
                                        {post.icon}
                                    </div>
                                    <div className="space-y-4 flex-grow">
                                        <div className="flex items-center space-x-2">
                                            <span className="w-8 h-[2px] bg-orange-500" />
                                            <span className="text-xs font-black uppercase tracking-widest text-orange-500">{post.title}</span>
                                        </div>
                                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight group-hover:text-orange-500 transition-colors">
                                            {post.headline}
                                        </h3>
                                        <p className="text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                                            {post.desc}
                                        </p>
                                    </div>
                                    <div className="flex items-center text-orange-500 font-bold text-sm tracking-wide group-hover:translate-x-2 transition-transform duration-300 pt-4">
                                        READ MORE 
                                        <ArrowRight className="ml-2 w-4 h-4" />
                                    </div>
                                </div>
                            </a>
                        ))}
                    </RevealGroup>
                </div>
            </section>

            {/* 6. Live Fleet Teaser */}
            <section className="py-24 px-6 bg-slate-900 dark:bg-transparent">
                <div className="max-w-7xl mx-auto text-center space-y-12">
                    <div className="space-y-4">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-white">Our Delivery Fleet</h2>
                        <p className="text-xl text-slate-400">Our delivery team is active across the city to reach you quickly.</p>
                    </div>
                    <Reveal direction="up" className="relative w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900 h-[500px] fx-img-reveal">
                        <img 
                            src="/assets/map_illustration_1775465698599.png" 
                            alt="Map of live fleets" 
                            className="w-full h-full object-cover opacity-90 mix-blend-screen transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                    </Reveal>
                </div>
            </section>

            {/* 7. Testimonials Carousel */}
            <section className="py-32 px-6 overflow-hidden relative bg-slate-50/30 dark:bg-transparent">
                <div className="max-w-7xl mx-auto mb-16 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                        <Reveal direction="down">
                            <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white leading-tight">
                                Loved by <br />
                                <span className="text-orange-500">thousands</span> of drivers
                            </h2>
                        </Reveal>
                        <Reveal direction="left" delay={0.2} className="flex items-center space-x-4">
                            <button 
                                onClick={() => scrollByCard(-1)}
                                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-orange-500 dark:hover:text-orange-500 hover:border-orange-500/50 transition-all fx-btn shadow-lg"
                            >
                                <ArrowRight className="w-6 h-6 rotate-180" />
                            </button>
                            <button 
                                onClick={() => scrollByCard(1)}
                                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-orange-500 dark:hover:text-orange-500 hover:border-orange-500/50 transition-all fx-btn shadow-lg"
                            >
                                <ArrowRight className="w-6 h-6" />
                            </button>
                        </Reveal>
                    </div>
                </div>
                
                <div 
                    className="relative px-0 md:px-6"
                    onMouseEnter={() => setIsSliderPaused(true)}
                    onMouseLeave={() => setIsSliderPaused(false)}
                >
                    {/* Carousel Track with Native Scroll */}
                    <div 
                        ref={scrollRef}
                        onScroll={handleScroll}
                        className="overflow-x-auto overflow-y-hidden py-8 no-scrollbar snap-x snap-mandatory flex scroll-smooth"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {displayReviews.map((review, i) => (
                            <div key={i} className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-3 md:px-4 snap-center">
                                <div className="glass-card p-8 md:p-10 h-full flex flex-col justify-between space-y-6 transition-all hover:translate-y-[-8px] fx-card border-white/5 bg-white/40 dark:bg-slate-900/40">
                                    <div className="space-y-4">
                                        <div className="flex space-x-1">
                                            {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 text-orange-500" fill="#f97316"/>)}
                                        </div>
                                        <p className="text-slate-600 dark:text-slate-300 text-lg font-medium leading-relaxed italic">
                                            "{review.text}"
                                        </p>
                                    </div>
                                    <div className="flex items-center space-x-4 pt-6 border-t border-slate-200/50 dark:border-slate-800/50">
                                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white font-bold text-xl shadow-lg ring-4 ring-orange-500/10">
                                            {review.name[0]}
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-slate-900 dark:text-white leading-none mb-2">{review.name}</h4>
                                            <p className="text-xs text-orange-500 font-black uppercase tracking-widest">{review.car}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Background Decoration */}
                <div className="absolute top-1/2 left-0 w-64 h-64 bg-orange-500/5 rounded-full blur-[120px] -z-10" />
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[150px] -z-10" />
            </section>

            {/* 8. Stats */}
            <section className="py-20 px-6 border-t border-slate-200 dark:border-slate-800">
                <RevealGroup stagger={0.1} direction="down" className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                    {[
                        { num: "9,600+", label: "Success Orders" },
                        { num: "480+",   label: "Active Trucks"   },
                        { num: "11+",    label: "Regions Covered" },
                        { num: "4.9★",   label: "Customer Rating" }
                    ].map((stat, i) => (
                        <div key={i} className="space-y-2 fx-stat-card">
                            <h3 className="text-4xl md:text-5xl font-black text-orange-500">{stat.num}</h3>
                            <p className="font-bold text-slate-400">{stat.label}</p>
                        </div>
                    ))}
                </RevealGroup>
            </section>
            {/* 9. AI Predictor Floating Overlay */}
            <AnimatePresence>
                {showAIAssistant && (
                    <FuelPredictor 
                        onClose={() => setShowAIAssistant(false)} 
                    />
                )}
            </AnimatePresence>
        </PageTransition>
    );
};

export default LandingPage;
