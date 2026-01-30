import React from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useTasbeehStore } from '../../store/tasbeehStore';
import { useTheme } from '../../themes/ThemeProvider';

export const DigitalKnob: React.FC = () => {
    const { currentCount, increment } = useTasbeehStore();
    const { activeTheme } = useTheme();
    const [lastRotation, setLastRotation] = React.useState(0);

    const rotate = useMotionValue(0);
    const springRotate = useSpring(rotate, { stiffness: 100, damping: 20 });

    // This is a simplified carousel/knob logic
    // Real rotary dial would need complex touch angle calculation
    const onDrag = (_: any, info: any) => {
        const delta = info.delta.y + info.delta.x;
        const newRotate = rotate.get() + delta * 2;
        rotate.set(newRotate);

        // Increment every 30 degrees of rotation
        if (Math.abs(newRotate - lastRotation) > 30) {
            increment();
            setLastRotation(newRotate);
        }
    };

    return (
        <div className="relative w-80 h-80 flex items-center justify-center">
            {/* Decorative Outer Rings */}
            <div className="absolute inset-0 rounded-full border border-white/5 scale-110" />
            <div className="absolute inset-0 rounded-full border border-white/5 scale-125" />

            {/* The Knob */}
            <motion.div
                drag="x"
                dragElastic={0.1}
                onDrag={onDrag}
                style={{ rotate: springRotate }}
                className="w-64 h-64 rounded-full bg-gradient-to-br from-white/10 to-transparent backdrop-blur-3xl border border-white/10 shadow-inner flex items-center justify-center cursor-ew-resize active:cursor-grabbing"
            >
                {/* Grip Pattern */}
                <div className="absolute inset-4 rounded-full border border-dashed border-white/10 animate-[spin_20s_linear_infinite]" />

                {/* Interaction Indicator */}
                <div
                    className="absolute top-8 w-2 h-2 rounded-full"
                    style={{ backgroundColor: activeTheme.colors.primary, boxShadow: `0 0 10px ${activeTheme.colors.primary}` }}
                />

                {/* Inner Circle */}
                <div className="w-32 h-32 rounded-full bg-black/40 border border-white/5 flex items-center justify-center">
                    <motion.div
                        key={currentCount}
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-6xl font-black tabular-nums"
                    >
                        {currentCount}
                    </motion.div>
                </div>
            </motion.div>

            {/* Rotation Visualizer */}
            <div className="absolute -bottom-8 flex items-center gap-1 opacity-20">
                {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="w-1 h-4 bg-white rounded-full" />
                ))}
            </div>
        </div>
    );
};
