import { useState, useEffect } from 'react';

export const useIdle = (timeout: number = 3000) => {
    const [isIdle, setIsIdle] = useState(false);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        let timer: number;

        const handleActivity = () => {
            setIsIdle(false);
            window.clearTimeout(timer);
            timer = window.setTimeout(() => setIsIdle(true), timeout);
        };

        // Events to track
        window.addEventListener('mousemove', handleActivity);
        window.addEventListener('mousedown', handleActivity);
        window.addEventListener('resize', handleActivity);
        window.addEventListener('keydown', handleActivity);
        window.addEventListener('touchstart', handleActivity);
        window.addEventListener('wheel', handleActivity);

        // Initial timer
        timer = window.setTimeout(() => setIsIdle(true), timeout);

        return () => {
            window.removeEventListener('mousemove', handleActivity);
            window.removeEventListener('mousedown', handleActivity);
            window.removeEventListener('resize', handleActivity);
            window.removeEventListener('keydown', handleActivity);
            window.removeEventListener('touchstart', handleActivity);
            window.removeEventListener('wheel', handleActivity);
            window.clearTimeout(timer);
        };
    }, [timeout]);

    return isIdle;
};
