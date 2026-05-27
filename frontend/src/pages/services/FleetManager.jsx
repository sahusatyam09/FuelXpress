import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap, Circle } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck, Users, MapPin, Zap, Navigation, Clock, ShieldCheck, TrendingUp, Info, AlertTriangle, Cpu, Activity, BarChart3, ChevronRight, Search, Globe } from 'lucide-react';
import PageTransition from '../../components/PageTransition';
import Reveal, { RevealGroup } from '../../components/Reveal';
import { useTheme } from '../../context/ThemeContext'; // Import theme context
import { formatToIST, getCurrentIST } from '../../utils/dateUtils';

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

// Custom High-Fidelity Map Icons
const tankerIcon = new L.divIcon({
    className: 'custom-tanker-icon',
    html: `
        <div class="relative flex items-center justify-center">
            <div class="absolute inset-0 bg-orange-500/20 rounded-full animate-ping scale-150"></div>
            <div class="absolute inset-0 bg-orange-500/10 rounded-full animate-pulse scale-125"></div>
            <div class="relative w-10 h-10 bg-slate-900 border-2 border-orange-500 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(249,115,22,0.5)]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M10 17h4V5H10v12zM2 17h20v2H2v-2zM4 11v6m16-6v6"/>
                </svg>
            </div>
        </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
});

const userIcon = new L.divIcon({
    className: 'custom-user-icon',
    html: `
        <div class="relative flex items-center justify-center">
            <div class="absolute inset-0 bg-blue-500/20 rounded-full animate-ping scale-150"></div>
            <div class="relative w-8 h-8 bg-blue-500 border-2 border-white rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.6)]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                </svg>
            </div>
        </div>
    `,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
});

const defaultCenter = [18.5204, 73.8567]; // Pune, India

const SIM_STATES = {
    IDLE: 'idle',
    ANALYZING: 'analyzing',
    ASSIGNING: 'assigning',
    OPTIMIZING: 'optimizing',
    TRAFFIC_ALERT: 'traffic_alert',
    REROUTING: 'rerouting',
    COMPLETED: 'completed'
};

const DEMAND_ZONES = [
    { pos: [18.5204, 73.8567], name: "Pune Center", strength: 0.8 },
    { pos: [18.5520, 73.8248], name: "Kothrud Hub", strength: 0.6 },
    { pos: [18.4984, 73.8322], name: "Dhankawadi", strength: 0.4 }
];

const AI_ACTIONS = [
    "Analyzing historical demand patterns...",
    "Predicting fuel consumption based on traffic...",
    "Optimizing multi-truck distribution...",
    "Real-time reroute: Congestion detected in Hinjewadi.",
    "Balancing load across Pune fleet...",
    "Predicting 15% surge in Koregaon Park zone."
];

// Helper: Custom Directional Marker Icon
const createDirectionalIcon = (heading, isDark) => {
    return L.divIcon({
        className: 'custom-div-icon',
        html: `
            <div style="position: relative; width: 40px; height: 40px; display: flex; items-center: center; justify-content: center;">
                <div style="position: absolute; inset: 0; background: rgba(59, 130, 246, 0.2); border-radius: 9999px; animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
                <div style="position: relative; width: 24px; height: 24px; background: #3b82f6; border-radius: 9999px; display: flex; align-items: center; justify-content: center; border: 2px solid white; box-shadow: 0 0 10px rgba(0,0,0,0.2); transform: rotate(${heading}deg); transition: transform 0.5s ease-out;">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 19V5M5 12l7-7 7 7"/>
                    </svg>
                </div>
            </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 20]
    });
};

// Component to handle map view updates
function MapViewUpdater({ center, zoom }) {
    const map = useMap();
    useEffect(() => {
        if (center) map.setView(center, zoom);
    }, [center, zoom, map]);
    return null;
}

export default function FleetManager() {
    const { isDark } = useTheme(); // Use theme state
    const [tankerPos, setTankerPos] = useState(defaultCenter);
    const [fleet, setFleet] = useState([
        { id: 'T-102', pos: [18.5304, 73.8467], status: 'Idle', load: '85%', color: '#f97316' },
        { id: 'T-105', pos: [18.5104, 73.8667], status: 'Active', load: '40%', color: '#3b82f6' },
        { id: 'T-201', pos: [18.5404, 73.8367], status: 'Active', load: '10%', color: '#a855f7' }
    ]);
    const [mapCenter, setMapCenter] = useState(defaultCenter);
    const [orders, setOrders] = useState([]);
    const [routePath, setRoutePath] = useState([]);
    const [isOptimizing, setIsOptimizing] = useState(false);
    const [optimizationData, setOptimizationData] = useState(null);
    const [locationLoaded, setLocationLoaded] = useState(false);

    const [simState, setSimState] = useState(SIM_STATES.IDLE);
    const [simulationLog, setSimulationLog] = useState("System standby. Ready for AI optimization.");
    const [activeAlert, setActiveAlert] = useState(null);
    const [efficiency, setEfficiency] = useState(85);
    const [stats, setStats] = useState({ savedTime: 0, savedFuel: 0 });
    const [logHistory, setLogHistory] = useState([
        { time: getCurrentIST(), msg: 'AI Engine Initialized. Waiting for fleet commands...' }
    ]);
    const [userHeading, setUserHeading] = useState(45); // Simulated heading
    const [arrivalPath, setArrivalPath] = useState([]);
    const [isTrackTankerActive, setIsTrackTankerActive] = useState(false);
    
    // Global Search State
    const [searchVal, setSearchVal] = useState('');
    const [isLocating, setIsLocating] = useState(false);
    const [localDemandZones, setLocalDemandZones] = useState(DEMAND_ZONES);

    // AI Assistant State
    const [aiOpen, setAiOpen] = useState(false);
    const [chatHistory, setChatHistory] = useState([
        { role: 'ai', text: 'Welcome! I am your AI Logistics Assistant. How can I help you optimize your fleet today?' }
    ]);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [userInput, setUserInput] = useState('');

    useEffect(() => {
        if (simulationLog) {
            setLogHistory(prev => [{ time: getCurrentIST(), msg: simulationLog }, ...prev]);
        }
    }, [simulationLog]);

    // Unified Relocation Engine
    const relocateFleet = (coords) => {
        setMapCenter(coords);
        setTankerPos(coords);
        setRoutePath([]);
        setArrivalPath([]);
        setSimState(SIM_STATES.IDLE);
        setSimulationLog(`AI: Fleet redeployed to new coordinates: ${coords[0].toFixed(2)}, ${coords[1].toFixed(2)}`);

        // Regenerate Mock Orders around new center
        const newOrders = [
            { id: 1, name: "Customer Alpha", pos: [coords[0] + 0.015, coords[1] + 0.02], status: "Pending", fuel: "500L Petrol" },
            { id: 2, name: "Customer Beta", pos: [coords[0] + 0.03, coords[1] - 0.03], status: "Pending", fuel: "300L Diesel" },
            { id: 3, name: "Customer Gamma", pos: [coords[0] - 0.02, coords[1] - 0.025], status: "Pending", fuel: "1000L Petrol" },
            { id: 4, name: "Customer Delta", pos: [coords[0] - 0.035, coords[1] + 0.01], status: "Pending", fuel: "400L Diesel" },
        ];
        setOrders(newOrders);

        // Regenerate Demand Zones
        const newZones = [
            { pos: [coords[0], coords[1]], name: "Central Hub", strength: 0.8 },
            { pos: [coords[0] + 0.02, coords[1] - 0.01], name: "West Node", strength: 0.6 },
            { pos: [coords[0] - 0.01, coords[1] + 0.015], name: "East Hub", strength: 0.4 }
        ];
        setLocalDemandZones(newZones);

        // Update Fleet Positions
        setFleet([
            { id: 'T-102', pos: [coords[0] + 0.01, coords[1] - 0.01], status: 'Idle', load: '85%', color: '#f97316' },
            { id: 'T-105', pos: [coords[0] - 0.01, coords[1] + 0.01], status: 'Active', load: '40%', color: '#3b82f6' },
            { id: 'T-201', pos: [coords[0] + 0.02, coords[1] + 0.02], status: 'Active', load: '10%', color: '#a855f7' }
        ]);
    };

    // Global City Search
    const handleCitySearch = async (e) => {
        if (e) e.preventDefault();
        if (!searchVal.trim()) return;

        setIsLocating(true);
        setSimulationLog(`Search: Contacting Global Geocoding API for "${searchVal}"...`);
        
        try {
            const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchVal)}`);
            const data = await res.json();
            
            if (data && data.length > 0) {
                const { lat, lon } = data[0];
                const newCoords = [parseFloat(lat), parseFloat(lon)];
                relocateFleet(newCoords);
                setSearchVal('');
            } else {
                setSimulationLog("Error: City not found. Please check the name.");
            }
        } catch (err) {
            console.error("Search failed:", err);
            setSimulationLog("Error: Geocoding service unavailable.");
        } finally {
            setIsLocating(false);
        }
    };

    // Initial Geolocation
    useEffect(() => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                (pos) => relocateFleet([pos.coords.latitude, pos.coords.longitude]),
                (err) => {
                    console.warn("Geolocation denied, using simulation defaults.");
                    relocateFleet(defaultCenter);
                }
            );
        } else {
            relocateFleet(defaultCenter);
        }
    }, []);

    // AI Optimization Logic
    const handleOptimize = async () => {
        setIsOptimizing(true);
        setRoutePath([]);

        const points = [
            [tankerPos[1], tankerPos[0]],
            ...orders.map(o => [o.pos[1], o.pos[0]])
        ];

        try {
            const response = await fetch('/api/routing/optimize', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ coordinates: points })
            });

            const data = await response.json();

            if (data.features && data.features.length > 0) {
                const leafletPath = data.features[0].geometry.coordinates.map(c => [c[1], c[0]]);
                setRoutePath(leafletPath);
                setOptimizationData(data.features[0].properties.summary || { distance: 12500, duration: 1800 });
                setTimeout(() => setIsOptimizing(false), 800);
            } else {
                throw new Error("No route found");
            }
        } catch (err) {
            console.error("Route Optimization Failed:", err);
            const fallbackPath = [tankerPos, ...orders.map(o => o.pos)];
            setRoutePath(fallbackPath);
            setOptimizationData({ distance: 15400, duration: 2400 });
            setTimeout(() => setIsOptimizing(false), 1500);
        }
    };

    // AI Analysis Logic
    const handleAIAnalyze = async (msg = null) => {
        const query = msg || userInput || "Analyze the current setup";
        if (!query.trim()) return;

        setIsAnalyzing(true);
        setAiOpen(true);
        setChatHistory(prev => [...prev, { role: 'user', text: query }]);
        setUserInput('');

        try {
            const response = await fetch('/api/ai/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    context: { tankerPos, orders },
                    message: query
                })
            });
            const data = await response.json();
            const aiText = data.choices[0].message.content;
            setChatHistory(prev => [...prev, { role: 'ai', text: aiText }]);
        } catch (err) {
            console.error("AI Analysis Failed:", err);
            
            // SIMULATED INTELLIGENCE FALLBACK
            setTimeout(() => {
                const mockResponses = [
                    "Based on current traffic in Hinjewadi, I recommend rerouting T-105 via the Western Bypass to save 12 minutes.",
                    "Fleet efficiency is at 92%. We have a demand surge predicted in Viman Nagar; suggesting T-102 move to standby there.",
                    "Analyzing 4 active nodes. Cluster B has 15% lower stock than safety threshold. Priority delivery advised.",
                    "Weather sensors indicate rain in 30 mins. Recommending all tankers reduce speed by 10% on slippery curves.",
                    "T-201 load is at 10%. Optimal path for refill is the Nigdi terminal, current wait time: 4 mins."
                ];
                const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];
                
                setChatHistory(prev => [...prev, { role: 'assistant', text: randomResponse }]);
            }, 1000);

        } finally {
            setIsAnalyzing(false);
        }
    };

    // AI Simulation Trigger logic
    const runSimulation = () => {
        setSimState(SIM_STATES.ANALYZING);
        setSimulationLog("AI Engine: Decoding demand patterns across the city...");
        setStats({ savedTime: 0, savedFuel: 0 });
        setEfficiency(70);
        
        setTimeout(() => {
            setSimState(SIM_STATES.ASSIGNING);
            setSimulationLog("Success: Assigned Tanker T-102 to Viman Nagar Sector 4.");
            setFleet(prev => prev.map(t => t.id === 'T-102' ? { ...t, status: 'In Transit' } : t));
        }, 3000);

        setTimeout(() => {
            setSimState(SIM_STATES.OPTIMIZING);
            setSimulationLog("Optimization: Calculating shortest path avoiding highway congestion.");
            setEfficiency(92);
            setStats({ savedTime: 12, savedFuel: 2.3 });
        }, 7000);

        setTimeout(() => {
            setSimState(SIM_STATES.TRAFFIC_ALERT);
            setSimulationLog("Warning: High traffic detected on Pashan Road. Recalculating...");
            setActiveAlert({ type: 'Traffic', msg: 'Severe congestion near Pashan' });
        }, 12000);

        setTimeout(() => {
            setSimState(SIM_STATES.REROUTING);
            setSimulationLog("Rerouting: Switching T-102 to Baner-HighStreet bypass.");
            setStats(prev => ({ ...prev, savedTime: prev.savedTime + 5 }));
        }, 16000);

        setTimeout(() => {
            setSimState(SIM_STATES.COMPLETED);
            setSimulationLog("Mission Complete: All routes optimized. Efficiency maximized.");
            setActiveAlert(null);
        }, 25000);
    };

    // Track Arrival Path to Nearest Tanker
    const handleTrackArrival = async () => {
        setIsTrackTankerActive(true);
        setSimulationLog("AI: Calculating express arrival path from your location...");
        
        // Target Tanker T-102
        const targetTanker = fleet.find(t => t.id === 'T-102');
        if (!targetTanker) return;

        const points = [
            [tankerPos[1], tankerPos[0]], // User current location
            [targetTanker.pos[1], targetTanker.pos[0]] // Tanker location
        ];

        try {
            const response = await fetch('/api/routing/optimize', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ coordinates: points })
            });
            const data = await response.json();
            if (data.features && data.features.length > 0) {
                const path = data.features[0].geometry.coordinates.map(c => [c[1], c[0]]);
                setArrivalPath(path);
                setSimulationLog("Success: Optimized arrival path identified. ETA: 8 mins.");
            }
        } catch (err) {
            console.error("Tracking Failed:", err);
            setArrivalPath([tankerPos, targetTanker.pos]);
        } finally {
            setTimeout(() => setIsTrackTankerActive(false), 2000);
        }
    };

    // Helper: why this route component
    const ExplainableAIView = () => (
        <Reveal direction="up" delay={0.4} className="mt-8 border-t border-slate-200 dark:border-slate-800/60 pt-6">
            <div className="flex items-center space-x-2 mb-4">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-950 dark:text-slate-400">Logic Reasoning</h4>
            </div>
            <div className="bg-orange-500/5 dark:bg-orange-500/[0.02] border border-orange-500/10 dark:border-orange-500/20 rounded-[2rem] p-5 relative overflow-hidden">
                <AnimatePresence mode="wait">
                    <motion.p 
                        key={simState}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-[11px] text-slate-950 dark:text-slate-300 leading-relaxed font-black italic relative z-10"
                    >
                        {simState === SIM_STATES.IDLE && "Ready for deployment. AI will prioritize low-fuel tankers and high-demand zones."}
                        {simState === SIM_STATES.ANALYZING && "Scanning 24 live data points including traffic sensors and fuel hub levels."}
                        {simState === SIM_STATES.ASSIGNING && "Selecting T-102 due to its 85% load capacity and 2.4km proximity to priority hub."}
                        {simState === SIM_STATES.OPTIMIZING && "Route selected minimizes left turns to reduce idle time and fuel consumption."}
                        {simState === SIM_STATES.TRAFFIC_ALERT && "Sensors detected unexpected bottleneck. Fallback route activated."}
                        {simState === SIM_STATES.REROUTING && "Switching to bypass. Total estimated saving increased by 5 minutes."}
                        {simState === SIM_STATES.COMPLETED && "All objectives secured. Fleet distribution balanced for next 4 hours."}
                    </motion.p>
                </AnimatePresence>
            </div>
        </Reveal>
    );

    // Helper: AI Scanning Overlay for the map
    const AIScanningMapOverlay = () => {
        const showScanner = isOptimizing || [SIM_STATES.ANALYZING, SIM_STATES.OPTIMIZING, SIM_STATES.REROUTING].includes(simState);
        
        return (
            <AnimatePresence>
                {showScanner && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-[1000] flex items-center justify-center pointer-events-none"
                    >
                        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]" />
                        <div className="relative flex items-center justify-center">
                            <motion.div 
                                animate={{ rotate: 360, scale: [1, 1.05, 1] }}
                                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                                className="w-[400px] h-[400px] border border-orange-500/10 rounded-full"
                            />
                            <motion.div 
                                animate={{ rotate: -360, scale: [1, 1.1, 1] }}
                                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                                className="absolute w-[300px] h-[300px] border border-blue-500/10 rounded-full shadow-[0_0_50px_rgba(59,130,246,0.05)]"
                            />
                            <motion.div 
                                animate={{ y: [-200, 200, -200], opacity: [0.3, 0.6, 0.3] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-orange-500 to-transparent shadow-[0_0_25px_rgba(249,115,22,1)] w-full max-w-[500px]"
                            />
                            <motion.div 
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                className="absolute -bottom-24 bg-slate-950/90 border border-orange-500/40 px-8 py-4 rounded-[2rem] flex items-center space-x-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl"
                            >
                                <div className="relative">
                                    <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center">
                                        <Cpu className="w-5 h-5 text-orange-500 animate-pulse" />
                                    </div>
                                    <div className="absolute -inset-1 border border-orange-500/30 rounded-full animate-ping" />
                                </div>
                                <div className="flex flex-col text-left">
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-500 whitespace-nowrap">Neural Compute Active</span>
                                    <span className="text-[8px] text-slate-200 font-bold uppercase tracking-widest leading-none mt-1">Refining 10,000+ Permutations</span>
                                </div>
                            </motion.div>
                        </div>
                        <div className="absolute top-10 left-10 w-8 h-8 border-t-2 border-l-2 border-orange-500/50" />
                        <div className="absolute top-10 right-10 w-8 h-8 border-t-2 border-r-2 border-orange-500/50" />
                        <div className="absolute bottom-10 left-10 w-8 h-8 border-b-2 border-l-2 border-orange-500/50" />
                        <div className="absolute bottom-10 right-10 w-8 h-8 border-b-2 border-r-2 border-orange-500/50" />
                    </motion.div>
                )}
            </AnimatePresence>
        );
    };

    return (
        <PageTransition>
            <div className="flex flex-col lg:flex-row h-[calc(100vh-130px)] mt-[130px] min-h-[700px] overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-500">
                <aside className="w-full lg:w-[450px] flex-shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-950/40 backdrop-blur-[40px] p-8 flex flex-col overflow-y-auto space-y-8 z-10 shadow-[20px_0_40px_rgba(0,0,0,0.05)]">
                    <Reveal direction="down">
                        <div className="flex items-center space-x-3 mb-2">
                             <div className="p-2.5 bg-orange-500/10 dark:bg-orange-500/20 rounded-xl border border-orange-500/20">
                                <Zap className="w-5 h-5 text-orange-500 fill-current" />
                             </div>
                             <span className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-500">Logistics Neural Hub</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <h1 className="text-5xl font-black text-slate-900 dark:text-white leading-none tracking-tighter">FLEET<span className="text-orange-500 text-3xl ml-1">AI</span></h1>
                            <Magnetic strength={0.4}>
                                <button 
                                    onClick={() => setAiOpen(!aiOpen)}
                                    className={`w-12 h-12 rounded-[1.2rem] transition-all flex items-center justify-center shadow-lg active:scale-90 ${aiOpen ? 'bg-orange-500 text-white shadow-orange-500/50' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-orange-500 hover:text-white hover:shadow-orange-500/30 border border-slate-200 dark:border-slate-700'}`}
                                >
                                    <Cpu className="w-6 h-6" />
                                </button>
                            </Magnetic>
                        </div>
                    </Reveal>

                    <Reveal direction="right" delay={0.1}>
                        <div className="bg-slate-950 border border-slate-800 rounded-[2rem] p-6 shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50"></div>
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center space-x-2">
                                    <div className={`w-1.5 h-1.5 rounded-full ${simState === SIM_STATES.IDLE ? 'bg-slate-700' : 'bg-green-500 animate-pulse'}`} />
                                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-100">Tactical Feed</span>
                                </div>
                                <span className="text-[8px] font-black text-slate-100 uppercase">Ver 4.0.2</span>
                            </div>
                            <div className="h-32 overflow-y-auto space-y-3 pr-2 custom-scrollbar font-mono text-[10px]">
                                <AnimatePresence mode="popLayout">
                                    {logHistory.map((log, idx) => (
                                        <motion.div 
                                            key={idx + log.msg}
                                            initial={{ opacity: 0, x: -5 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className={`${idx === 0 ? 'text-orange-500' : 'text-slate-300'} flex items-start space-x-2`}
                                        >
                                            <span className="opacity-40 italic shrink-0">{log.time}</span>
                                            <p className="font-bold leading-relaxed">{idx === 0 ? `> ${log.msg}` : log.msg}</p>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </div>
                    </Reveal>

                    <div className="grid grid-cols-2 gap-4">
                        <Reveal direction="up" delay={0.1} className="bg-white/50 dark:bg-slate-800/20 border border-slate-200/50 dark:border-slate-700/30 p-5 rounded-[1.5rem] relative overflow-hidden group hover:scale-[1.02] transition-transform">
                            <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Truck className="w-12 h-12" />
                            </div>
                            <p className="text-slate-900 dark:text-slate-400 text-[9px] font-black uppercase tracking-[0.2em]">Active Assets</p>
                            <h3 className="text-3xl font-black text-slate-900 dark:text-white mt-1">12</h3>
                            <div className="flex items-center space-x-1 mt-2">
                                <span className="w-1 h-1 rounded-full bg-green-500"></span>
                                <span className="text-[8px] text-green-500 font-bold uppercase">Online Now</span>
                            </div>
                        </Reveal>
                        <Reveal direction="up" delay={0.2} className="bg-white/50 dark:bg-slate-800/20 border border-slate-200/50 dark:border-slate-700/30 p-5 rounded-[1.5rem] relative overflow-hidden group hover:scale-[1.02] transition-transform">
                             <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity">
                                <BarChart3 className="w-12 h-12" />
                            </div>
                            <p className="text-slate-900 dark:text-slate-400 text-[9px] font-black uppercase tracking-[0.2em]">Pending Nodes</p>
                            <h3 className="text-3xl font-black text-slate-900 dark:text-white mt-1">{orders.length}</h3>
                             <div className="flex items-center space-x-1 mt-2">
                                <span className="w-1 h-1 rounded-full bg-orange-500 animate-pulse"></span>
                                <span className="text-[8px] text-orange-500 font-bold uppercase">Priority Queued</span>
                             </div>
                        </Reveal>
                    </div>

                    <Reveal direction="up" delay={0.3}>
                        <Magnetic strength={0.2}>
                            <button 
                                onClick={() => handleAIAnalyze("Analyze the current status and suggest the best next move.")}
                                className="w-full p-5 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex flex-col items-start hover:bg-blue-500/20 transition-all group"
                            >
                                <div className="flex items-center space-x-2 text-blue-500 dark:text-blue-400 mb-1.5">
                                    <Zap className="w-4 h-4 fill-current group-hover:animate-bounce" />
                                    <span className="text-[10px] font-bold uppercase tracking-widest">Get Route Advice</span>
                                </div>
                                <p className="text-[10px] text-blue-700 dark:text-blue-300 text-left">Get suggestions on delivery priority and route efficiency.</p>
                            </button>
                        </Magnetic>
                    </Reveal>

                    <div className="bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 p-6 md:p-8 rounded-3xl shadow-lg dark:shadow-2xl relative transition-all group">
                        <div className="absolute -top-4 -right-4 p-4 opacity-[0.02] dark:opacity-[0.05] group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                            <Navigation className="w-24 h-24 text-slate-900 dark:text-white" />
                        </div>
                        
                        <div className="relative z-10 space-y-6">
                            <div className="flex items-center justify-between">
                                <h4 className="text-slate-900 dark:text-white font-bold text-base flex items-center">
                                    <Zap className="w-4 h-4 text-orange-500 mr-2 fill-current" />
                                    Route Optimizer
                                </h4>
                                <div className="flex items-center space-x-1.5 bg-green-500/10 border border-green-500/20 px-2.5 py-1 rounded-full">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                    <span className="text-green-600 dark:text-green-400 font-bold text-[10px] uppercase tracking-wider">Optimized</span>
                                </div>
                            </div>
                            
                            <div className="space-y-3">
                                <div className="flex items-center justify-between text-[11px]">
                                    <span className="text-slate-900 dark:text-slate-300 font-bold tracking-tight">System Optimization</span>
                                    <span className="text-orange-500 font-black">{efficiency}%</span>
                                </div>
                                <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-700/50 rounded-full p-0.5 border border-slate-200 dark:border-slate-700/30 overflow-hidden">
                                    <motion.div 
                                        initial={{ width: 0 }}
                                        animate={{ width: `${efficiency}%` }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                        className="h-full bg-gradient-to-r from-orange-600 to-orange-400 rounded-full shadow-[0_0_15px_rgba(249,115,22,0.4)]"
                                    />
                                </div>
                            </div>
                            
                            <div className="pt-2">
                                <Magnetic strength={0.3}>
                                    <button 
                                        onClick={runSimulation}
                                        disabled={simState !== SIM_STATES.IDLE}
                                        className={`w-full py-4 px-6 rounded-2xl font-black text-[11px] uppercase tracking-[0.15em] transition-all shadow-xl flex items-center justify-center space-x-3
                                                ? 'bg-slate-100 dark:bg-slate-700 text-slate-400 cursor-not-allowed' 
                                                : 'bg-orange-500 text-white hover:bg-orange-400 active:scale-[0.95] shadow-orange-500/20 shadow-[0_0_30px_rgba(249,115,22,0.4)]'}
                                        `}
                                    >
                                        {simState !== SIM_STATES.IDLE ? (
                                            <>
                                                <div className="w-4 h-4 border-2 border-slate-300 border-t-orange-500 rounded-full animate-spin" />
                                                <span>AI Thinking...</span>
                                            </>
                                        ) : (
                                            <>
                                                <Activity className="w-4 h-4" />
                                                <span>Run AI Simulation</span>
                                            </>
                                        )}
                                    </button>
                                </Magnetic>
                            </div>

                            <div className="pt-2 mt-2 border-t border-slate-100 dark:border-slate-800/50 pt-4">
                                <Magnetic strength={0.3}>
                                    <button 
                                        onClick={handleTrackArrival}
                                        disabled={isTrackTankerActive}
                                        className={`w-full py-3 px-6 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center space-x-3
                                            ${isTrackTankerActive
                                                ? 'bg-slate-100 dark:bg-slate-700 text-slate-400' 
                                                : 'bg-blue-500/10 text-blue-500 hover:bg-blue-500 hover:text-white hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] border border-blue-500/20'}
                                        `}
                                    >
                                        <Navigation className="w-3.5 h-3.5" />
                                        <span>Track Arrival Path</span>
                                    </button>
                                </Magnetic>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 dark:text-slate-500 ml-1">Live Efficiency Insights</p>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white dark:bg-slate-800/30 border border-slate-200 dark:border-slate-800 p-5 rounded-3xl shadow-sm dark:shadow-none transition-all group hover:border-orange-500/30">
                                <div className="flex items-center space-x-2 text-slate-400 mb-2">
                                    <Clock className="w-3.5 h-3.5 text-blue-500" />
                                    <span className="text-[10px] font-black uppercase tracking-widest leading-none">Time Saved</span>
                                </div>
                                <div className="flex items-baseline space-x-1">
                                    <motion.p 
                                        animate={{ scale: [1, 1.1, 1] }}
                                        transition={{ duration: 0.5 }}
                                        key={stats.savedTime}
                                        className="text-2xl font-black text-slate-900 dark:text-white"
                                    >
                                        {stats.savedTime}
                                    </motion.p>
                                    <span className="text-xs font-bold text-slate-500">mins</span>
                                </div>
                            </div>
                            <div className="bg-white dark:bg-slate-800/30 border border-slate-200 dark:border-slate-800 p-5 rounded-3xl shadow-sm dark:shadow-none transition-all group hover:border-orange-500/30">
                                <div className="flex items-center space-x-2 text-slate-400 mb-2">
                                    <Zap className="w-3.5 h-3.5 text-orange-500" />
                                    <span className="text-[10px] font-black uppercase tracking-widest leading-none">Fuel Saved</span>
                                </div>
                                <div className="flex items-baseline space-x-1">
                                    <motion.p 
                                        animate={{ scale: [1, 1.1, 1] }}
                                        transition={{ duration: 0.5 }}
                                        key={stats.savedFuel}
                                        className="text-2xl font-black text-slate-900 dark:text-white"
                                    >
                                        {stats.savedFuel}
                                    </motion.p>
                                    <span className="text-xs font-bold text-slate-500">L</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <ExplainableAIView />
                </aside>

                <main className="flex-1 relative">
                    <div className="absolute top-8 left-1/2 -translate-x-1/2 z-[2000] w-full max-w-[500px] px-6">
                        <Reveal direction="down" delay={0.2}>
                            <form 
                                onSubmit={handleCitySearch}
                                className="group relative flex items-center bg-white/20 dark:bg-slate-900/60 backdrop-blur-[40px] border border-white/30 dark:border-slate-800/80 p-2 rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.4)] hover:border-orange-500/50 transition-all duration-500"
                            >
                                <div className="pl-5 pr-2">
                                    <Globe className={`w-5 h-5 transition-all duration-500 ${isLocating ? 'text-orange-500 animate-spin' : 'text-slate-500 group-hover:text-orange-500 group-hover:scale-110'}`} />
                                </div>
                                <input 
                                    type="text"
                                    value={searchVal}
                                    onChange={(e) => setSearchVal(e.target.value)}
                                    placeholder="Deploy Fleet Coordination (Global Search)..."
                                    className="flex-1 bg-transparent border-none outline-none text-xs py-4 text-slate-900 dark:text-white placeholder:text-slate-500 font-extrabold uppercase tracking-widest"
                                />
                                <Magnetic strength={0.4}>
                                    <button 
                                        type="submit"
                                        disabled={isLocating}
                                        className="bg-orange-500 hover:bg-orange-600 text-white w-12 h-12 rounded-full shadow-lg shadow-orange-500/30 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center shrink-0"
                                    >
                                        {isLocating ? (
                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        ) : (
                                            <ChevronRight className="w-6 h-6" />
                                        )}
                                    </button>
                                </Magnetic>
                            </form>
                        </Reveal>
                    </div>

                    <MapContainer 
                        center={mapCenter} 
                        zoom={13} 
                        style={{ height: '100%', width: '100%' }}
                        zoomControl={false}
                    >
                        <AIScanningMapOverlay />
                        <TileLayer
                            url={isDark 
                                ? "https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png"
                                : "https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png"
                            }
                            attribution='&copy; <a href="https://stadiamaps.com/">Stadia Maps</a>'
                        />

                        {DEMAND_ZONES.map((zone, i) => (
                            <Circle 
                                key={i}
                                center={zone.pos}
                                radius={600}
                                pathOptions={{ 
                                    color: '#f97316', 
                                    fillColor: '#f97316', 
                                    fillOpacity: simState === SIM_STATES.ANALYZING ? 0.3 : 0.1,
                                    weight: 1
                                }}
                            >
                                <Popup>
                                    <div className="p-1">
                                        <p className="font-black text-[10px] uppercase tracking-widest text-orange-500">Demand Zone</p>
                                        <p className="font-bold text-sm">{zone.name}</p>
                                        <p className="text-[10px] text-slate-500">Priority: {zone.strength * 100}%</p>
                                    </div>
                                </Popup>
                            </Circle>
                        ))}

                        {fleet.map(tanker => (
                            <Marker key={tanker.id} position={tanker.pos} icon={tankerIcon}>
                                <Popup>
                                    <div className="p-2 min-w-[120px]">
                                        <div className="flex items-center space-x-2 mb-2">
                                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                            <p className="font-black text-xs uppercase tracking-widest">Tanker {tanker.id}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-[10px] flex justify-between"><span>Status:</span> <span className="font-bold text-orange-500">{tanker.status}</span></p>
                                            <p className="text-[10px] flex justify-between"><span>Load:</span> <span className="font-bold text-blue-500">{tanker.load}</span></p>
                                        </div>
                                    </div>
                                </Popup>
                            </Marker>
                        ))}

                        {arrivalPath.length > 0 && (
                            <Polyline 
                                positions={arrivalPath} 
                                pathOptions={{ 
                                    color: '#3b82f6', 
                                    weight: 6, 
                                    opacity: 0.6,
                                    lineJoin: 'round',
                                    dashArray: '1, 12'
                                }} 
                            />
                        )}

                        <Marker position={tankerPos} icon={createDirectionalIcon(userHeading, isDark)}>
                            <Popup>
                                <div className="p-1">
                                    <p className="font-bold">Your Location</p>
                                    <p className="text-[10px] text-slate-500">Direction: {userHeading}°</p>
                                    <button 
                                        onClick={() => setUserHeading((userHeading + 45) % 360)}
                                        className="mt-2 text-[8px] bg-slate-100 px-2 py-1 rounded-md"
                                    >Rotate Simulator</button>
                                </div>
                            </Popup>
                        </Marker>

                        {orders.map(order => (
                            <Marker key={order.id} position={order.pos} icon={userIcon}>
                                <Popup>
                                    <div className="p-1">
                                        <p className="font-bold">{order.name}</p>
                                        <p className="text-xs">{order.fuel}</p>
                                        <p className="text-xs text-orange-500 font-bold">{order.status}</p>
                                    </div>
                                </Popup>
                            </Marker>
                        ))}

                        {routePath.length > 0 && (
                            <Polyline 
                                positions={routePath} 
                                pathOptions={{ 
                                    color: '#f97316', 
                                    weight: 4, 
                                    opacity: 0.8,
                                    dashArray: '10, 10'
                                }} 
                            />
                        )}

                        <MapViewUpdater center={mapCenter} zoom={13} />
                    </MapContainer>

                    <AnimatePresence>
                        {activeAlert && (
                            <motion.div 
                                initial={{ x: 300, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                exit={{ x: 300, opacity: 0 }}
                                className="absolute top-24 right-6 z-[2000] w-72"
                            >
                                <div className="bg-red-500 text-white p-4 rounded-2xl shadow-2xl flex items-start space-x-3 border border-red-400">
                                    <div className="p-2 bg-white/20 rounded-lg">
                                        <AlertTriangle className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="text-xs font-black uppercase tracking-widest">{activeAlert.type} Alert</h4>
                                        <p className="text-[11px] font-medium opacity-90 leading-tight mt-1">{activeAlert.msg}</p>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                    <AnimatePresence>
                        {aiOpen && (
                            <motion.div 
                                initial={{ x: '100%' }}
                                animate={{ x: 0 }}
                                exit={{ x: '100%' }}
                                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                                className="absolute top-0 right-0 w-full md:w-[450px] h-full bg-white/95 dark:bg-slate-950/95 backdrop-blur-[50px] shadow-[-20px_0_60px_rgba(0,0,0,0.4)] z-[3000] border-l border-white/20 dark:border-slate-800 flex flex-col"
                            >
                                <div className="p-8 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-12 h-12 rounded-2xl bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/20">
                                            <Zap className="text-white w-6 h-6 fill-current" />
                                        </div>
                                        <div>
                                            <h3 className="text-slate-900 dark:text-white font-black text-lg tracking-tight">AI Navigator</h3>
                                            <p className="text-[10px] text-green-500 font-black uppercase tracking-[0.2em]">Quantum Logic Active</p>
                                        </div>
                                    </div>
                                    <button onClick={() => setAiOpen(false)} className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all">
                                        <ChevronRight size={20} />
                                    </button>
                                </div>
                                <div className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar">
                                    {chatHistory.map((msg, i) => (
                                        <motion.div 
                                            key={i}
                                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                        >
                                            <div className={`max-w-[90%] p-5 rounded-[1.8rem] text-sm font-bold leading-relaxed shadow-sm ${
                                                msg.role === 'user' 
                                                    ? 'bg-orange-500 text-white rounded-br-none shadow-orange-500/20' 
                                                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 rounded-bl-none border border-slate-200 dark:border-slate-800'
                                            }`}>
                                                {msg.text}
                                            </div>
                                        </motion.div>
                                    ))}
                                    {isAnalyzing && (
                                        <div className="flex justify-start">
                                            <div className="bg-slate-100 dark:bg-slate-800 p-5 rounded-3xl rounded-tl-none border border-slate-200 dark:border-slate-700 flex items-center space-x-3">
                                                 <div className="flex space-x-1">
                                                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce" />
                                                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                                                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                                                 </div>
                                                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Processing Route...</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="p-8 border-t border-slate-200 dark:border-slate-800 bg-slate-50/30 dark:bg-white/[0.02]">
                                    <div className="relative group">
                                        <input 
                                            value={userInput}
                                            onChange={(e) => setUserInput(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && handleAIAnalyze()}
                                            placeholder="Query fleet intelligence..."
                                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-6 py-5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-orange-500/50 shadow-inner font-bold placeholder:opacity-50"
                                        />
                                        <Magnetic strength={0.4}>
                                            <button 
                                                onClick={() => handleAIAnalyze()}
                                                disabled={isAnalyzing}
                                                className="absolute right-3 top-3 w-10 h-10 bg-orange-500 text-white rounded-xl shadow-lg shadow-orange-500/20 flex items-center justify-center disabled:opacity-50 hover:bg-orange-600 transition-all active:scale-95"
                                            >
                                                <Navigation className="w-5 h-5 rotate-90 fill-current" />
                                            </button>
                                        </Magnetic>
                                    </div>
                                    <p className="text-[9px] text-slate-500 mt-4 text-center font-black uppercase tracking-[0.3em] opacity-40">Tactical Neural Interface • v4.0</p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="absolute top-6 right-6 flex flex-col space-y-3 z-[1000]">
                        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-700 p-4 rounded-2xl shadow-xl transition-colors">
                            <h5 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Map Layers</h5>
                            <div className="space-y-2">
                                <div className="flex items-center space-x-2">
                                    <div className="w-3 h-3 rounded-full bg-orange-500" />
                                    <span className="text-xs text-slate-600 dark:text-slate-300">Optimized Path</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <div className="w-3 h-3 rounded-full bg-blue-500 dark:bg-blue-400" />
                                    <span className="text-xs text-slate-600 dark:text-slate-300">Live Traffic</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <div className="w-3 h-3 rounded-full bg-orange-500/30 border border-orange-500" />
                                    <span className="text-xs text-slate-600 dark:text-slate-300">Demand Heat</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </PageTransition>
    );
}
