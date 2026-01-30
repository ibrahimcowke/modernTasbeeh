import React from 'react';
import { motion } from 'framer-motion';
import { useTasbeehStore } from '../../store/tasbeehStore';
import { useTheme } from '../../themes/ThemeProvider';

export const ProOrb: React.FC = () => {
    const { currentCount, increment } = useTasbeehStore();
    const { activeTheme } = useTheme();

    return (
        <div className="relative w-full flex-1 min-h-[350px] flex items-center justify-center perspective-1000">
            {/* The Orb Shadow/Floor */}
            <div className="absolute bottom-10 w-48 h-8 bg-black/40 blur-xl rounded-full" />

            <motion.button
                whileTap={{ scale: 0.9, rotateY: 10 }}
                onClick={increment}
                className="relative w-80 h-80 outline-none group"
            >
                {/* 3D Glass Sphere Body */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 to-transparent backdrop-blur-sm border border-white/5 shadow-[inset_-20px_-20px_60px_rgba(0,0,0,0.5),inset_20px_20px_60px_rgba(255,255,255,0.05)] overflow-hidden">

                    {/* Interior Pulse Light */}
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.1, 0.3, 0.1]
                        }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="absolute inset-10 rounded-full blur-[40px]"
                        style={{ backgroundColor: activeTheme.colors.primary }}
                    />

                    {/* Surface Highlight */}
                    <div className="absolute top-8 left-12 w-32 h-16 rounded-full bg-white/20 blur-md -rotate-15" />
                </div>

                {/* Progress Fluid (Filling inside the orb) */}
                <div className="absolute inset-2 rounded-full overflow-hidden pointer-events-none">
                    <motion.div
                        initial={false}
                        animate={{ y: `${100 - (currentCount % 33) / 33 * 100}%` }}
                        className="absolute inset-0 w-full"
                        style={{
                            background: `linear-gradient(to top, ${activeTheme.colors.primary}88, ${activeTheme.colors.accent}44)`,
                            backdropFilter: 'blur(2px)'
                        }}
                    >
                        {/* Swirling Detail */}
                        <motion.div
                            animate={{ x: [-100, 100] }}
                            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                            className="absolute top-0 w-[400px] h-4 bg-white/20 blur-sm"
                        />
                    </motion.div>
                </div>

                {/* Float-over Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
                    <motion.span
                        key={currentCount}
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-9xl font-black text-white drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] leading-none"
                    >
                        {currentCount}
                    </motion.span>
                </div>
            </motion.button>
        </div>
    );
};
