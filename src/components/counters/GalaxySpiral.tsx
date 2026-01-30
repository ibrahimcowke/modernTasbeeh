import React from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useTasbeehStore } from '../../store/tasbeehStore';
import { useTheme } from '../../themes/ThemeProvider';

export const GalaxySpiral: React.FC = () => {
    const { currentCount, increment } = useTasbeehStore();
    const { activeTheme } = useTheme();
    const controls = useAnimation();

    const handleTap = async () => {
        increment();
        await controls.start({
            scale: [1, 0.95, 1.05, 1],
            rotate: "+=45",
            transition: { duration: 0.5, ease: "circOut" }
        });
    };

    // Generate Spiral Arms
    const particles = Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        angle: (i * 0.5), // Radiansish
        radius: 30 + (i * 4),
        size: 2 + (i * 0.1),
        delay: i * 0.02
    }));

    return (
        <div className="relative w-[80vmin] h-[80vmin] max-w-[320px] max-h-[320px] flex items-center justify-center">
            {/* Background Glow */}
            <div
                className="absolute inset-0 rounded-full blur-[60px] opacity-20"
                style={{ background: activeTheme.colors.primary }}
            />

            {/* Rotating Spiral Container */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 flex items-center justify-center"
            >
                {/* Arm 1 */}
                {particles.map((p) => (
                    <div
                        key={`p1-${p.id}`}
                        className="absolute rounded-full"
                        style={{
                            width: p.size,
                            height: p.size,
                            backgroundColor: activeTheme.colors.primary,
                            transform: `rotate(${p.angle}rad) translateX(${p.radius}px)`,
                            boxShadow: `0 0 5px ${activeTheme.glowColor}`
                        }}
                    />
                ))}
                {/* Arm 2 (Offset) */}
                {particles.map((p) => (
                    <div
                        key={`p2-${p.id}`}
                        className="absolute rounded-full"
                        style={{
                            width: p.size,
                            height: p.size,
                            backgroundColor: activeTheme.colors.accent,
                            transform: `rotate(${p.angle + 2.09}rad) translateX(${p.radius}px)`, // +120deg
                            boxShadow: `0 0 5px ${activeTheme.glowColor}`
                        }}
                    />
                ))}
                {/* Arm 3 (Offset) */}
                {particles.map((p) => (
                    <div
                        key={`p3-${p.id}`}
                        className="absolute rounded-full opacity-50"
                        style={{
                            width: p.size,
                            height: p.size,
                            backgroundColor: 'white',
                            transform: `rotate(${p.angle + 4.18}rad) translateX(${p.radius}px)`, // +240deg
                        }}
                    />
                ))}
            </motion.div>

            {/* Center Button */}
            <motion.button
                onClick={handleTap}
                animate={controls}
                whileTap={{ scale: 0.9 }}
                className="relative z-10 w-32 h-32 rounded-full flex items-center justify-center backdrop-blur-md border border-white/10 group overflow-hidden"
                style={{
                    background: `radial-gradient(circle at 30% 30%, ${activeTheme.colors.surface}, ${activeTheme.colors.background})`,
                    boxShadow: `0 0 30px ${activeTheme.glowColor}`
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-50" />

                <span
                    className="text-4xl font-black tabular-nums z-10"
                    style={{ color: activeTheme.colors.text }}
                >
                    {currentCount}
                </span>

                {/* Ring Pulse */}
                <motion.div
                    className="absolute inset-0 rounded-full border-2 opacity-50"
                    style={{ borderColor: activeTheme.colors.primary }}
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 3, repeat: Infinity }}
                />
            </motion.button>
        </div>
    );
};
