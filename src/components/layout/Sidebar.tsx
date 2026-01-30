import React from 'react';
import { Home, BookOpen, BarChart3, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

interface SidebarProps {
    activeTab: 'home' | 'dhikr' | 'analytics' | 'settings';
    onTabChange: (tab: 'home' | 'dhikr' | 'analytics' | 'settings') => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
    const tabs = [
        { id: 'home', icon: Home, label: 'Home' },
        { id: 'dhikr', icon: BookOpen, label: 'Dhikr' },
        { id: 'analytics', icon: BarChart3, label: 'Stats' },
        { id: 'settings', icon: Settings, label: 'Settings' },
    ] as const;

    return (
        <div className="hidden md:flex flex-col w-20 lg:w-64 h-screen py-8 px-4 border-r border-white/5 bg-black/20 backdrop-blur-xl relative z-40">
            {/* Logo/Brand Area */}
            <div className="flex items-center gap-3 mb-12 px-2">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#fde047] to-[#84cc16] flex items-center justify-center shadow-lg shadow-yellow-500/20">
                    <div className="w-3 h-3 bg-black rounded-full" />
                </div>
                <h1 className="hidden lg:block text-lg font-black tracking-tight text-white">Tasbeeh<span className="text-[#fde047]">Pro</span></h1>
            </div>

            <nav className="flex-1 flex flex-col gap-2">
                {tabs.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => onTabChange(tab.id)}
                            className={`relative flex items-center h-12 px-3 rounded-xl transition-all group ${isActive ? 'bg-white/10' : 'hover:bg-white/5'
                                }`}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="sidebar-active"
                                    className="absolute left-0 w-1 h-6 bg-[#fde047] rounded-r-full"
                                />
                            )}
                            <tab.icon
                                className={`w-5 h-5 transition-colors duration-300 ${isActive ? 'text-[#fde047]' : 'text-white/40 group-hover:text-white/60'
                                    }`}
                            />
                            <span className={`hidden lg:block ml-4 text-sm font-bold transition-all duration-300 ${isActive ? 'text-white' : 'text-white/40'
                                }`}>
                                {tab.label}
                            </span>
                        </button>
                    );
                })}
            </nav>

            {/* Footer Area of Sidebar */}
            <div className="mt-auto hidden lg:block px-2">
                <p className="text-[10px] text-white/20 font-medium">v2.4.0 • Pro</p>
            </div>
        </div>
    );
};
