import { useState, useEffect, useRef, useCallback } from 'react';

interface UseCountdownReturn {
    countdown: number;
    isActive: boolean;
    start: (duration: number) => void;
    reset: () => void;
    stop: () => void;
}

export const useCountdown = (): UseCountdownReturn => {
    const [countdown, setCountdown] = useState(0);
    const [isActive, setIsActive] = useState(false);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const stop = useCallback(() => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
        setIsActive(false);
    }, []);

    const start = useCallback((duration: number) => {
        stop();
        setCountdown(duration);
        setIsActive(true);
    }, [stop]);

    const reset = useCallback(() => {
        stop();
        setCountdown(0);
    }, [stop]);

    useEffect(() => {
        if (!isActive || countdown <= 0) {
            if (timerRef.current) {
                clearInterval(timerRef.current);
                timerRef.current = null;
            }
            return;
        }

        timerRef.current = setInterval(() => {
            setCountdown((prev) => {
                if (prev <= 1) {
                    stop();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
                timerRef.current = null;
            }
        };
    }, [isActive, countdown, stop]);

    return { countdown, isActive, start, reset, stop };
};