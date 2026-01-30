import React, { useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useTasbeehStore } from '../../store/tasbeehStore';
import { useTheme } from '../../themes/ThemeProvider';

export const VerticalSliderCounter: React.FC = () => {
    const { currentCount, increment } = useTasbeehStore();
    const { activeTheme } = useTheme();
    const [isSwiping, setIsSwiping] = useState(false);

    const y = useMotionValue(0);
    const springY = useSpring(y, { stiffness: 300, damping: 30 });

    // Create an effect where swiping up increments
    const handleDragEnd = (_: any, info: any) => {
        setIsSwiping(false);
        if (info.offset.y < -50) {
            increment();
            // Fast swipe logic could go here
        }
        y.set(0);
    };

    return (
        <div className="relative w-64 h-96 flex items-center justify-center select-none touch-none">
            {/* Track Background */}
            <div className="absolute inset-x-12 inset-y-0 bg-white/5 rounded-full border border-white/10 overflow-hidden">
                <div
                    className="absolute inset-0 opacity-20"
                    style={{
                        background: `linear-gradient(to top, transparent, ${activeTheme.colors.primary}, transparent)`
                    }}
                />
            </div>

            {/* The Slider Knob / Bead */}
            <motion.div
                drag="y"
                dragConstraints={{ top: -200, bottom: 0 }}
                dragElastic={0.2}
                style={{ y: springY }}
                onDragStart={() => setIsSwiping(true)}
                onDragEnd={handleDragEnd}
                className="relative z-10 w-24 h-24 flex items-center justify-center cursor-grab active:cursor-grabbing"
            >
                <div
                    className="absolute inset-0 rounded-3xl rotate-45 blur-xl transition-opacity duration-300"
                    style={{
                        backgroundColor: activeTheme.colors.primary,
                        opacity: isSwiping ? 0.6 : 0.4
                    }}
                />
                <div
                    className="relative w-full h-full rounded-full border-2 border-white/20 flex items-center justify-center bg-white/10 backdrop-blur-xl shadow-2xl overflow-hidden"
                    style={{ borderColor: isSwiping ? activeTheme.colors.primary : 'rgba(255,255,255,0.2)' }}
                >
                    <div className="text-4xl font-black tracking-tighter">{currentCount}</div>
                </div>
            </motion.div>

            {/* Visual Instruction */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: isSwiping ? 0 : 0.5 }}
                className="absolute bottom-4 flex flex-col items-center gap-2"
            >
                <div className="w-1 h-8 bg-white/20 rounded-full overflow-hidden">
                    <motion.div
                        animate={{ y: [-10, 10] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                        className="w-full h-1/2 bg-white/50"
                    />
                </div>
                <span className="text-[10px] uppercase tracking-widest opacity-50">Swipe Up</span>
            </motion.div>

            {/* Counter Background Label */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 opacity-5">
                <span className="text-[12rem] font-black">{currentCount}</span>
            </div>
        </div>
    );
};
