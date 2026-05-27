import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ShieldCheck, Database, Lock, Server } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageTransition from '../../components/PageTransition';
import AnimatedBackground from '../../components/AnimatedBackground';
import Reveal, { RevealGroup } from '../../components/Reveal';
import ServiceInquiryModal from '../../components/ServiceInquiryModal';

const Vault = () => {
    const navigate = useNavigate();
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <PageTransition>
            <div className="min-h-screen relative overflow-hidden bg-slate-50 dark:bg-slate-950">
                <AnimatedBackground />
                
                {/* Hero Section */}
                <div className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden">
                    <motion.div 
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="absolute inset-0 z-0"
                    >
                        <img 
                            src="/assets/fb_vault.png" 
                            alt="FuelXpress Vault" 
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-green-950/60 via-green-900/40 to-slate-950" />
                    </motion.div>

                    <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
                        <div className="max-w-7xl mx-auto text-left mb-8">
                            <button 
                                onClick={() => navigate('/')}
                                className="inline-flex items-center space-x-2 text-white/70 hover:text-white transition-colors group"
                            >
                                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                                <span className="font-bold uppercase tracking-widest text-xs">Back to Home</span>
                            </button>
                        </div>

                        <Reveal direction="down" delay={0.2}>
                            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 drop-shadow-2xl">
                                FuelXpress <span className="text-green-400">Vault</span>
                            </h1>
                        </Reveal>
                        <Reveal delay={0.4}>
                            <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto font-medium leading-relaxed">
                                Industrial-grade fuel management. Secure, smart, and scaleable storage for your corporate energy needs.
                            </p>
                        </Reveal>
                    </div>
                </div>

                {/* Content Section */}
                <section className="relative z-10 -mt-24 pb-24 px-6">
                    <div className="max-w-5xl mx-auto">
                        <RevealGroup stagger={0.1} direction="up" className="grid md:grid-cols-3 gap-6">
                            {[
                                { 
                                    icon: <Lock className="w-8 h-8 text-green-500" />, 
                                    title: "Encrypted Access", 
                                    desc: "Multi-factor authentication for fuel dispensation. Track precisely who fuels what and when." 
                                },
                                { 
                                    icon: <Server className="w-8 h-8 text-green-500" />, 
                                    title: "Cloud Monitoring", 
                                    desc: "Real-time volume tracking with AI alerts when fuel levels fall below your custom threshold." 
                                },
                                { 
                                    icon: <Database className="w-8 h-8 text-green-500" />, 
                                    title: "Bulk Storage", 
                                    desc: "High-capacity tanks designed for heavy industrial use, meeting all environmental safety standards." 
                                }
                            ].map((feature, i) => (
                                <div key={i} className="glass-card p-8 md:p-10 border-white/5 bg-white/40 dark:bg-slate-900/40 hover:scale-[1.02] transition-transform">
                                    <div className="w-16 h-16 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-6">
                                        {feature.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{feature.title}</h3>
                                    <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                                        {feature.desc}
                                    </p>
                                </div>
                            ))}
                        </RevealGroup>

                        <Reveal direction="up" delay={0.5} className="mt-16 bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 md:p-16 border border-slate-200 dark:border-slate-800 shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-64 h-64 bg-green-500/5 rounded-full blur-3xl -ml-32 -mt-32 group-hover:bg-green-500/10 transition-colors" />
                            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
                                <div className="space-y-6 text-center md:text-left">
                                    <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white">
                                        Fuel Your Enterprise<br/><span className="text-green-500">Intelligently.</span>
                                    </h2>
                                    <p className="text-slate-500 dark:text-slate-400 text-lg max-w-md font-medium">
                                        The FuelXpress Vault integrates directly with your fleet management software, turning fuel costs into manageable data.
                                    </p>
                                </div>
                                <div className="flex-shrink-0">
                                    <button 
                                        onClick={() => setIsModalOpen(true)}
                                        className="bg-green-500 hover:bg-green-600 text-white px-10 py-5 rounded-2xl font-black text-xl shadow-xl shadow-green-500/20 transition-all hover:scale-105 active:scale-95"
                                    >
                                        Contact Sales
                                    </button>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </section>

                <ServiceInquiryModal 
                    isOpen={isModalOpen} 
                    onClose={() => setIsModalOpen(false)}
                    serviceTitle="FuelXpress Vault"
                    defaultSubject="Enterprise Inquiry: FuelXpress Vault Integration"
                />
            </div>
        </PageTransition>
    );
};

export default Vault;
