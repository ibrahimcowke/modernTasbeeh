import React from 'react';
import { motion } from 'framer-motion';
import { useTasbeehStore } from '../../store/tasbeehStore';
import { useTheme } from '../../themes/ThemeProvider';

export const CircularBeadRing: React.FC = () => {
    const { currentCount, increment, targetCount } = useTasbeehStore();
    const { activeTheme } = useTheme();

    const beadCount = 33; // Fixed physical beads for the ring
    const progress = (currentCount % targetCount) / targetCount;
    const rotation = (currentCount / beadCount) * 360;

    return (
        <div
            className="relative w-80 h-80 flex items-center justify-center cursor-pointer touch-none"
            onClick={increment}
        >
            {/* Background Ring Glow */}
            <div
                className="absolute inset-8 rounded-full blur-3xl opacity-20 transition-colors duration-1000"
                style={{ backgroundColor: activeTheme.colors.primary }}
            />

            {/* The Glow Ring (SVG) */}
            <svg className="absolute inset-0 w-full h-full -rotate-90 origin-center overflow-visible">
                {/* Track */}
                <circle
                    cx="160"
                    cy="160"
                    r="120"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeOpacity="0.05"
                />
                {/* Progress Path */}
                <motion.circle
                    cx="160"
                    cy="160"
                    r="120"
                    fill="none"
                    stroke={activeTheme.colors.primary}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="753.6" // 2 * PI * 120
                    animate={{
                        strokeDashoffset: 753.6 * (1 - progress)
                    }}
                    transition={{ type: 'spring', stiffness: 50, damping: 20 }}
                    style={{ filter: `drop-shadow(0 0 8px ${activeTheme.colors.primary})` }}
                />
            </svg>

            {/* The Beads */}
            <motion.div
                className="relative w-full h-full"
                animate={{ rotate: rotation }}
                transition={{ type: 'spring', stiffness: 60, damping: 15 }}
            >
                {Array.from({ length: beadCount }).map((_, i) => {
                    const angle = (i / beadCount) * 360;
                    const isActive = (currentCount % beadCount) === i;

                    return (
                        <motion.div
                            key={i}
                            className="absolute left-1/2 top-4 w-4 h-4 -ml-2 rounded-full"
                            style={{
                                transformOrigin: `0px 144px`,
                                rotate: `${angle}deg`,
                                backgroundColor: isActive ? activeTheme.colors.primary : 'rgba(255,255,255,0.1)',
                                boxShadow: isActive ? `0 0 15px ${activeTheme.colors.primary}` : 'none',
                            }}
                            animate={{
                                scale: isActive ? 1.5 : 1,
                            }}
                        />
                    );
                })}
            </motion.div>

            {/* Central Number */}
            <div className="absolute flex flex-col items-center justify-center pointer-events-none">
                <motion.span
                    key={currentCount}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-8xl font-black tracking-tighter tabular-nums"
                >
                    {currentCount}
                </motion.span>
                <span className="text-sm font-medium opacity-30 uppercase tracking-[0.2em]">
                    / {targetCount}
                </span>
            </div>
        </div>
    );
};
