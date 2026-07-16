import React, { useEffect, useState } from 'react';

interface CounterProps {
  value: number;
  duration?: number; // duration in ms
  formatter?: (val: number) => string;
}

export const Counter: React.FC<CounterProps> = ({ value, duration = 1000, formatter = (v) => v.toLocaleString() }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(value);
      }
    };
    window.requestAnimationFrame(step);
  }, [value, duration]);

  return <>{formatter(count)}</>;
};
