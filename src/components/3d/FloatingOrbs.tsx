import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Orb {
  id: number;
  size: number;
  x: number;
  y: number;
  color: string;
  duration: number;
}

interface FloatingOrbsProps {
  count?: number;
  className?: string;
}

const FloatingOrbs = ({ count = 7, className = "" }: FloatingOrbsProps) => {
  const [orbs, setOrbs] = useState<Orb[]>([]);

  useEffect(() => {
    const colors = [
      'hsl(var(--primary))',
      'hsl(var(--secondary))', 
      'hsl(var(--accent))',
      'hsl(250 90% 65%)',
      'hsl(280 80% 70%)',
      'hsl(200 85% 60%)',
      'hsl(320 75% 65%)'
    ];

    const newOrbs = Array.from({ length: count }, (_, i) => ({
      id: i,
      size: Math.random() * 60 + 40,
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
      color: colors[i % colors.length],
      duration: Math.random() * 4 + 6
    }));

    setOrbs(newOrbs);
  }, [count]);

  return (
    <div className={`absolute inset-0 ${className}`}>
      {orbs.map((orb) => (
        <motion.div
          key={orb.id}
          className="absolute rounded-full animate-morph"
          style={{
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            background: `radial-gradient(circle at 30% 30%, ${orb.color}, transparent 70%)`,
            filter: `blur(1px) drop-shadow(0 0 ${orb.size}px ${orb.color})`,
            opacity: 0.4
          }}
          animate={{
            x: [-30, 30, -30],
            y: [-20, 20, -20],
            scale: [1, 1.3, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: orb.id * 0.5,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingOrbs;