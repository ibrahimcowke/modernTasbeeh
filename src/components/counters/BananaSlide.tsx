import React from 'react';
import { motion } from 'framer-motion';
import { useTasbeehStore } from '../../store/tasbeehStore';
import { useTheme } from '../../themes/ThemeProvider';

export const BananaSlide: React.FC = () => {
    const { currentCount, increment } = useTasbeehStore();
    const { activeTheme } = useTheme();

    return (
        <div className="relative w-full flex-1 min-h-[50vh] flex items-center justify-center">
            {/* The Vertical Rail */}
            <div className="relative w-32 h-[min(65vh,500px)] max-h-[500px] bg-white/[0.03] backdrop-blur-3xl rounded-[4rem] border border-white/5 shadow-inner flex flex-col items-center justify-end p-4 overflow-hidden">

                {/* Background Dynamic Pattern */}
                <div className="absolute inset-0 opacity-10 pointer-events-none flex flex-wrap gap-4 p-8">
                    {Array.from({ length: 40 }).map((_, i) => (
                        <div key={i} className="w-1 h-1 rounded-full bg-white" />
                    ))}
                </div>

                {/* The "Juicy" Slide Filling */}
                <motion.div
                    initial={false}
                    animate={{ height: `${(currentCount % 33) / 33 * 100}%` }}
                    className="absolute bottom-0 inset-x-0 w-full rounded-b-[4rem]"
                    style={{
                        background: `linear-gradient(to top, ${activeTheme.colors.primary}, ${activeTheme.colors.accent})`,
                        boxShadow: `0 0 40px ${activeTheme.colors.primary}44`
                    }}
                />

                {/* Hits the whole rail area */}
                <button
                    onClick={increment}
                    className="absolute inset-0 w-full h-full z-10 outline-none"
                    aria-label="Increment"
                />

                {/* The Capsule Visual */}
                <motion.div
                    whileTap={{ scale: 0.95 }}
                    className="relative w-24 h-40 rounded-[3rem] bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl flex flex-col items-center justify-center group z-0"
                >
                    <div className="mb-2 w-1.5 h-1.5 rounded-full bg-white/40" />
                    <span className="text-4xl font-black text-white">{currentCount % 33}</span>
                    <span className="text-[8px] uppercase font-bold tracking-[0.3em] text-white/40 mt-2">Level Up</span>

                    <div className="mt-2 w-8 h-1 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-white/40"
                            animate={{ width: `${(currentCount % 33) / 33 * 100}%` }}
                        />
                    </div>
                </motion.div>
            </div>

            {/* Side Floating Data - Responsive Position */}
            <div className="absolute right-4 bottom-4 md:right-auto md:bottom-auto md:left-[calc(50%+100px)] flex flex-col md:flex-col gap-4 md:gap-8 pointer-events-none">
                <div className="flex flex-col items-end md:items-start bg-black/20 md:bg-transparent p-2 rounded-lg md:p-0 backdrop-blur-sm md:backdrop-blur-none border border-white/5 md:border-none">
                    <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-white/40">Session</span>
                    <span className="text-xl md:text-2xl font-black text-white/80">{currentCount}</span>
                </div>
                <div className="flex flex-col items-end md:items-start bg-black/20 md:bg-transparent p-2 rounded-lg md:p-0 backdrop-blur-sm md:backdrop-blur-none border border-white/5 md:border-none">
                    <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-white/40">Goal</span>
                    <span className="text-xl md:text-2xl font-black text-white/80">33</span>
                </div>
            </div>
        </div>
    );
};
