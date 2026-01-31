import React, { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';

const CherryPetal = ({ delay, startX, duration }) => {
  const [key, setKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setKey(prev => prev + 1);
    }, duration * 1000 + delay * 1000);
    return () => clearInterval(interval);
  }, [duration, delay]);

  return (
    <motion.div
      key={key}
      className="absolute pointer-events-none"
      initial={{ 
        x: startX, 
        y: -20, 
        rotate: 0,
        opacity: 0 
      }}
      animate={{ 
        x: [startX, startX + 50, startX - 30, startX + 20],
        y: ['0vh', '110vh'],
        rotate: [0, 180, 360, 540],
        opacity: [0, 1, 1, 0.8, 0]
      }}
      transition={{
        duration: duration,
        delay: delay,
        ease: "linear",
        repeat: Infinity,
        repeatDelay: 0
      }}
    >
      <svg 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        className="drop-shadow-sm"
      >
        <ellipse 
          cx="12" 
          cy="12" 
          rx="8" 
          ry="12" 
          fill="url(#petalGradient)"
          opacity="0.85"
        />
        <defs>
          <linearGradient id="petalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFB7C5" />
            <stop offset="50%" stopColor="#FFC0CB" />
            <stop offset="100%" stopColor="#FFE4E9" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  );
};

export default function CherryBlossomAnimation() {
  const petals = useMemo(() => {
    const petalArray = [];
    for (let i = 0; i < 25; i++) {
      petalArray.push({
        id: i,
        delay: Math.random() * 8,
        startX: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200),
        duration: 12 + Math.random() * 8
      });
    }
    return petalArray;
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {petals.map((petal) => (
        <CherryPetal 
          key={petal.id}
          delay={petal.delay}
          startX={petal.startX}
          duration={petal.duration}
        />
      ))}
    </div>
  );
}