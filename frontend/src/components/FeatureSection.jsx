import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Box, Shield, Truck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Reveal, { RevealGroup } from './Reveal';

const features = [
    {
        id: 'buddy-can',
        title: 'Buddy Can',
        desc: 'Compact, eco-friendly portable fuel containers for your vehicle. Never run dry on an adventure.',
        image: '/assets/buddy_can.png',
        link: '/solutions/buddy-can',
        icon: <Box className="w-6 h-6" />
    },
    {
        id: 'fb-vault',
        title: 'FuelXpress Vault',
        desc: 'Advanced on-site fuel storage with smart monitoring and secure access control for enterprises.',
        image: '/assets/fb_vault.png',
        link: '/solutions/fb-vault',
        icon: <Shield className="w-6 h-6" />
    },
    {
        id: 'diesel-delivery',
        title: 'Diesel Delivery',
        desc: 'Precision bulk refueling for construction machinery and emergency power generators.',
        image: '/assets/diesel_delivery.png',
        link: '/solutions/diesel-delivery',
        icon: <Truck className="w-6 h-6" />
    }
];

const FeatureSection = () => {
    const navigate = useNavigate();

    return (
        <section className="py-24 px-6 bg-slate-50 dark:bg-transparent overflow-hidden">
            <div className="max-w-7xl mx-auto space-y-16">
                <div className="text-center space-y-4">
                    <Reveal direction="down">
                        <div className="inline-block px-4 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-500 text-xs font-bold uppercase tracking-widest mb-2">
                            Product Solutions
                        </div>
                    </Reveal>
                    <Reveal>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
                            Engineered for <span className="text-green-500">Every Need</span>
                        </h2>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
                            Explore our premium range of fuel logistics products designed for individuals and enterprises.
                        </p>
                    </Reveal>
                </div>

                <RevealGroup stagger={0.15} direction="up" className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, i) => (
                        <motion.div
                            key={feature.id}
                            onClick={() => navigate(feature.link)}
                            className="group relative h-[450px] rounded-3xl overflow-hidden cursor-pointer shadow-xl transition-all duration-500 hover:shadow-green-500/20 fx-card"
                            whileHover={{ y: -10, scale: 1.02 }}
                        >
                            {/* Background Image */}
                            <img 
                                src={feature.image} 
                                alt={feature.title}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-green-950/90 via-green-900/40 to-transparent group-hover:bg-green-950/60 transition-colors duration-500" />

                            {/* Content */}
                            <div className="absolute inset-0 p-10 flex flex-col justify-end items-start text-left space-y-4">
                                <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white mb-2 transform group-hover:scale-110 group-hover:bg-green-500 transition-all duration-300">
                                    {feature.icon}
                                </div>
                                
                                <div className="space-y-2 transform group-hover:-translate-y-2 transition-transform duration-300">
                                    <h3 className="text-3xl font-black text-white">{feature.title}</h3>
                                    <p className="text-white/70 text-sm font-medium leading-relaxed line-clamp-2">
                                        {feature.desc}
                                    </p>
                                </div>

                                <div className="flex items-center space-x-2 text-green-400 font-bold group-hover:text-white transition-colors pt-2">
                                    <span className="text-sm uppercase tracking-widest">Explore More</span>
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </RevealGroup>
            </div>
        </section>
    );
};

export default FeatureSection;
