import React from 'react';
import { Home, BookOpen, BarChart3, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

interface BottomNavProps {
    activeTab: 'home' | 'dhikr' | 'analytics' | 'settings';
    onTabChange: (tab: 'home' | 'dhikr' | 'analytics' | 'settings') => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
    const tabs = [
        { id: 'home', icon: Home, label: 'Home' },
        { id: 'dhikr', icon: BookOpen, label: 'Dhikr' },
        { id: 'analytics', icon: BarChart3, label: 'Stats' },
        { id: 'settings', icon: Settings, label: 'Settings' },
    ] as const;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-40 px-6 pb-6 pt-2 select-none pointer-events-none">
            <div className="max-w-md mx-auto pointer-events-auto">
                <div className="bg-[#0a0f1d]/90 backdrop-blur-xl border border-white/5 rounded-[2rem] shadow-2xl p-2 flex justify-between items-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

                    {tabs.map((tab) => {
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => onTabChange(tab.id)}
                                className="relative flex flex-col items-center justify-center w-full h-14 gap-1 z-10 group"
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-pill"
                                        className="absolute inset-0 bg-white/5 rounded-[1.5rem]"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <tab.icon
                                    className={`w-5 h-5 transition-colors duration-300 ${isActive ? 'text-[#fde047]' : 'text-white/40 group-hover:text-white/60'
                                        }`}
                                    strokeWidth={isActive ? 2.5 : 2}
                                />
                                <span className={`text-[10px] font-bold transition-all duration-300 ${isActive ? 'text-white scale-100' : 'text-white/40 scale-90'
                                    }`}>
                                    {tab.label}
                                </span>
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-glow"
                                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-[#fde047]/20 blur-md rounded-full -z-10"
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
