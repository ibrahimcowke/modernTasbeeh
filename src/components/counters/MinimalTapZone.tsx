import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTasbeehStore } from '../../store/tasbeehStore';
import { useTheme } from '../../themes/ThemeProvider';
import { ArrowLeft, RotateCcw, X } from 'lucide-react';

interface Ripple {
    id: number;
    x: number;
    y: number;
}

export const MinimalTapZone: React.FC = () => {
    const { currentCount, increment, decrement, reset, setCounterShape } = useTasbeehStore();
    const { activeTheme } = useTheme();
    const [ripples, setRipples] = useState<Ripple[]>([]);

    const handleTap = (e: React.MouseEvent | React.TouchEvent) => {
        // Prevent increment if clicking buttons
        if ((e.target as HTMLElement).closest('button')) return;

        increment();

        const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
        const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;

        const newRipple = {
            id: Date.now(),
            x: clientX,
            y: clientY,
        };

        setRipples(prev => [...prev.slice(-5), newRipple]);
    };

    return (
        <div
            className="absolute inset-0 w-full h-full flex flex-col items-center justify-center overflow-hidden touch-none"
            onClick={handleTap}
        >
            {/* Background Texture/Atmosphere */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent opacity-50" />

            {/* Exit Button - Top Right */}
            <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                    e.stopPropagation();
                    setCounterShape('nano-pulse');
                }}
                className="absolute top-6 right-6 z-50 p-4 rounded-full bg-black/40 border border-white/10 backdrop-blur-xl text-white/60 hover:text-white hover:bg-white/10 transition-all group"
            >
                <X className="w-6 h-6" />
                <span className="absolute top-full right-0 mt-2 text-[10px] uppercase font-bold tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-black px-2 py-1 rounded border border-white/10">Exit Tap Mode</span>
            </motion.button>

            <AnimatePresence>
                {ripples.map(ripple => (
                    <motion.div
                        key={ripple.id}
                        initial={{ scale: 0, opacity: 0.5 }}
                        animate={{ scale: 4, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        onAnimationComplete={() => {
                            setRipples(prev => prev.filter(r => r.id !== ripple.id));
                        }}
                        className="absolute rounded-full pointer-events-none"
                        style={{
                            left: ripple.x - 50,
                            top: ripple.y - 50,
                            width: 100,
                            height: 100,
                            backgroundColor: activeTheme.colors.primary,
                            filter: 'blur(20px)',
                        }}
                    />
                ))}
            </AnimatePresence>

            {/* Counter Display Container - Medium Popup Feel */}
            <motion.div
                key={currentCount}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative z-10 flex flex-col items-center select-none w-full max-w-lg p-12"
            >
                <span className="text-9xl sm:text-[14rem] font-thin tracking-tighter tabular-nums leading-none opacity-80 select-none drop-shadow-2xl">
                    {currentCount}
                </span>
                <span className="text-xs font-black opacity-30 uppercase tracking-[0.5em] mt-8 bg-white/5 px-6 py-3 rounded-full border border-white/5 backdrop-blur-md">
                    Tap Anywhere
                </span>
            </motion.div>

            {/* Floating Controls */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-6 z-20">
                <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={decrement}
                    className="p-5 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl text-white/40 hover:text-white hover:bg-white/10 transition-all"
                >
                    <ArrowLeft className="w-6 h-6" />
                </motion.button>

                <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={reset}
                    className="p-5 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl text-white/40 hover:text-white hover:bg-white/10 transition-all"
                >
                    <RotateCcw className="w-6 h-6" />
                </motion.button>
            </div>
        </div>
    );
};
