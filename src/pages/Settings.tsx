import React from 'react';
import { motion } from 'framer-motion';
import { useTasbeehStore, CounterShape } from '../store/tasbeehStore';
import { THEMES } from '../themes/themeConfig';
import { Volume2, Moon, LayoutGrid, Zap, X, Settings as SettingsIcon } from 'lucide-react';

interface SettingsProps {
    onClose: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ onClose }) => {
    const {
        activeTheme, setTheme, counterShape, setCounterShape,
        soundEnabled, hapticEnabled
    } = useTasbeehStore();

    const counterShapes: { id: CounterShape; label: string }[] = [
        { id: 'nano-pulse', label: 'Nano Pulse' },
        { id: 'banana-slide', label: 'Banana Slide' },
        { id: 'pro-orb', label: 'Pro Orb' },
        { id: 'liquid-mercury', label: 'Liquid Mercury' },
        { id: 'galaxy-spiral', label: 'Galaxy Spiral' },
        { id: 'quantum-cloud', label: 'Quantum Cloud' },
        { id: 'ornate-sphere', label: 'Ornate Sphere' },
        { id: 'digital-beads', label: 'Digital Beads' },
        { id: 'zen-void', label: 'Zen Void' },
        { id: 'mandala', label: 'Ornate Mandala' },
        { id: 'slider', label: 'Pill Stack' },
        { id: 'ethereal', label: 'Ethereal Ring' },
        { id: 'beads', label: 'Real Beads' },
        { id: 'stones', label: 'Zen Stones' },
        { id: 'tap', label: 'Minimal Tap' },
        { id: 'cosmic-wheel', label: 'Cosmic Wheel' },
        { id: 'holo-wave', label: 'Holo Wave' }
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/60 backdrop-blur-md"
                onClick={onClose}
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="relative z-50 w-full max-w-md max-h-[85vh] bg-[#0a0a0a] rounded-[2rem] border border-white/10 shadow-2xl flex flex-col overflow-hidden"
            >
                {/* Compact Header */}
                <header className="relative z-10 flex items-center justify-between px-6 py-5 border-b border-white/5 bg-white/[0.02]">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                            <SettingsIcon className="w-4 h-4 text-white/60" />
                        </div>
                        <div>
                            <h2 className="text-sm font-black tracking-tight text-white uppercase">Settings</h2>
                            <p className="text-[10px] font-medium text-white/40 uppercase tracking-widest">Preferences</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors active:scale-95 border border-white/5"
                    >
                        <X className="w-4 h-4 text-white/60" />
                    </button>
                </header>

                {/* Content */}
                <div className="relative z-10 flex-1 overflow-y-auto overflow-x-hidden p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                    {/* Interaction Style */}
                    <section>
                        <div className="flex items-center gap-2 mb-3 px-1">
                            <LayoutGrid className="w-3 h-3 text-[#fde047]" />
                            <h3 className="text-[9px] uppercase font-bold tracking-[0.2em] text-white/50">Style</h3>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            {counterShapes.map((shape) => (
                                <button
                                    key={shape.id}
                                    onClick={() => setCounterShape(shape.id)}
                                    className={`relative group overflow-hidden p-2.5 rounded-lg border transition-all flex flex-col gap-1.5 ${counterShape === shape.id
                                        ? 'bg-white/10 border-[#fde047]/50'
                                        : 'bg-white/[0.02] border-white/5 hover:bg-white/5'
                                        }`}
                                >
                                    <div className="flex items-center justify-between w-full">
                                        <div className={`w-1.5 h-1.5 rounded-full ${counterShape === shape.id ? 'bg-[#fde047]' : 'bg-white/10'}`} />
                                        {counterShape === shape.id && (
                                            <motion.div layoutId="active-dot" className="w-1 h-1 rounded-full bg-[#fde047]" />
                                        )}
                                    </div>
                                    <span className={`text-[9px] font-bold uppercase tracking-wider text-left ${counterShape === shape.id ? 'text-white' : 'text-white/40'}`}>
                                        {shape.label}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Themes */}
                    <section>
                        <div className="flex items-center gap-2 mb-3 px-1">
                            <Moon className="w-3 h-3 text-[#84cc16]" />
                            <h3 className="text-[9px] uppercase font-bold tracking-[0.2em] text-white/50">Theme</h3>
                        </div>
                        <div className="grid grid-cols-1 gap-1.5">
                            {THEMES.map((theme) => (
                                <button
                                    key={theme.id}
                                    onClick={() => setTheme(theme.id)}
                                    className={`w-full p-2.5 rounded-lg flex items-center gap-3 transition-all border ${activeTheme === theme.id
                                        ? 'bg-white/10 border-white/20'
                                        : 'bg-transparent border-transparent hover:bg-white/5'
                                        }`}
                                >
                                    <div
                                        className="w-6 h-6 rounded shadow-sm border border-white/10"
                                        style={{ background: theme.colors.background }}
                                    />
                                    <div className="flex-1 text-left">
                                        <p className={`text-[10px] font-bold tracking-wide ${activeTheme === theme.id ? 'text-white' : 'text-white/70'}`}>
                                            {theme.name}
                                        </p>
                                    </div>
                                    {activeTheme === theme.id && <div className="w-1 h-1 rounded-full bg-[#fde047]" />}
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Feedback */}
                    <section className="bg-white/[0.02] rounded-xl p-3 border border-white/5 space-y-3">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Volume2 className="w-3 h-3 text-white/60" />
                                <span className="text-[10px] font-bold text-white/70">Sound</span>
                            </div>
                            <button
                                onClick={() => useTasbeehStore.setState({ soundEnabled: !soundEnabled })}
                                className={`w-8 h-5 rounded-full transition-colors relative ${soundEnabled ? 'bg-[#fde047]' : 'bg-white/10'}`}
                            >
                                <motion.div
                                    animate={{ x: soundEnabled ? 14 : 2 }}
                                    className={`w-4 h-4 rounded-full mt-0.5 shadow-sm ${soundEnabled ? 'bg-black' : 'bg-white/40'}`}
                                />
                            </button>
                        </div>
                        <div className="h-[1px] bg-white/5" />
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Zap className="w-3 h-3 text-white/60" />
                                <span className="text-[10px] font-bold text-white/70">Haptics</span>
                            </div>
                            <button
                                onClick={() => useTasbeehStore.setState({ hapticEnabled: !hapticEnabled })}
                                className={`w-8 h-5 rounded-full transition-colors relative ${hapticEnabled ? 'bg-[#84cc16]' : 'bg-white/10'}`}
                            >
                                <motion.div
                                    animate={{ x: hapticEnabled ? 14 : 2 }}
                                    className={`w-4 h-4 rounded-full mt-0.5 shadow-sm ${hapticEnabled ? 'bg-black' : 'bg-white/40'}`}
                                />
                            </button>
                        </div>
                    </section>
                </div>
            </motion.div>
        </div>
    );
};
