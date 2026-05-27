import React from 'react';
import { motion } from 'framer-motion';

const pageVariants = {
    initial: {
        opacity: 0,
        y: 20,
        filter: 'blur(4px)',
        scale: 0.99,
    },
    animate: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        scale: 1,
    },
    exit: {
        opacity: 0,
        y: -12,
        filter: 'blur(4px)',
        scale: 1.005,
    },
};

const pageTransition = {
    duration: 0.4,
    ease: [0.22, 1, 0.36, 1],
};

const PageTransition = ({ children }) => {
    return (
        <motion.div
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
            style={{ willChange: 'opacity, transform, filter' }}
        >
            {children}
        </motion.div>
    );
};

export default PageTransition;
