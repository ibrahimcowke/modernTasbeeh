import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTasbeehStore } from '../../store/tasbeehStore';
import { useTheme } from '../../themes/ThemeProvider';

interface Particle {
    id: string;
    x: number;
    y: number;
    color: string;
}

export const DuaParticles: React.FC = () => {
    const { currentCount } = useTasbeehStore();
    const { activeTheme } = useTheme();
    const [particles, setParticles] = useState<Particle[]>([]);

    useEffect(() => {
        if (currentCount > 0) {
            // Spawn particles
            const count = 5 + Math.floor(Math.random() * 5); // 5-10 particles
            const newParticles: Particle[] = [];
            const timestamp = Date.now();

            for (let i = 0; i < count; i++) {
                newParticles.push({
                    id: `${timestamp}-${i}-${Math.random().toString(36).substr(2, 9)}`,
                    x: (Math.random() - 0.5) * 100, // spread
                    y: 0,
                    color: i % 2 === 0 ? activeTheme.colors.primary : activeTheme.colors.accent
                });
            }

            setParticles(prev => [...prev, ...newParticles]);

            // Cleanup after animation
            setTimeout(() => {
                setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
            }, 2000);
        }
    }, [currentCount, activeTheme.colors]);

    return (
        <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden">
            <AnimatePresence>
                {particles.map(p => (
                    <motion.div
                        key={p.id}
                        initial={{ opacity: 1, x: p.x, y: 0, scale: 0.5 }}
                        animate={{
                            opacity: 0,
                            y: -200 - Math.random() * 100,
                            x: p.x + (Math.random() - 0.5) * 50,
                            scale: 0
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="absolute w-2 h-2 rounded-full blur-[2px]"
                        style={{ backgroundColor: p.color, boxShadow: `0 0 10px ${p.color}` }}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
};
