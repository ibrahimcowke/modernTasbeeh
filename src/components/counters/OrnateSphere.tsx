import React from 'react';
import { motion } from 'framer-motion';
import { useTasbeehStore } from '../../store/tasbeehStore';
import { useTheme } from '../../themes/ThemeProvider';

export const OrnateSphere: React.FC = () => {
    const { currentCount, increment } = useTasbeehStore();
    const { activeTheme } = useTheme();

    const handleTap = () => {
        increment();
    };

    return (
        <div className="relative w-full flex-1 flex items-center justify-center perspective-1000">
            <motion.button
                onClick={handleTap}
                whileTap={{ scale: 0.95, rotate: 5 }}
                className="relative w-[300px] h-[300px] flex items-center justify-center outline-none preserve-3d group pointer-events-auto"
            >
                {/* Background Glow */}
                <div
                    className="absolute inset-0 rounded-full blur-[60px] opacity-40 transition-colors duration-500"
                    style={{ background: activeTheme.colors.primary }}
                />

                {/* Main Sphere Body */}
                <div className="relative w-64 h-64 rounded-full shadow-[inset_-20px_-20px_50px_rgba(0,0,0,0.5),0_0_20px_rgba(255,255,255,0.1)] overflow-hidden border border-white/10"
                    style={{
                        background: `linear-gradient(135deg, ${activeTheme.colors.surface} 0%, #000 100%)`
                    }}
                >
                    {/* Golden Pattern Inlay */}
                    <div className="absolute inset-0 opacity-20"
                        style={{
                            backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 2px, transparent 2px)',
                            backgroundSize: '20px 20px'
                        }}
                    />

                    {/* Rotating Ring 1 */}
                    <motion.div
                        animate={{ rotateX: 360, rotateY: 180 }}
                        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-4 rounded-full border border-white/20"
                        style={{ borderTopColor: activeTheme.colors.primary, borderBottomColor: activeTheme.colors.accent }}
                    />

                    {/* Rotating Ring 2 */}
                    <motion.div
                        animate={{ rotateX: -360, rotateZ: 90 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-8 rounded-full border border-white/10"
                        style={{ borderLeftColor: activeTheme.colors.primary }}
                    />

                    {/* Center Display */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                        <motion.span
                            key={currentCount}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 drop-shadow-lg"
                        >
                            {currentCount}
                        </motion.span>
                        <div className="w-8 h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent mt-2" />
                    </div>
                </div>

                {/* Outer Decorative Ring */}
                <div className="absolute -inset-4 border border-white/5 rounded-full" />
                <div
                    className="absolute -inset-1 border border-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-105"
                    style={{ borderColor: activeTheme.colors.primary }}
                />

            </motion.button>
        </div>
    );
};
