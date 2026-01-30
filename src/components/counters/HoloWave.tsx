import { motion } from 'framer-motion';
import { useTasbeehStore } from '../../store/tasbeehStore';
import { THEMES } from '../../themes/themeConfig';

export const HoloWave = () => {
    const { currentCount, activeTheme } = useTasbeehStore();
    const theme = THEMES.find(t => t.id === activeTheme);
    const primaryColor = theme?.colors.primary || '#fde047';

    // Generate wave bars
    const bars = [...Array(20)].map((_, i) => i);

    return (
        <div className="relative w-80 h-64 flex items-center justify-center overflow-hidden rounded-3xl bg-black/20 border border-white/5 backdrop-blur-sm">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] opacity-30" />

            <div className="flex items-end justify-center gap-1.5 h-32 w-full px-8 mb-8">
                {bars.map((i) => {
                    // Calculate height based on index and current count to create wave effect
                    const phase = (currentCount % 10) * 0.5;
                    const height = 20 + Math.sin(i * 0.5 + phase) * 15 + Math.random() * 10;

                    return (
                        <motion.div
                            key={i}
                            animate={{
                                height: [height + 'px', (height * 1.5) + 'px', height + 'px'],
                                backgroundColor: [primaryColor, '#ffffff', primaryColor]
                            }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: i * 0.05
                            }}
                            className="w-2 rounded-t-full opacity-60"
                            style={{
                                backgroundColor: primaryColor,
                                boxShadow: `0 0 10px ${primaryColor}`
                            }}
                        />
                    );
                })}
            </div>

            <div className="absolute bottom-6 left-0 right-0 text-center">
                <motion.span
                    key={currentCount}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-5xl font-mono font-black tracking-widest text-white drop-shadow-lg"
                >
                    {currentCount.toString().padStart(3, '0')}
                </motion.span>
            </div>

            {/* Click Ripple Overlay */}
            <motion.div
                key={`ripple-${currentCount}`}
                initial={{ scale: 0, opacity: 0.5 }}
                animate={{ scale: 2, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 bg-white/10 rounded-full pointer-events-none"
                style={{ left: '50%', top: '50%', x: '-50%', y: '-50%', width: '100px', height: '100px' }}
            />
        </div>
    );
};
