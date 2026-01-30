import React from 'react';
import { motion } from 'framer-motion';
import { useTasbeehStore } from '../../store/tasbeehStore';
import { Settings, RotateCcw } from 'lucide-react';

export const ZenStonesCounter: React.FC = () => {
    const { currentCount, increment, reset } = useTasbeehStore();

    // Convert number to Arabic Numerals
    const toArabic = (n: number) => n.toLocaleString('ar-SA');

    return (
        <div className="relative w-full flex-1 min-h-[500px] flex flex-col items-center justify-center overflow-hidden bg-[#8c7e6a]">
            {/* Textured Background Overlay (Image 3) */}
            <div className="absolute inset-0 opacity-20 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/20" />

            {/* Counter Header (Image 3) */}
            <div className="relative z-10 flex flex-col items-center mb-12 select-none">
                <span className="text-8xl font-arabic text-white mb-2">{toArabic(currentCount)}</span>
                <div className="px-6 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                    <span className="text-xl font-arabic text-white/80">تسبيح</span>
                </div>
            </div>

            <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={increment}
                className="relative w-80 h-96 flex items-center justify-center group outline-none scale-75 sm:scale-100"
            >
                {/* Image 3: The Glowing White Halo (Progress Ring) */}
                <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full p-4 overflow-visible">
                    <circle
                        cx="50" cy="50" r="48"
                        fill="none"
                        stroke="white"
                        strokeWidth="0.5"
                        strokeOpacity="0.1"
                    />
                    <motion.circle
                        cx="50" cy="50" r="48"
                        fill="none"
                        stroke="white"
                        strokeWidth="2"
                        strokeDasharray="301.59"
                        strokeDashoffset={301.59 * (1 - (currentCount % 33) / 33)}
                        strokeOpacity="0.8"
                        strokeLinecap="round"
                        style={{ filter: 'drop-shadow(0 0 15px white)' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 100 }}
                    />
                </svg>

                {/* Stacked Stones (Image 3 exact colors & positions) */}
                <div className="relative flex flex-col items-center gap-0 filter drop-shadow-[0_30px_50px_rgba(0,0,0,0.5)]">
                    {/* Top Stone - Grey */}
                    <motion.div
                        animate={{ y: [0, -3, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        className="w-48 h-24 bg-[#7a7a7a] rounded-[55%_45%_50%_50%] shadow-[inset_0_4px_10px_rgba(255,255,255,0.2),inset_0_-4px_10px_rgba(0,0,0,0.3)] z-30"
                    />

                    {/* Middle Stone - Brown (Image 3 focal point) */}
                    <motion.div
                        animate={{ y: [0, -1, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                        className="w-64 h-32 bg-[#8c5a3c] rounded-[50%_50%_45%_55%] -mt-8 shadow-[inset_0_4px_10px_rgba(255,255,255,0.2),inset_0_-4px_10px_rgba(0,0,0,0.3)] z-20"
                    />

                    {/* Bottom Stone - Cream/Tan */}
                    <div className="w-60 h-28 bg-[#d6bc9f] rounded-[45%_55%_50%_50%] -mt-10 shadow-[inset_0_4px_10px_rgba(255,255,255,0.3),inset_0_-4px_10px_rgba(0,0,0,0.2)] z-10" />
                </div>
            </motion.button>

            {/* Bottom Section (Image 3) */}
            <div className="relative z-10 flex flex-col items-center mt-8 select-none">
                <div className="h-[2px] w-20 bg-white/10 mb-4" />
                <span className="text-3xl font-arabic text-white/50">ذكر اليوم</span>
            </div>

            {/* Controls (Image 3 context) */}
            <div className="absolute bottom-12 w-full flex justify-center gap-16 text-white/40">
                <button onClick={reset} className="hover:text-white transition-colors">
                    <RotateCcw className="w-8 h-8" />
                </button>
                <button className="hover:text-white transition-colors">
                    <Settings className="w-8 h-8" />
                </button>
            </div>
        </div>
    );
};
