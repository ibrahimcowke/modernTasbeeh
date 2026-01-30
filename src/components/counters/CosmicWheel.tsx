import { motion } from 'framer-motion';
import { useTasbeehStore } from '../../store/tasbeehStore';
import { THEMES } from '../../themes/themeConfig';

export const CosmicWheel = () => {
    const { currentCount, activeTheme } = useTasbeehStore();
    const theme = THEMES.find(t => t.id === activeTheme);
    const primaryColor = theme?.colors.primary || '#fde047';
    const accentColor = theme?.colors.accent || '#84cc16';
    const glowColor = theme?.glowColor || 'rgba(253, 224, 71, 0.4)';

    return (
        <div className="relative w-72 h-72 flex items-center justify-center">
            {/* Outer Rotating Ring */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-white/5"
            >
                {[...Array(8)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-2 h-2 rounded-full bg-white/20"
                        style={{
                            top: '50%',
                            left: '50%',
                            transform: `rotate(${i * 45}deg) translate(140px, -50%)`,
                        }}
                    />
                ))}
            </motion.div>

            {/* Inner Counter-Rotating Ring */}
            <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 rounded-full border border-white/10"
            >
                {[...Array(12)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 rounded-full"
                        style={{
                            backgroundColor: i % 2 === 0 ? primaryColor : accentColor,
                            top: '50%',
                            left: '50%',
                            transform: `rotate(${i * 30}deg) translate(120px, -50%)`,
                            boxShadow: `0 0 10px ${i % 2 === 0 ? primaryColor : accentColor}`
                        }}
                    />
                ))}
            </motion.div>

            {/* Pulse Effect */}
            <motion.div
                key={currentCount}
                initial={{ scale: 0.8, opacity: 0.8 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/5 to-transparent blur-xl"
                style={{ backgroundColor: glowColor }}
            />

            {/* Central Display */}
            <div className="relative z-10 w-48 h-48 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex flex-col items-center justify-center shadow-2xl">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/5 to-transparent opacity-50" />
                <motion.div
                    key={currentCount}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex flex-col items-center"
                >
                    <span
                        className="text-6xl font-black tracking-tighter drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                        style={{ color: primaryColor }}
                    >
                        {currentCount}
                    </span>
                    <span className="text-xs text-white/40 font-bold tracking-[0.3em] uppercase mt-2">Count</span>
                </motion.div>
            </div>
        </div>
    );
};
