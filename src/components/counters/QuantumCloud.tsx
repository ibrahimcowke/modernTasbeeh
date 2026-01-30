import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTasbeehStore } from '../../store/tasbeehStore';
import { useTheme } from '../../themes/ThemeProvider';

interface Particle {
    id: number;
    angle: number;
    distance: number;
    size: number;
    speed: number;
}

export const QuantumCloud: React.FC = () => {
    const { currentCount, increment } = useTasbeehStore();
    const { activeTheme } = useTheme();

    // Static particles that orbit
    const [particles] = useState<Particle[]>(() =>
        Array.from({ length: 40 }).map((_, i) => ({
            id: i,
            angle: Math.random() * 360,
            distance: 40 + Math.random() * 60,
            size: 2 + Math.random() * 4,
            speed: 2 + Math.random() * 3
        }))
    );

    return (
        <div className="relative w-full flex-1 flex items-center justify-center">
            {/* Interactive Area */}
            <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={increment}
                className="relative w-[300px] h-[300px] flex items-center justify-center focus:outline-none pointer-events-auto"
            >
                {/* Core Nucleus */}
                <motion.div
                    key={currentCount}
                    initial={{ scale: 0.8 }}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute w-24 h-24 rounded-full flex items-center justify-center backdrop-blur-md z-20"
                    style={{
                        background: `radial-gradient(circle at center, ${activeTheme.colors.surface}, ${activeTheme.colors.background})`,
                        boxShadow: `0 0 40px ${activeTheme.colors.primary}66`
                    }}
                >
                    <span className="text-4xl font-black text-white">{currentCount}</span>
                </motion.div>

                {/* Orbiting Quantum Cloud */}
                {particles.map((p) => (
                    <motion.div
                        key={p.id}
                        animate={{ rotate: 360 }}
                        transition={{
                            duration: 10 + p.speed,
                            repeat: Infinity,
                            ease: "linear",
                            delay: -p.id // Random start offset
                        }}
                        className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    >
                        <motion.div
                            className="absolute rounded-full"
                            style={{
                                width: p.size,
                                height: p.size,
                                backgroundColor: p.id % 2 === 0 ? activeTheme.colors.primary : activeTheme.colors.accent,
                                transform: `rotate(${p.angle}deg) translateX(${p.distance}px)`,
                                boxShadow: `0 0 10px ${activeTheme.colors.primary}`
                            }}
                            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3] }}
                            transition={{ duration: 2 + Math.random(), repeat: Infinity }}
                        />
                    </motion.div>
                ))}

                {/* Energy Rings */}
                <svg className="absolute inset-0 w-full h-full animate-[spin_10s_linear_infinite] opacity-30 pointer-events-none">
                    <circle cx="150" cy="150" r="100" fill="none" stroke={activeTheme.colors.primary} strokeWidth="1" strokeDasharray="10 20" />
                    <circle cx="150" cy="150" r="120" fill="none" stroke={activeTheme.colors.accent} strokeWidth="0.5" strokeDasharray="5 15" />
                </svg>

                {/* Burst Effect on Increment */}
                <AnimatePresence>
                    <motion.div
                        key={currentCount}
                        initial={{ scale: 0.5, opacity: 1 }}
                        animate={{ scale: 1.5, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="absolute inset-0 rounded-full border-2 border-white/50 pointer-events-none"
                    />
                </AnimatePresence>
            </motion.button>
        </div>
    );
};
