/**
 * Reveal.jsx — Universal scroll-reveal wrapper using Framer Motion + IntersectionObserver.
 * Drop this around any element/section to animate it into view once.
 * Props:
 *   direction: 'up' | 'down' | 'left' | 'right' (default: 'up')
 *   delay:     number in seconds (default: 0)
 *   duration:  number in seconds (default: 0.55)
 *   scale:     boolean — add subtle scale reveal (default: false)
 *   stagger:   used in parent <RevealGroup> — handled via variants
 *   once:      boolean — animate only once (default: true)
 */
import React from 'react';
import { motion } from 'framer-motion';

const OFFSETS = {
    up:    { y: 32,  x: 0   },
    down:  { y: -24, x: 0   },
    left:  { y: 0,  x: 36  },
    right: { y: 0,  x: -36 },
};

export default function Reveal({
    children,
    direction = 'up',
    delay = 0,
    duration = 0.55,
    scale = false,
    className = '',
    style = {},
}) {
    const { x, y } = OFFSETS[direction] ?? OFFSETS.up;

    const initial = {
        opacity: 0,
        x,
        y,
        ...(scale ? { scale: 0.96 } : {}),
    };

    const animate = {
        opacity: 1,
        x: 0,
        y: 0,
        ...(scale ? { scale: 1 } : {}),
    };

    return (
        <motion.div
            className={className}
            style={style}
            initial={initial}
            whileInView={animate}
            viewport={{ once: true, margin: '-60px' }}
            transition={{
                duration,
                delay,
                ease: [0.22, 1, 0.36, 1], // custom spring-like ease
            }}
        >
            {children}
        </motion.div>
    );
}

/**
 * RevealGroup — wraps a set of children and staggers their reveal.
 * Usage: <RevealGroup stagger={0.08}><Card /><Card /><Card /></RevealGroup>
 */
export function RevealGroup({
    children,
    stagger = 0.1,
    direction = 'up',
    className = '',
}) {
    const { x, y } = OFFSETS[direction] ?? OFFSETS.up;

    const container = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: stagger },
        },
    };

    const item = {
        hidden: { opacity: 0, x, y, scale: 0.97 },
        visible: {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        },
    };

    return (
        <motion.div
            className={className}
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
        >
            {React.Children.map(children, (child) =>
                child ? (
                    <motion.div variants={item}>{child}</motion.div>
                ) : null
            )}
        </motion.div>
    );
}
