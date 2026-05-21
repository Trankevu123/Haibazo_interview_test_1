import { useState, useEffect, useRef } from 'react';

export const useTimer = (gameStatus) => {
  const [time, setTime] = useState(0); 
  const timerRef = useRef(null);
  const resetTimer = () => setTime(0);

  useEffect(() => {
    if (gameStatus === 'playing') {
      timerRef.current = setInterval(() => {
        setTime((prev) => prev + 100);
      }, 100);
    } else {
      clearInterval(timerRef.current);
    }

    if (gameStatus === 'idle') {
      setTime(0);
    }

    return () => clearInterval(timerRef.current);
  }, [gameStatus]);

  const formattedTime = (time / 1000).toFixed(1) + 's';

  return { formattedTime, resetTimer };
};