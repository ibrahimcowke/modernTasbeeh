import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTasbeehStore } from '../../store/tasbeehStore';
import { useTheme } from '../../themes/ThemeProvider';

export const MandalaCounter: React.FC = () => {
    const { currentCount, increment, activeDhikrId, dhikrs } = useTasbeehStore();
    const { activeTheme } = useTheme();
    const activeDhikr = dhikrs.find(d => d.id === activeDhikrId);

    const petals = 12;
    const outerDots = 24;

    return (
        <div className="relative w-full flex-1 min-h-[350px] flex items-center justify-center">
            {/* Background Atmosphere */}
            <div
                className="absolute inset-0 rounded-full blur-[80px] opacity-20 animate-pulse"
                style={{ backgroundColor: activeTheme.colors.primary }}
            />

            <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={increment}
                className="relative w-[75vmin] h-[75vmin] max-w-[300px] max-h-[300px] flex items-center justify-center outline-none group"
            >
                {/* Multi-layered Frame */}
                <div className="absolute inset-0 rounded-full border-[1px] border-white/10 bg-gradient-to-br from-black/60 to-black/20 backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)]" />
                <div className="absolute inset-4 rounded-full border border-white/5" />
                <div className="absolute inset-[6px] rounded-full border-2 border-white/[0.02]" />

                {/* Mandala SVG - Inspired by Image 0 */}
                <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full p-2 overflow-visible">
                    <defs>
                        <linearGradient id="mandala-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor={activeTheme.colors.primary} />
                            <stop offset="100%" stopColor="#d4af37" />
                        </linearGradient>
                        <filter id="glow">
                            <feGaussianBlur stdDeviation="2" result="blur" />
                            <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>
                    </defs>

                    {/* Outer Geometric Frame (Image 0 style) */}
                    <circle cx="100" cy="100" r="95" fill="none" stroke="white" strokeWidth="0.2" strokeOpacity="0.1" />
                    <circle cx="100" cy="100" r="90" fill="none" stroke={activeTheme.colors.primary} strokeWidth="0.5" strokeOpacity="0.2" />

                    {/* Rotating Inner Patterns */}
                    <motion.g animate={{ rotate: 360 }} transition={{ duration: 100, repeat: Infinity, ease: "linear" }}>
                        {Array.from({ length: petals }).map((_, i) => (
                            <g key={i} transform={`rotate(${(360 / petals) * i} 100 100)`}>
                                {/* Elaborate Petal Design */}
                                <path
                                    d="M100 15 C115 45 140 45 100 80 C60 45 85 45 100 15"
                                    fill="none"
                                    stroke="url(#mandala-grad)"
                                    strokeWidth="0.4"
                                    strokeOpacity="0.6"
                                    strokeLinecap="round"
                                />
                                <circle cx="100" cy="20" r="1" fill={activeTheme.colors.primary} filter="url(#glow)" />
                            </g>
                        ))}
                    </motion.g>

                    {/* Secondary Interlocking Geometry */}
                    <motion.g animate={{ rotate: -360 }} transition={{ duration: 120, repeat: Infinity, ease: "linear" }}>
                        {Array.from({ length: 16 }).map((_, i) => (
                            <path
                                key={i}
                                d="M100 40 L115 60 L100 80 L85 60 Z"
                                transform={`rotate(${(360 / 16) * i} 100 100)`}
                                fill="none"
                                stroke="white"
                                strokeWidth="0.2"
                                strokeOpacity="0.1"
                            />
                        ))}
                    </motion.g>

                    {/* Center Motif (Image 0 star style) */}
                    <g transform="translate(100 100)">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <motion.path
                                key={i}
                                transform={`rotate(${i * 45})`}
                                d="M0 -35 L10 -15 L25 -15 L12 -5 L18 15 L0 5 L-18 15 L-12 -5 L-25 -15 L-10 -15 Z"
                                fill="none"
                                stroke={activeTheme.colors.primary}
                                strokeWidth="0.8"
                                animate={{ strokeOpacity: [0.3, 0.8, 0.3], scale: [1, 1.05, 1] }}
                                transition={{ duration: 4, repeat: Infinity, delay: i * 0.2 }}
                            />
                        ))}
                    </g>
                </svg>

                {/* Interaction Pulsing Dots */}
                {Array.from({ length: outerDots }).map((_, i) => (
                    <motion.div
                        key={i}
                        animate={{ opacity: [0.1, 0.4, 0.1], scale: [1, 1.2, 1] }}
                        transition={{ duration: 3, repeat: Infinity, delay: (i / outerDots) * 3 }}
                        className="absolute w-1 h-1 rounded-full pointer-events-none"
                        style={{
                            backgroundColor: activeTheme.colors.primary,
                            transform: `rotate(${i * (360 / outerDots)}deg) translateY(-145px)`
                        }}
                    />
                ))}

                {/* Center Content Area */}
                <div className="relative z-10 flex flex-col items-center justify-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentCount}
                            initial={{ scale: 0.8, opacity: 0, filter: 'blur(10px)' }}
                            animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
                            exit={{ scale: 1.2, opacity: 0, filter: 'blur(10px)' }}
                            className="flex flex-col items-center"
                        >
                            <span
                                className="text-6xl font-black mb-1 tabular-nums"
                                style={{
                                    color: activeTheme.colors.primary,
                                    textShadow: `0 0 30px ${activeTheme.colors.primary}66`
                                }}
                            >
                                {currentCount}
                            </span>
                            <div className="px-3 py-1 bg-white/5 rounded-full border border-white/5">
                                <span className="text-xs font-bold opacity-60 tracking-[0.2em] uppercase">
                                    {activeDhikr?.arabic}
                                </span>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Expanding Ripple on Tap */}
                <AnimatePresence>
                    <motion.div
                        key={currentCount}
                        initial={{ scale: 0.8, opacity: 0.6 }}
                        animate={{ scale: 1.5, opacity: 0 }}
                        className="absolute inset-0 rounded-full border border-white/20 pointer-events-none"
                    />
                </AnimatePresence>
            </motion.button>
        </div>
    );
};
