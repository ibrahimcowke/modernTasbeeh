import React from 'react';
import { motion } from 'framer-motion';
import { useTasbeehStore } from '../../store/tasbeehStore';

export const PillSlider: React.FC = () => {
    const { currentCount, increment } = useTasbeehStore();

    // Arabic numbers for the capsules
    const arabicNumbers = ['١٠', '٩', '٨', '٧', '٦', '٥', '٤', '٣', '٢', '١'];

    return (
        <div className="relative w-full flex-1 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#8ed1cc] to-[#f4d4b1]">
            {/* Background Dot Pattern (Image 1) */}
            <div className="absolute inset-0 opacity-20 pointer-events-none"
                style={{ backgroundImage: `radial-gradient(circle at 1.5px 1.5px, #2d5a57 1px, transparent 0)`, backgroundSize: '24px 24px' }}
            />

            {/* Header Text (Image 1) */}
            <div className="relative z-10 flex flex-col items-center mb-4 text-[#2d5a57] shrink-0">
                <h2 className="text-4xl md:text-5xl font-arabic mb-1">ذكر الله</h2>
                <p className="text-sm md:text-base font-medium tracking-wide opacity-70">{currentCount} Count</p>
            </div>

            {/* Main Capsule Container (Image 1) */}
            <div className="relative w-full max-w-xs h-[min(65vh,500px)] bg-white/20 backdrop-blur-3xl rounded-[4rem] border border-white/40 shadow-[0_20px_50px_rgba(0,0,0,0.1),inset_0_2px_10px_rgba(255,255,255,0.5)] flex flex-col items-center py-2 overflow-hidden shrink-1 mx-4">

                {/* Scrollable/Interactive Column */}
                <div className="flex flex-col items-center gap-2 w-full h-full overflow-y-auto no-scrollbar pt-2 px-2 pb-10">

                    {/* Top Status Capsule */}
                    <div className="shrink-0 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white/60 shadow-inner flex flex-col items-center justify-center border border-white/60 mb-2">
                        <span className="text-2xl sm:text-3xl font-bold text-[#2d5a57]">{currentCount}</span>
                        <span className="text-[9px] uppercase tracking-widest opacity-60 text-[#2d5a57]">Count</span>
                    </div>

                    {/* Interaction Buttons (Capsules) */}
                    {arabicNumbers.map((num, i) => {
                        const isActive = (currentCount % 10) === (10 - i) || (currentCount % 10 === 0 && i === 0);
                        return (
                            <motion.button
                                key={i}
                                whileTap={{ scale: 0.95 }}
                                onClick={increment}
                                className={`shrink-0 relative w-28 sm:w-32 h-12 rounded-full border transition-all duration-300 flex items-center justify-center overflow-hidden
                                    ${isActive
                                        ? 'bg-[#8ed1cc] border-[#5fa49f] shadow-lg scale-105'
                                        : 'bg-white/40 border-white/40 opacity-60'
                                    }`}
                            >
                                <span className={`text-xl font-arabic ${isActive ? 'text-white' : 'text-[#2d5a57]'}`}>
                                    {num}
                                </span>
                                {isActive && (
                                    <motion.div
                                        layoutId="pill-glow"
                                        className="absolute inset-0 bg-white/20 blur-md pointer-events-none"
                                    />
                                )}
                            </motion.button>
                        );
                    })}
                </div>

                {/* Bottom Shadow/Fade */}
                <div className="absolute bottom-0 inset-x-0 h-10 bg-gradient-to-t from-white/40 to-transparent pointer-events-none" />
            </div>

            {/* Floating Star Ornament (Image 1 bottom right) */}
            <div className="absolute bottom-8 right-8 text-[#2d5a57] opacity-40">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
                </svg>
            </div>
        </div>
    );
};
