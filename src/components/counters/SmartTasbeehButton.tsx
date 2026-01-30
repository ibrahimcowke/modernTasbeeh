import React, { useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useTasbeehStore } from '../../store/tasbeehStore';
import { useTheme } from '../../themes/ThemeProvider';

export const SmartTasbeehButton: React.FC = () => {
    const { currentCount, increment } = useTasbeehStore();
    const { activeTheme } = useTheme();
    const [isPressed, setIsPressed] = useState(false);
    const controls = useAnimation();

    const handlePress = async () => {
        setIsPressed(true);
        increment();
        await controls.start({
            scale: 0.9,
            y: 10,
            transition: { duration: 0.1 }
        });
        controls.start({
            scale: 1,
            y: 0,
            transition: { type: 'spring', stiffness: 300, damping: 15 }
        });
        setIsPressed(false);
    };

    return (
        <div className="relative w-full flex-1 min-h-[400px] flex flex-col items-center justify-center gap-12">
            <div className="flex flex-col items-center">
                <motion.span
                    key={currentCount}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-8xl font-black tabular-nums"
                >
                    {currentCount}
                </motion.span>
                <div className="w-12 h-1 rounded-full bg-white/10 mt-2" />
            </div>

            <motion.button
                animate={controls}
                onPointerDown={handlePress}
                className="relative w-48 h-48 rounded-full flex items-center justify-center group"
            >
                {/* Shadow / Base */}
                <div className="absolute inset-0 rounded-full bg-black/40 translate-y-4 blur-xl" />

                {/* Outer Ring */}
                <div
                    className="absolute inset-0 rounded-full border-4 border-white/5 transition-colors duration-300"
                    style={{ borderColor: isPressed ? activeTheme.colors.primary : 'rgba(255,255,255,0.05)' }}
                />

                {/* The Main Button Body */}
                <div className="absolute inset-2 rounded-full bg-gradient-to-br from-white/10 to-transparent backdrop-blur-3xl border border-white/10 shadow-2xl flex items-center justify-center overflow-hidden">
                    {/* Internal Glow */}
                    <div
                        className="absolute inset-0 opacity-20 transition-opacity duration-300"
                        style={{
                            background: `radial-gradient(circle at center, ${activeTheme.colors.primary}, transparent)`,
                            opacity: isPressed ? 0.6 : 0.2
                        }}
                    />

                    {/* Icon/Symbol */}
                    <div className="w-16 h-16 rounded-full border-2 border-white/20 flex items-center justify-center">
                        <div className="w-6 h-6 rounded-full bg-white/50" />
                    </div>
                </div>

                {/* Ambient Glow */}
                <motion.div
                    animate={{
                        scale: isPressed ? 1.2 : 1,
                        opacity: isPressed ? 0.4 : 0.2
                    }}
                    className="absolute -inset-4 rounded-full blur-2xl -z-10"
                    style={{ backgroundColor: activeTheme.colors.primary }}
                />
            </motion.button>
        </div>
    );
};
