import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTasbeehStore } from '../../store/tasbeehStore';

export const EtherealRing: React.FC = () => {
    const { currentCount, increment } = useTasbeehStore();

    return (
        <div className="relative w-full flex-1 min-h-[350px] flex items-center justify-center overflow-hidden bg-black/40">
            {/* Ambient Background Aura */}
            <div className="absolute w-[800px] h-[800px] bg-[#4ade80]/5 blur-[150px] rounded-full pointer-events-none" />

            <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={increment}
                className="relative w-[min(90vw,340px)] h-[min(90vw,340px)] flex items-center justify-center outline-none group"
            >
                {/* Image 0: The Glowing Torus Frame */}
                <div
                    className="absolute inset-0 rounded-full border-[20px] opacity-60 blur-md"
                    style={{
                        borderColor: '#4ade80',
                        boxShadow: '0 0 60px rgba(74, 222, 128, 0.4), inset 0 0 40px rgba(74, 222, 128, 0.4)'
                    }}
                />
                <div
                    className="absolute inset-0 rounded-full border-[2px] opacity-80"
                    style={{ borderColor: '#4ade80' }}
                />

                {/* Inner Thin Rings & Progress (Matching Image 0) */}
                <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full p-12 overflow-visible">
                    <defs>
                        <filter id="intense-glow">
                            <feGaussianBlur stdDeviation="4" result="blur" />
                            <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>
                    </defs>

                    {/* Ring 1 (Static Background) */}
                    <circle cx="100" cy="100" r="80" fill="none" stroke="white" strokeWidth="0.5" strokeOpacity="0.1" />

                    {/* Ring 2 (Gradient Progress Segment) */}
                    <motion.circle
                        cx="100" cy="100" r="72"
                        fill="none"
                        stroke="#4ade80"
                        strokeWidth="2"
                        strokeDasharray="452"
                        strokeDashoffset={452 * (1 - (currentCount % 33) / 33)}
                        strokeLinecap="round"
                        style={{ filter: 'drop-shadow(0 0 8px #4ade80)' }}
                        transition={{ type: 'spring', damping: 20 }}
                    />

                    {/* Ring 3 (Yellow Segment) */}
                    <circle
                        cx="100" cy="100" r="64"
                        fill="none"
                        stroke="#fbbf24"
                        strokeWidth="1.5"
                        strokeDasharray="402"
                        strokeDashoffset={402 * 0.7}
                        strokeOpacity="0.3"
                        strokeLinecap="round"
                    />
                </svg>

                {/* Sparkling Embers (Image 0 style) */}
                {Array.from({ length: 50 }).map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{
                            opacity: 0,
                            x: (Math.random() - 0.5) * 300,
                            y: (Math.random() - 0.5) * 300,
                            scale: Math.random() * 0.5
                        }}
                        animate={{
                            opacity: [0, 0.6, 0],
                            x: (Math.random() - 0.5) * 400,
                            y: (Math.random() - 0.5) * 400,
                            scale: [0.2, 1, 0.2]
                        }}
                        transition={{
                            duration: 4 + Math.random() * 6,
                            repeat: Infinity,
                            delay: Math.random() * 5
                        }}
                        className="absolute w-1 h-1 rounded-full pointer-events-none"
                        style={{ backgroundColor: i % 2 === 0 ? '#4ade80' : '#fbbf24' }}
                    />
                ))}

                {/* Central Display */}
                <div className="relative z-10 flex flex-col items-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentCount}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex flex-col items-center"
                        >
                            <span className="text-[120px] font-thin tracking-tighter text-white/90 drop-shadow-[0_0_30px_rgba(255,255,255,0.3)] leading-none">
                                {currentCount}
                            </span>
                            <div className="h-0.5 w-12 bg-white/20 mt-6 rounded-full" />
                        </motion.div>
                    </AnimatePresence>
                </div>
            </motion.button>
        </div>
    );
};
