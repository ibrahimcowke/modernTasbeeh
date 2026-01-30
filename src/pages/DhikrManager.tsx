import React from 'react';
import { motion } from 'framer-motion';
import { useTasbeehStore } from '../store/tasbeehStore';
import { useTheme } from '../themes/ThemeProvider';
import { Heart, Plus, ArrowLeft } from 'lucide-react';

interface DhikrManagerProps {
    onClose: () => void;
}

export const DhikrManager: React.FC<DhikrManagerProps> = ({ onClose }) => {
    const { dhikrs, activeDhikrId, setActiveDhikr, updateDhikr } = useTasbeehStore();
    const { activeTheme } = useTheme();

    return (
        <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-black flex flex-col"
        >
            <div
                className="absolute inset-x-0 top-0 h-32 opacity-20"
                style={{ background: `linear-gradient(to bottom, ${activeTheme.colors.primary}, transparent)` }}
            />

            {/* Header */}
            <header className="relative z-10 flex items-center justify-between p-6">
                <button onClick={onClose} className="p-3 rounded-2xl bg-white/5 border border-white/10">
                    <ArrowLeft className="w-6 h-6" />
                </button>
                <h2 className="text-xl font-bold">Dhikr Library</h2>
                <button className="p-3 rounded-2xl bg-white/5 border border-white/10 text-primary">
                    <Plus className="w-6 h-6" style={{ color: activeTheme.colors.primary }} />
                </button>
            </header>

            {/* List */}
            <div className="flex-1 overflow-y-auto px-8 pb-32">
                <div className="space-y-4">
                    {dhikrs.map((dhikr) => (
                        <motion.div
                            layout
                            key={dhikr.id}
                            onClick={() => {
                                setActiveDhikr(dhikr.id);
                                onClose();
                            }}
                            className={`p-6 rounded-[2rem] border transition-all cursor-pointer relative overflow-hidden ${activeDhikrId === dhikr.id
                                ? 'bg-white/[0.08] border-white/20'
                                : 'bg-white/[0.03] border-transparent hover:bg-white/5'
                                }`}
                        >
                            <div className="flex justify-between items-start mb-1">
                                <div className="flex flex-col">
                                    <span className="text-3xl font-black mb-1 tabular-nums">{dhikr.arabic}</span>
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">
                                        {dhikr.transliteration}
                                    </span>
                                </div>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        updateDhikr(dhikr.id, { isFavorite: !dhikr.isFavorite });
                                    }}
                                    className="p-3 rounded-2xl bg-white/5 border border-white/10"
                                >
                                    <Heart className={`w-4 h-4 ${dhikr.isFavorite ? 'fill-current' : 'opacity-20'}`} style={{ color: dhikr.isFavorite ? '#fde047' : 'white' }} />
                                </button>
                            </div>

                            <p className="text-xs font-medium text-white/30 italic mt-2">{dhikr.meaning}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Quick Add / Recommendation */}
            <div className="p-8 bg-black border-t border-white/5">
                <button className="w-full h-16 rounded-2xl bg-[#84cc16]/10 border border-[#84cc16]/20 text-[10px] font-black uppercase tracking-[0.4em] text-[#84cc16] flex items-center justify-center gap-3 active:scale-95 transition-all">
                    <Plus className="w-4 h-4" /> Add custom record
                </button>
            </div>
        </motion.div>
    );
};
