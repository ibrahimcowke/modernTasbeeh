import React from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useTasbeehStore } from '../../store/tasbeehStore';
import { useTheme } from '../../themes/ThemeProvider';

export const LiquidMercury: React.FC = () => {
    const { currentCount, increment } = useTasbeehStore();
    const { activeTheme } = useTheme();
    const controls = useAnimation();

    const handleTap = async () => {
        increment();
        await controls.start({
            scale: [1, 0.9, 1.1, 0.95, 1],
            rotate: [0, -10, 10, -5, 0],
            transition: { duration: 0.6, ease: "easeInOut" }
        });
    };

    return (
        <div className="relative w-[350px] max-w-full h-[350px] max-h-[40vh] flex items-center justify-center">
            {/* SVG Filter for Gooey Effect */}
            <svg style={{ position: 'absolute', width: 0, height: 0 }}>
                <defs>
                    <filter id="goo">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
                        <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo" />
                        <feComposite in="SourceGraphic" in2="goo" operator="atop" />
                    </filter>
                </defs>
            </svg>

            {/* Main Interactive Blob */}
            <motion.button
                onClick={handleTap}
                animate={controls}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                className="relative w-[50vmin] h-[50vmin] max-w-[200px] max-h-[200px] z-10 focus:outline-none"
                style={{ filter: "url(#goo)" }}
            >
                {/* Core Liquid */}
                <div
                    className="absolute inset-0 rounded-full opacity-80"
                    style={{
                        background: `linear-gradient(135deg, ${activeTheme.colors.primary}, ${activeTheme.colors.accent})`,
                        boxShadow: `0 0 30px ${activeTheme.glowColor}`
                    }}
                />

                {/* Floating Blobs inside */}
                <motion.div
                    animate={{
                        x: [0, 20, -20, 0],
                        y: [0, -20, 20, 0],
                        scale: [1, 1.2, 0.8, 1]
                    }}
                    transition={{ duration: 4, repeat: Infinity, repeatType: "mirror" }}
                    className="absolute top-4 left-4 w-12 h-12 rounded-full bg-white/30 blur-md"
                />
                <motion.div
                    animate={{
                        x: [0, -15, 15, 0],
                        y: [0, 15, -15, 0],
                        scale: [1, 0.9, 1.1, 1]
                    }}
                    transition={{ duration: 3, repeat: Infinity, repeatType: "mirror", delay: 1 }}
                    className="absolute bottom-6 right-8 w-16 h-16 rounded-full bg-white/20 blur-md"
                />

                {/* Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none">
                    <motion.span
                        key={currentCount}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl font-black text-white drop-shadow-lg"
                    >
                        {currentCount}
                    </motion.span>
                </div>
            </motion.button>

            {/* Orbiting Droplets */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 pointer-events-none"
            >
                <div
                    className="absolute top-0 left-1/2 w-4 h-4 -ml-2 rounded-full"
                    style={{ backgroundColor: activeTheme.colors.primary }}
                />
            </motion.div>
            <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 pointer-events-none"
            >
                <div
                    className="absolute bottom-0 left-1/2 w-3 h-3 -ml-1.5 rounded-full"
                    style={{ backgroundColor: activeTheme.colors.accent }}
                />
            </motion.div>
        </div>
    );
};
