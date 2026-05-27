import React, { useState, useEffect } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const Orb = ({ delay, color, size, initialX, initialY }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 25, stiffness: 150 };
    const translateX = useSpring(mouseX, springConfig);
    const translateY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const handleMouseMove = (e) => {
            // Factor determines how much the orb follows the mouse
            const factor = 0.05;
            mouseX.set((e.clientX - window.innerWidth / 2) * factor);
            mouseY.set((e.clientY - window.innerHeight / 2) * factor);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
                opacity: [0.4, 0.6, 0.4],
                scale: [1, 1.1, 1],
                x: [initialX - 20, initialX + 20, initialX - 20],
                y: [initialY - 20, initialY + 20, initialY - 20],
            }}
            transition={{
                duration: 10 + Math.random() * 5,
                repeat: Infinity,
                ease: "easeInOut"
            }}
            style={{
                position: 'absolute',
                top: initialY,
                left: initialX,
                width: size,
                height: size,
                background: color,
                filter: 'blur(80px)',
                borderRadius: '50%',
                translateX,
                translateY,
                pointerEvents: 'none',
                zIndex: 0,
                willChange: 'transform'
            }}
        />
    );
};

const AnimatedBackground = () => {
    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-slate-50 dark:bg-[#020617] transition-colors duration-700" aria-hidden="true">
            {/* Ambient Base Gradients */}
            <div className="absolute inset-0 opacity-40 dark:opacity-20 transition-opacity duration-700">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_20%,_rgba(249,115,22,0.22),transparent_50%)]" />
                <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_80%,_rgba(59,130,246,0.18),transparent_50%)]" />
            </div>

            {/* Interactive Orbs */}
            <Orb initialX="10%" initialY="15%" size={500} color="radial-gradient(circle, rgba(249,115,22,0.25) 0%, transparent 70%)" />
            <Orb initialX="70%" initialY="60%" size={600} color="radial-gradient(circle, rgba(59,130,246,0.20) 0%, transparent 70%)" />
            <Orb initialX="40%" initialY="30%" size={400} color="radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 70%)" />
            <Orb initialX="80%" initialY="10%" size={350} color="radial-gradient(circle, rgba(234,179,8,0.15) 0%, transparent 70%)" />
            
            {/* Animated Mesh Noise */}
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" 
                 style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")' }} 
            />

            {/* Subtle Vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(2,6,23,0.15)_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_0%,rgba(2,6,23,0.4)_100%)]" />
        </div>
    );
};

export default AnimatedBackground;
