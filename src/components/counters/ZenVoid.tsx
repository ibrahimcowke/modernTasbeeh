import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTasbeehStore } from '../../store/tasbeehStore';

export const ZenVoid: React.FC = () => {
    const { currentCount, increment } = useTasbeehStore();

    return (
        <div className="relative w-full h-[450px] flex items-center justify-center">
            <motion.button
                whileTap={{ scale: 0.99 }}
                onClick={increment}
                className="relative w-full h-full flex items-center justify-center outline-none group"
            >
                {/* Deep Void Layer */}
                <div className="absolute w-[280px] h-[280px] rounded-[3rem] bg-gradient-to-br from-white/5 to-transparent border border-white/5 flex items-center justify-center overflow-hidden">
                    {/* Distant Star-like pulse */}
                    <motion.div
                        animate={{
                            scale: [1, 2, 1],
                            opacity: [0.05, 0.1, 0.05]
                        }}
                        transition={{ duration: 10, repeat: Infinity }}
                        className="absolute w-full h-full bg-white rounded-full blur-[60px]"
                    />

                    {/* Central Infinity Display */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentCount}
                            initial={{ opacity: 0, letterSpacing: '0.5em' }}
                            animate={{ opacity: 1, letterSpacing: '0em' }}
                            className="flex flex-col items-center"
                        >
                            <span className="text-9xl font-thin text-white">
                                {currentCount}
                            </span>
                            <div className="h-[1px] w-8 bg-white/20 my-4" />
                            <span className="text-[8px] uppercase tracking-[1em] text-white/20 font-black">Void State</span>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Framing Accents */}
                <div className="absolute w-[320px] h-[320px] border border-white/5 rounded-[4rem] pointer-events-none" />
                <div className="absolute w-[360px] h-[360px] border border-white/[0.02] rounded-[5rem] pointer-events-none" />

                {/* Minimal Progress Indicator */}
                <div className="absolute bottom-10 flex gap-1 items-center">
                    {Array.from({ length: 33 }).map((_, i) => (
                        <div
                            key={i}
                            className={`w-1 h-3 rounded-full transition-all duration-500 ${i < (currentCount % 33) ? 'bg-white opacity-40 h-6' : 'bg-white/10'}`}
                        />
                    ))}
                </div>
            </motion.button>
        </div>
    );
};
