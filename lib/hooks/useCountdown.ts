"use client";

import { useState, useEffect, useCallback, useRef } from "react";

interface UseCountdownReturn {
  timeLeft: number;
  isActive: boolean;
  start: (seconds?: number) => void;
  stop: () => void;
  reset: () => void;
}

export function useCountdown(initialSeconds: number = 60): UseCountdownReturn {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);
  const [isActive, setIsActive] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const stop = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsActive(false);
  }, []);

  const start = useCallback((seconds: number = initialSeconds) => {
    stop();
    setTimeLeft(seconds);
    setIsActive(true);
  }, [initialSeconds, stop]);

  const reset = useCallback(() => {
    stop();
    setTimeLeft(initialSeconds);
  }, [initialSeconds, stop]);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            stop();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, timeLeft, stop]);

  return { timeLeft, isActive, start, stop, reset };
}