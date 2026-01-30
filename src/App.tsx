import { useState } from 'react';
import { ThemeProvider } from './themes/ThemeProvider';
import { useTasbeehStore } from './store/tasbeehStore';
import { AnimatePresence, motion } from 'framer-motion';
import { MandalaCounter } from './components/counters/MandalaCounter';
import { PillSlider } from './components/counters/PillSlider';
import { EtherealRing } from './components/counters/EtherealRing';
import { MinimalTapZone } from './components/counters/MinimalTapZone';
import { ZenStonesCounter } from './components/counters/ZenStones';
import { RealBeads } from './components/counters/RealBeads';
import { NanoPulse } from './components/counters/NanoPulse';
import { BananaSlide } from './components/counters/BananaSlide';
import { ProOrb } from './components/counters/ProOrb';
import { DigitalBeads } from './components/counters/DigitalBeads';
import { ZenVoid } from './components/counters/ZenVoid';
import { CosmicWheel } from './components/counters/CosmicWheel';
import { HoloWave } from './components/counters/HoloWave';
import { LiquidMercury } from './components/counters/LiquidMercury';
import { QuantumCloud } from './components/counters/QuantumCloud';
import { OrnateSphere } from './components/counters/OrnateSphere';
import { GalaxySpiral } from './components/counters/GalaxySpiral';
import { DhikrManager } from './pages/DhikrManager';
import { Settings } from './pages/Settings';
import { Analytics } from './pages/Analytics';
import { RotateCcw } from 'lucide-react';
import { Sidebar } from './components/layout/Sidebar';
import { BottomNav } from './components/layout/BottomNav';
import { triggerHaptic, playSoftClick } from './utils/feedback';
import { DuaParticles } from './components/effects/DuaParticles';
import { useIdle } from './hooks/useIdle';

function App() {
    const { increment, reset, activeDhikrId, dhikrs, counterShape, soundEnabled, hapticEnabled } = useTasbeehStore();
    const [activeTab, setActiveTab] = useState<'home' | 'dhikr' | 'analytics' | 'settings'>('home');
    const isIdle = useIdle(3000);

    const activeDhikr = dhikrs.find(d => d.id === activeDhikrId);

    const handleIncrement = () => {
        increment();
        if (hapticEnabled) triggerHaptic(15);
        if (soundEnabled) playSoftClick();
    };

    const renderCounter = () => {
        switch (counterShape) {
            case 'nano-pulse': return <NanoPulse />;
            case 'banana-slide': return <BananaSlide />;
            case 'pro-orb': return <ProOrb />;
            case 'digital-beads': return <DigitalBeads />;
            case 'zen-void': return <ZenVoid />;
            case 'mandala': return <MandalaCounter />;
            case 'slider': return <PillSlider />;
            case 'ethereal': return <EtherealRing />;
            case 'tap': return <MinimalTapZone />;
            case 'stones': return <ZenStonesCounter />;
            case 'beads': return <RealBeads />;
            case 'cosmic-wheel': return <CosmicWheel />;
            case 'holo-wave': return <HoloWave />;
            case 'liquid-mercury': return <LiquidMercury />;
            case 'galaxy-spiral': return <GalaxySpiral />;
            case 'quantum-cloud': return <QuantumCloud />;
            case 'ornate-sphere': return <OrnateSphere />;
            default: return <NanoPulse />;
        }
    };

    const isMinimal = counterShape === 'tap';

    return (
        <ThemeProvider>
            <div className="relative h-[100dvh] w-full flex flex-col md:flex-row overflow-hidden transition-colors duration-500">
                {/* Pro Background Accents */}
                <div className="absolute inset-0 z-0 pointer-events-none">
                    <motion.div
                        animate={{
                            scale: [1, 1.1, 1],
                            opacity: [0.05, 0.1, 0.05]
                        }}
                        transition={{ duration: 8, repeat: Infinity }}
                        className="absolute -top-[10%] -right-[10%] w-[60%] h-[60%] blur-[120px] rounded-full bg-[#fde047]"
                    />
                    <div className="absolute -bottom-[20%] -left-[10%] w-[70%] h-[70%] blur-[150px] rounded-full bg-[#84cc16] opacity-10" />
                </div>

                <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

                {/* Main Content Area */}
                <div className="flex-1 flex flex-col h-full relative z-10 p-4 pb-28 md:p-6 text-center overflow-y-auto md:overflow-hidden">

                    {/* Glass Header - Minimal Version (Autohide) */}
                    {!isMinimal && (
                        <motion.header
                            initial={{ opacity: 1, y: 0 }}
                            animate={{ opacity: isIdle ? 0 : 1, y: isIdle ? -20 : 0 }}
                            transition={{ duration: 0.5 }}
                            className="w-full max-w-5xl mx-auto flex justify-between items-center z-20 pt-4 px-2"
                        >
                            <div className="flex flex-col items-start">
                                <h2 className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mb-1">Focusing On</h2>
                                <div className="flex items-center gap-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#fde047] shadow-[0_0_10px_#fde047]" />
                                    <h1 className="text-xl font-black tracking-tight">{activeDhikr?.arabic}</h1>
                                </div>
                            </div>
                        </motion.header>
                    )}

                    {/* Main Interaction Hub */}
                    <main className={`flex-1 w-full flex flex-col items-center justify-center ${isMinimal ? 'absolute inset-0 z-10' : 'relative z-10 py-6'}`}>
                        <DuaParticles />
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={counterShape}
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 1.05, y: -20 }}
                                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                                className="w-full flex justify-center items-center flex-1 z-10"
                            >
                                {renderCounter()}
                            </motion.div>
                        </AnimatePresence>

                        {!isMinimal && (
                            <motion.div
                                animate={{ opacity: isIdle ? 0 : 1 }}
                                transition={{ duration: 0.5 }}
                                className="mt-2 flex flex-col items-center gap-2 max-w-[85%] text-center relative z-20 shrink-0"
                            >
                                <div className="h-[1px] w-8 bg-white/10" />
                                <p className="text-sm font-medium text-white/70 leading-relaxed italic">{activeDhikr?.meaning}</p>
                            </motion.div>
                        )}
                    </main>

                    {/* Pro Navigation Footer - Compact Control Bar */}
                    {!isMinimal && (
                        <motion.footer
                            initial={{ opacity: 1, y: 0 }}
                            animate={{ opacity: isIdle ? 0 : 1, y: isIdle ? 20 : 0 }}
                            transition={{ duration: 0.5 }}
                            className="w-full max-w-lg mx-auto z-20 mb-2 shrink-0 px-4"
                        >
                            <div className="flex items-center gap-3 p-2 rounded-full bg-black/20 backdrop-blur-md border border-white/5">
                                {/* Reset Button */}
                                <button
                                    onClick={reset}
                                    className="p-3 rounded-full hover:bg-white/10 text-white/40 hover:text-white transition-colors"
                                    aria-label="Reset"
                                >
                                    <RotateCcw className="w-4 h-4" />
                                </button>

                                {/* Main Pulse Button */}
                                <button
                                    onClick={handleIncrement}
                                    className="flex-1 h-12 rounded-full bg-gradient-to-r from-[#fde047]/10 to-[#84cc16]/10 border border-white/10 active:scale-[0.98] transition-all hover:border-white/30 hover:bg-white/5 flex items-center justify-center gap-3 group relative overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#fde047] shadow-[0_0_8px_#fde047] animate-pulse" />
                                    <span className="text-sm font-black uppercase tracking-[0.2em] text-white/90">Tap Dhikr</span>
                                </button>

                                {/* Auto Mode Button (Placeholder for now) */}
                                <button
                                    className="px-4 py-3 rounded-full hover:bg-white/10 text-white/40 hover:text-white transition-colors"
                                >
                                    <span className="text-[10px] font-black uppercase tracking-wider">Auto</span>
                                </button>
                            </div>
                        </motion.footer>
                    )}
                </div>

                <div className="md:hidden">
                    <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
                </div>

                <AnimatePresence>
                    {activeTab === 'dhikr' && (
                        <DhikrManager key="dhikr" onClose={() => setActiveTab('home')} />
                    )}
                    {activeTab === 'settings' && (
                        <Settings key="settings" onClose={() => setActiveTab('home')} />
                    )}
                    {activeTab === 'analytics' && (
                        <Analytics key="analytics" onClose={() => setActiveTab('home')} />
                    )}
                </AnimatePresence>
            </div>
        </ThemeProvider>
    );
}

export default App;
