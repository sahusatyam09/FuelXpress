import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    LayoutDashboard, Users, Package, Mail, LogOut,
    TrendingUp, Droplets, MapPin, ChevronRight, Activity, ShieldCheck, Briefcase, FileText
} from 'lucide-react';
import AnimatedBackground from '../components/AnimatedBackground';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import Reveal, { RevealGroup } from '../components/Reveal';
import { formatToIST } from '../utils/dateUtils';

export default function AdminDashboard() {
    const navigate = useNavigate();
    const { logout, user } = useAuth();
    const [activeSection, setActiveSection] = useState('Overview');
    const [searchTerm, setSearchTerm] = useState('');
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    const sidebarGroups = [
        {
            group: 'GENERAL',
            links: [{ icon: LayoutDashboard, label: 'Overview' }]
        },
        {
            group: 'MANAGEMENT',
            links: [
                { icon: Package, label: 'Live Orders' },
                { icon: Users, label: 'Users & Fleets' },
                { icon: Briefcase, label: 'Job Applications' }
            ]
        },
        {
            group: 'COMMUNICATIONS',
            links: [{ icon: Mail, label: 'Support Inbox' }]
        }
    ];

    useEffect(() => {
        const fetchAdminStats = async () => {
            try {
                const res = await fetch('/api/admin/stats', {
                    headers: { 'x-admin-email': user?.email }
                });
                const data = await res.json();
                if (data.success) setStats(data.data);
                else navigate('/dashboard');
            } catch (err) {
                console.error("Failed to load admin stats", err);
            } finally {
                setLoading(false);
            }
        };
        if (user) fetchAdminStats();
    }, [user, navigate]);

    // Filtering Logic
    const filteredOrders = stats?.detailed.recentOrders.filter(o =>
        o._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        o.userId?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        o.status?.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

    const filteredUsers = stats?.detailed.recentUsers.filter(u =>
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

    const statsCards = stats ? [
        { label: 'Gross Revenue', value: `₹${stats.metrics.totalRevenue.toLocaleString()}`, icon: TrendingUp, color: 'text-green-400', bg: 'bg-green-500/10' },
        { label: 'Fuel Volume', value: `${stats.metrics.totalFuelVolume}L`, icon: Droplets, color: 'text-orange-400', bg: 'bg-orange-500/10' },
        { label: 'Total Orders', value: stats.metrics.totalOrders, icon: Package, color: 'text-blue-400', bg: 'bg-blue-500/10' },
        { label: 'Active Users', value: stats.metrics.totalUsers, icon: Users, color: 'text-purple-400', bg: 'bg-purple-500/10' }
    ] : [];

    return (
        <PageTransition>
            <div className="min-h-screen bg-slate-950 text-white font-sans relative flex overflow-hidden">
                <AnimatedBackground />

                {/* ── SIDEBAR ── */}
                <aside className="w-72 flex-shrink-0 border-r border-slate-800/80 bg-slate-950/80 backdrop-blur-2xl flex flex-col p-6 fixed h-full z-20">
                    <Reveal direction="down" delay={0.1}>
                        <div className="flex items-center space-x-3 mb-10 px-2 group">
                            <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center rotate-12 shadow-lg shadow-red-600/30">
                                <ShieldCheck className="text-white w-6 h-6 -rotate-12" />
                            </div>
                            <span className="text-xl font-black tracking-tighter">
                                Admin<span className="text-red-500">Center</span>
                            </span>
                        </div>
                    </Reveal>

                    <div className="flex-1 space-y-8 overflow-y-auto no-scrollbar">
                        {sidebarGroups.map((group, gIdx) => (
                            <div key={gIdx} className="space-y-2">
                                <p className="px-4 text-[11px] font-black text-white uppercase tracking-[0.25em]">{group.group}</p>
                                <RevealGroup stagger={0.05} direction="right" className="space-y-1">
                                    {group.links.map((link, lIdx) => {
                                        const isActive = activeSection === link.label;
                                        return (
                                            <button
                                                key={lIdx}
                                                onClick={() => {
                                                    setActiveSection(link.label);
                                                    setSearchTerm('');
                                                }}
                                                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all group active:scale-95 ${isActive
                                                    ? 'bg-red-500/10 text-red-500 border border-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.1)]'
                                                    : 'text-white hover:bg-red-500 hover:text-white hover:shadow-[0_0_15px_rgba(239,68,68,0.3)]'
                                                    }`}
                                            >
                                                <div className="flex items-center space-x-3">
                                                    <link.icon size={18} />
                                                    <span className={`text-sm ${isActive ? 'font-black' : 'font-bold'}`}>{link.label}</span>
                                                </div>
                                                {isActive && <div className="w-1.5 h-1.5 rounded-full bg-red-500" />}
                                            </button>
                                        );
                                    })}
                                </RevealGroup>
                            </div>
                        ))}
                    </div>

                    <div className="mt-auto pt-6 space-y-2">
                        <button onClick={() => navigate('/dashboard')} className="w-full flex items-center space-x-3 px-4 py-3 text-white hover:text-red-400 hover:bg-slate-900 rounded-xl transition-all">
                            <LayoutDashboard size={18} />
                            <span className="text-sm font-black uppercase tracking-widest leading-none">Exit Dashboard</span>
                        </button>
                        <button onClick={() => { logout(); navigate('/'); }} className="w-full flex items-center space-x-3 px-4 py-3 text-red-600 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all font-black uppercase tracking-widest text-xs">
                            <LogOut size={18} />
                            <span className="text-sm">Logout Admin</span>
                        </button>
                    </div>
                </aside>

                {/* ── MAIN CONTENT ── */}
                <main className="ml-72 flex-1 p-8 relative z-10 overflow-y-auto w-full">
                    <header className="flex justify-between items-end mb-10">
                        <div>
                            <h1 className="text-4xl font-black tracking-tight text-white mb-2">{activeSection}</h1>
                            <div className="flex items-center gap-3">
                                <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 bg-red-500/10 text-red-500 border border-red-500/20 rounded">Master Admin Only</span>
                                <span className="text-white text-xs font-mono font-black">{user?.email}</span>
                            </div>
                        </div>

                        {(activeSection === 'Live Orders' || activeSection === 'Users & Fleets') && (
                            <div className="relative w-72">
                                <Activity className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                <input
                                    type="text"
                                    placeholder={`Search ${activeSection}...`}
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:border-red-500/50 outline-none transition-all font-medium"
                                />
                            </div>
                        )}
                    </header>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeSection}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-8"
                        >
                            {loading ? (
                                <div className="flex flex-col items-center justify-center h-96 space-y-4">
                                    <div className="w-12 h-12 border-4 border-red-500 border-t-transparent rounded-full animate-spin" />
                                    <p className="text-white font-black uppercase tracking-widest text-xs">Fetching System Data...</p>
                                </div>
                            ) : (
                                <>
                                    {activeSection === 'Overview' && stats && (
                                        <div className="space-y-8">
                                            <div className="grid md:grid-cols-4 gap-5">
                                                {statsCards.map((card, i) => (
                                                    <div key={i} className="bg-slate-900/40 border border-slate-800 p-6 rounded-3xl relative overflow-hidden group">
                                                        <div className={`w-12 h-12 ${card.bg} rounded-2xl flex items-center justify-center ${card.color} mb-4 border border-white/5`}>
                                                            <card.icon size={22} />
                                                        </div>
                                                        <p className="text-slate-200 font-black text-xs uppercase tracking-widest mb-1">{card.label}</p>
                                                        <h3 className="text-3xl font-black text-white">{card.value}</h3>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="grid lg:grid-cols-2 gap-8">
                                                <div className="bg-slate-900/40 p-8 rounded-3xl border border-slate-800">
                                                    <div className="flex justify-between items-center mb-6">
                                                        <h3 className="font-black text-lg">System Health</h3>
                                                        <div className="flex items-center gap-1.5 px-3 py-1 bg-green-500/10 text-green-500 rounded-full text-[10px] font-black uppercase">
                                                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                                                            Server Operational
                                                        </div>
                                                    </div>
                                                    <div className="space-y-4">
                                                        <div className="flex justify-between text-sm font-black"><span className="text-slate-200">Database Load</span><span className="text-white">Low</span></div>
                                                        <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden"><div className="w-1/4 h-full bg-green-500" /></div>
                                                        <div className="flex justify-between text-sm font-black"><span className="text-slate-200">API Response</span><span className="text-white">124ms</span></div>
                                                        <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden"><div className="w-1/3 h-full bg-blue-500" /></div>
                                                    </div>
                                                </div>
                                                <div className="bg-red-500/5 p-8 rounded-3xl border border-red-500/20 flex flex-col justify-center text-center">
                                                    <ShieldCheck className="w-12 h-12 text-red-500 mx-auto mb-4" />
                                                    <h3 className="text-xl font-black mb-2">Master Admin Access</h3>
                                                    <p className="text-slate-100 text-sm font-black">You are currently in privileged session mode. All architectural deletions require master confirmation.</p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {activeSection === 'Live Orders' && stats && (
                                        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden">
                                            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                                                <h3 className="font-black text-white">Management Console / Orders</h3>
                                                <span className="text-slate-200 text-xs font-black uppercase tracking-wider">{filteredOrders.length} records found</span>
                                            </div>
                                            <div className="overflow-x-auto">
                                                <table className="w-full text-left">
                                                    <thead className="bg-slate-950/50 text-xs font-black uppercase text-slate-400">
                                                        <tr>
                                                            <th className="px-6 py-4">ID & Status</th>
                                                            <th className="px-6 py-4">Customer</th>
                                                            <th className="px-6 py-4">Order Details</th>
                                                            <th className="px-6 py-4 text-right">Value</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-slate-800/40">
                                                        {filteredOrders.map(order => (
                                                            <tr
                                                                key={order._id}
                                                                className="border-b border-slate-800/50 hover:bg-red-500/5 transition-all group cursor-default"
                                                            >
                                                                <td className="px-6 py-4">
                                                                    <div className="text-xs font-black text-white group-hover:text-red-500 transition-colors">#{order._id?.slice(-8).toUpperCase()}</div>
                                                                    <div className="text-[10px] text-slate-200 mt-1 uppercase tracking-widest">{formatToIST(order.createdAt)}</div>
                                                                </td>
                                                                <td className="px-6 py-4">
                                                                    <div className="text-sm font-black text-white group-hover:text-red-400 transition-colors">{order.userId?.name}</div>
                                                                    <div className="text-[10px] text-slate-100 font-black uppercase group-hover:text-red-300 transform group-hover:translate-x-1 transition-transform">{order.userId?.email}</div>
                                                                </td>
                                                                <td className="px-6 py-4 text-sm text-slate-300 font-medium">
                                                                    {order.fuelType} · {order.quantity}L
                                                                </td>
                                                                <td className="px-6 py-4 text-right">
                                                                    <div className="text-lg font-black text-orange-400">₹{order.totalPrice.toLocaleString()}</div>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    )}

                                    {activeSection === 'Users & Fleets' && stats && (
                                        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
                                            {filteredUsers.map(u => (
                                                <motion.div
                                                    key={u._id}
                                                    initial={{ opacity: 0, scale: 0.95 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    className="p-6 bg-slate-900/40 border border-slate-800 rounded-3xl hover:border-red-500/40 hover:shadow-[0_0_25px_rgba(239,68,68,0.1)] transition-all group cursor-default"
                                                >
                                                    <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-500 mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                                                        {u.name.charAt(0)}
                                                    </div>
                                                    <h4 className="font-black text-white truncate group-hover:text-red-400 transition-colors">{u.name}</h4>
                                                    <p className="text-xs text-slate-100 font-black truncate mb-4 group-hover:text-white transition-colors">{u.email}</p>
                                                    <div className="space-y-1 mb-4 group-hover:translate-x-1 transition-transform">
                                                        <div className="text-xs font-black text-slate-200 uppercase tracking-widest">Phone</div>
                                                        <div className="text-sm text-slate-200 font-black">{u.phone || 'N/A'}</div>
                                                    </div>
                                                    <div className="pt-4 border-t border-slate-800 flex justify-center gap-2">
                                                        <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-[10px] font-black uppercase rounded-lg transition-all">History</button>
                                                        <button className="px-4 py-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white text-[10px] font-black uppercase rounded-lg transition-all border border-red-500/20">Manage</button>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    )}

                                    {activeSection === 'Job Applications' && stats && (
                                        <div className="space-y-6">
                                            {stats.detailed.careerApps.map(app => (
                                                <div key={app._id} className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl relative overflow-hidden group">
                                                    <div className="absolute top-0 left-0 w-1 h-full bg-orange-500" />
                                                    <div className="flex justify-between items-start mb-6">
                                                        <div>
                                                            <h3 className="text-2xl font-black mb-1">{app.name}</h3>
                                                            <p className="text-orange-500 text-sm font-black uppercase tracking-widest">Applicant for: {app.role}</p>
                                                        </div>
                                                        <span className="px-4 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs font-black uppercase text-slate-300">{app.status}</span>
                                                    </div>
                                                    <div className="grid md:grid-cols-2 gap-8 mb-6">
                                                        <div className="space-y-4">
                                                            <div className="flex items-center gap-3 text-sm font-bold text-slate-300"><Mail className="w-4 h-4 text-orange-500" /> {app.email}</div>
                                                            <div className="flex items-center gap-3 text-sm font-bold text-slate-300"><Activity className="w-4 h-4 text-orange-500" /> {app.phone}</div>
                                                        </div>
                                                        <div className="p-4 bg-slate-950/50 rounded-2xl text-sm italic text-slate-400 border border-white/5">
                                                            "{app.coverLetter}"
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {activeSection === 'Support Inbox' && stats && (
                                        <div className="space-y-4">
                                            {stats.detailed.messages.map(msg => (
                                                <div key={msg._id} className="bg-slate-900/40 border border-slate-800 p-6 rounded-3xl flex items-start gap-6 group hover:border-blue-500/30 transition-all">
                                                    <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 border border-blue-500/20 flex-shrink-0">
                                                        <Mail size={22} />
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="flex justify-between items-start mb-2">
                                                            <h4 className="font-black text-lg">{msg.subject || 'Inquiry Request'}</h4>
                                                            <span className="text-xs font-black text-slate-400 uppercase">{formatToIST(msg.createdAt)}</span>
                                                        </div>
                                                        <p className="text-sm text-slate-300 font-bold mb-4">{msg.name} ({msg.email})</p>
                                                        <p className="text-sm font-medium text-slate-200 bg-slate-950/50 p-4 rounded-xl border border-white/5 italic">"{msg.message}"</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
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
