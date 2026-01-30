import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTasbeehStore } from '../../store/tasbeehStore';
import { useTheme } from '../../themes/ThemeProvider';

export const NanoPulse: React.FC = () => {
    const { currentCount, increment } = useTasbeehStore();
    const { activeTheme } = useTheme();

    const progress = (currentCount % 33) / 33;

    return (
        <div className="relative w-full flex-1 min-h-[300px] flex items-center justify-center overflow-hidden">
            {/* Inner Technical Aura */}
            <div
                className="absolute w-[300px] h-[300px] rounded-full blur-[80px] opacity-20 pointer-events-none"
                style={{ backgroundColor: activeTheme.colors.primary }}
            />

            <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={increment}
                className="relative w-80 h-80 flex items-center justify-center outline-none group"
            >
                {/* Advanced Multi-layer Ring */}
                <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full -rotate-90">
                    <defs>
                        <linearGradient id="pulse-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor={activeTheme.colors.primary} />
                            <stop offset="100%" stopColor={activeTheme.colors.accent} />
                        </linearGradient>
                        <filter id="nano-glow">
                            <feGaussianBlur stdDeviation="2" result="blur" />
                            <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>
                    </defs>

                    {/* Background Trace */}
                    <circle
                        cx="50" cy="50" r="46"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                        className="text-white/5"
                    />

                    {/* Active Pulse Ring */}
                    <motion.circle
                        cx="50" cy="50" r="46"
                        fill="none"
                        stroke="url(#pulse-gradient)"
                        strokeWidth="3"
                        strokeDasharray="289"
                        strokeDashoffset={289 * (1 - progress)}
                        strokeLinecap="round"
                        filter="url(#nano-glow)"
                        transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    />

                    {/* Secondary Echo Ring */}
                    <motion.circle
                        cx="50" cy="50" r="40"
                        fill="none"
                        stroke={activeTheme.colors.primary}
                        strokeWidth="0.5"
                        strokeOpacity="0.2"
                        strokeDasharray="251"
                        strokeDashoffset={251 * (1 - progress)}
                        transition={{ type: "spring", stiffness: 80, damping: 25, delay: 0.1 }}
                    />
                </svg>

                {/* Central Nano Display */}
                <div className="relative z-10 flex flex-col items-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentCount}
                            initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
                            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, scale: 1.2, filter: 'blur(10px)' }}
                            className="flex flex-col items-center"
                        >
                            <span className="text-8xl font-black tracking-tighter text-white leading-none">
                                {currentCount}
                            </span>
                            <div className="mt-4 flex items-center gap-2">
                                <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-white/30">Target</span>
                                <div className="h-[2px] w-8 bg-white/10 rounded-full" />
                                <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-white/60">33</span>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Technical Decals */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-4 bg-white/20" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-4 bg-white/20" />
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-[1px] bg-white/20" />
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-[1px] bg-white/20" />
            </motion.button>

            {/* Micro-Interaction Ripples */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Visual pulse when count increases */}
                <motion.div
                    animate={{
                        scale: [1, 1.5],
                        opacity: [0.3, 0]
                    }}
                    key={currentCount}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-white/5"
                />
            </div>
        </div>
    );
};
