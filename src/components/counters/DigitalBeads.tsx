import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTasbeehStore } from '../../store/tasbeehStore';
import { useTheme } from '../../themes/ThemeProvider';

export const DigitalBeads: React.FC = () => {
    const { currentCount, increment } = useTasbeehStore();
    const { activeTheme } = useTheme();

    const particles = Array.from({ length: 33 });

    return (
        <div className="relative w-full flex-1 min-h-[350px] flex items-center justify-center overflow-hidden">
            <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={increment}
                className="relative w-full h-full outline-none"
            >
                {/* Spiral Particle Trail */}
                <div className="relative w-full h-full flex items-center justify-center">
                    {particles.map((_, i) => {
                        const angle = (i / 33) * Math.PI * 4; // Two full rotations
                        const radius = 60 + i * 4;
                        const x = Math.cos(angle) * radius;
                        const y = Math.sin(angle) * radius;

                        const isActive = i < (currentCount % 33);
                        const isCurrent = i === (currentCount % 33);

                        return (
                            <motion.div
                                key={i}
                                initial={false}
                                animate={{
                                    x, y,
                                    scale: isCurrent ? 1.8 : isActive ? 1.2 : 1,
                                    opacity: isActive ? 1 : 0.2,
                                    boxShadow: isCurrent ? `0 0 20px ${activeTheme.colors.primary}` : 'none'
                                }}
                                className={`absolute w-3 h-3 rounded-full ${isActive ? 'bg-white' : 'bg-white/10'}`}
                                style={{
                                    backgroundColor: isActive ? activeTheme.colors.primary : undefined
                                }}
                            >
                                {isCurrent && (
                                    <motion.div
                                        layoutId="current-glow"
                                        className="absolute inset-0 bg-white blur-md"
                                        animate={{ opacity: [0.2, 0.6, 0.2] }}
                                        transition={{ duration: 1, repeat: Infinity }}
                                    />
                                )}
                            </motion.div>
                        );
                    })}
                </div>

                {/* Central Focus */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-[140px] font-black text-white/5 tracking-tighter select-none">33</span>
                    <div className="absolute flex flex-col items-center">
                        <AnimatePresence mode="wait">
                            <motion.span
                                key={currentCount}
                                initial={{ opacity: 0, scale: 0.5, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                className="text-9xl font-black text-white"
                            >
                                {currentCount % 33}
                            </motion.span>
                        </AnimatePresence>
                        <span className="text-[10px] uppercase font-bold tracking-[0.8em] text-white/30 -mt-2">Digital Seq</span>
                    </div>
                </div>
            </motion.button>
        </div>
    );
};
