import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTasbeehStore } from '../../store/tasbeehStore';
import { Settings, RotateCcw } from 'lucide-react';

export const RealBeads: React.FC = () => {
    const { currentCount, increment, reset } = useTasbeehStore();

    const totalBeads = 33;
    const radius = 140;

    // Convert number to Arabic Numerals
    const toArabic = (n: number) => n.toLocaleString('ar-SA');

    return (
        <div className="relative w-full flex-1 min-h-[60vh] flex items-center justify-center bg-[#e0dfd6] overflow-hidden">
            {/* Background Atmosphere */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/[0.02] to-white/20 pointer-events-none" />

            {/* Scaled Container preserving aspect ratio */}
            <div className="relative w-[360px] h-[640px] max-w-full max-h-[80vh] flex items-center justify-center scale-90 sm:scale-100 origin-center">

                {/* The Spiritual String (Image 2) */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" viewBox="0 0 400 800">
                    <defs>
                        <radialGradient id="bead-gloss" cx="30%" cy="30%" r="50%">
                            <stop offset="0%" stopColor="white" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="white" stopOpacity="0" />
                        </radialGradient>
                    </defs>
                    {/* Top hanging string */}
                    <line x1="200" y1="50" x2="200" y2="150" stroke="white" strokeWidth="2" strokeOpacity="0.3" />

                    {/* Main loop structure */}
                    <path
                        d={`M 200 150 Q 240 150 280 190 A ${radius} ${radius} 0 1 1 120 190 Q 160 150 200 150`}
                        fill="none" stroke="white" strokeWidth="2" strokeOpacity="0.3" transform="translate(0, 50)"
                    />

                    {/* Bottom Tassel String */}
                    <line x1="200" y1="580" x2="200" y2="750" stroke="white" strokeWidth="2" strokeOpacity="0.3" />
                </svg>

                {/* Beads Container */}
                <div className="absolute inset-0 w-full h-full">
                    {Array.from({ length: totalBeads }).map((_, i) => {
                        // Position beads in a loop
                        // Center is roughly 200, 390 in the viewBox space (shifted down)
                        const angle = (i / totalBeads) * Math.PI * 2 + Math.PI / 6;
                        // Map 400px width to percentages to be safe? No, let's use pixels matching the viewBox since we scaled the parent.
                        const cx = 200;
                        const cy = 380; // Adjusted centerY

                        const x = Math.cos(angle) * radius + cx;
                        const y = Math.sin(angle) * (radius + 20) + cy;

                        const isPassed = (currentCount % totalBeads) > i;
                        const isTopBead = i === 0;
                        const beadType = isTopBead ? 'glowing' : (i % 3 === 0 ? 'wood' : 'frosted');

                        return (
                            <motion.div
                                key={i}
                                initial={false}
                                animate={{
                                    scale: isPassed ? 1.15 : 1,
                                    filter: isPassed ? 'brightness(1.1)' : 'brightness(1)'
                                }}
                                style={{ position: 'absolute', left: `${(x / 400) * 100}%`, top: `${(y / 800) * 100}%`, x: '-50%', y: '-50%' }}
                                className="pointer-events-none"
                            >
                                <div
                                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full shadow-lg relative transition-all duration-500
                                        ${beadType === 'glowing' ? 'bg-[#fff5e6] shadow-[0_0_20px_rgba(255,255,255,0.8)]' :
                                            beadType === 'wood' ? 'bg-[#b68d60] shadow-inner' :
                                                'bg-white/40 backdrop-blur-sm border border-white/30'
                                        }`}
                                >
                                    {/* Bead Highlight */}
                                    <div className="absolute inset-0 rounded-full" style={{ background: 'url(#bead-gloss)' }} />
                                    <div className="absolute top-1 left-2 w-2 h-2 rounded-full bg-white/40 blur-[1px]" />

                                    {isPassed && (
                                        <motion.div
                                            layoutId="bead-active-glow"
                                            className="absolute inset-0 bg-white/20 rounded-full"
                                            animate={{ opacity: [0.2, 0.5, 0.2] }}
                                            transition={{ duration: 1.5, repeat: Infinity }}
                                        />
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Center Content (Image 2) */}
                <motion.button
                    whileTap={{ scale: 0.96 }}
                    onClick={increment}
                    className="absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center justify-center outline-none select-none"
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentCount}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex flex-col items-center"
                        >
                            <span className="text-8xl sm:text-[120px] font-arabic text-[#2d5a57]/80 leading-none">
                                {toArabic(currentCount)}
                            </span>
                            <span className="text-xl sm:text-3xl font-arabic text-[#2d5a57]/40 -mt-2">ذكر الله</span>
                        </motion.div>
                    </AnimatePresence>
                </motion.button>
            </div>

            {/* Bottom Controls (Image 2) */}
            <div className="absolute bottom-16 w-full flex justify-center items-center gap-12 text-[#2d5a57]/40">
                <button onClick={reset} className="flex flex-col items-center gap-1 hover:text-[#2d5a57] transition-colors">
                    <RotateCcw className="w-6 h-6" />
                    <span className="text-[10px] uppercase font-bold tracking-widest">Reset</span>
                </button>
                <button className="flex flex-col items-center gap-1 hover:text-[#2d5a57] transition-colors">
                    <Settings className="w-6 h-6" />
                    <span className="text-[10px] uppercase font-bold tracking-widest">Settings</span>
                </button>
            </div>

            {/* Glowing Bottom Bead (Junction to Tassel) */}
            <div className="absolute bottom-[165px] left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#fff5e6] shadow-[0_0_20px_rgba(255,255,255,0.6)]" />
        </div>
    );
};
