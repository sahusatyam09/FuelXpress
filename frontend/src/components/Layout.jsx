import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import AnimatedBackground from './AnimatedBackground';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-transparent text-slate-900 dark:text-white font-sans relative overflow-x-hidden transition-colors duration-300">
            {/* Persistent animated background — never unmounts on navigation */}
            <AnimatedBackground />

            {/* Sticky top nav */}
            <Navbar />

            {/* Page content — changes on navigation */}
            <main className="relative z-10 min-h-screen">
                {children}
            </main>

            {/* Persistent footer */}
            <Footer />
        </div>
    );
};

export default Layout;
