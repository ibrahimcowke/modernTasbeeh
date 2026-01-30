import React, { createContext, useContext, useEffect, ReactNode } from 'react';
import { THEMES } from './themeConfig';
import { useTasbeehStore } from '../store/tasbeehStore';

interface ThemeContextType {
    activeTheme: typeof THEMES[0];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const activeThemeId = useTasbeehStore((state) => state.activeTheme);
    const theme = THEMES.find((t) => t.id === activeThemeId) || THEMES[0];

    useEffect(() => {
        const root = document.documentElement;
        const colors = theme.colors;

        // Set CSS variables for Tailwind and other components
        root.style.setProperty('--bg-color', colors.background);
        root.style.setProperty('--surface-color', colors.surface);
        root.style.setProperty('--primary-color', colors.primary);
        root.style.setProperty('--secondary-color', colors.secondary);
        root.style.setProperty('--accent-color', colors.accent);
        root.style.setProperty('--text-color', colors.text);
        root.style.setProperty('--muted-color', colors.muted);
        root.style.setProperty('--border-color', colors.border);
        root.style.setProperty('--glow-color', theme.glowColor);

        // Also set body background
        document.body.style.backgroundColor = colors.background;
        document.body.style.color = colors.text;
        document.body.className = theme.id;
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ activeTheme: theme }}>
            <div className="min-h-screen transition-colors duration-500" style={{ backgroundColor: theme.colors.background }}>
                {children}
            </div>
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) throw new Error('useTheme must be used within ThemeProvider');
    return context;
};
