import { motion } from 'framer-motion';

interface FlowingWavesProps {
  count?: number;
  className?: string;
}

const FlowingWaves = ({ count = 3, className = "" }: FlowingWavesProps) => {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <motion.div
          key={i}
          className="absolute inset-0 opacity-20"
          style={{
            background: `linear-gradient(${45 + i * 45}deg, 
              hsl(var(--primary) / 0.1) 0%, 
              hsl(var(--secondary) / 0.2) 50%, 
              hsl(var(--accent) / 0.1) 100%)`,
            clipPath: `polygon(0 ${20 + i * 20}%, 100% ${40 + i * 15}%, 100% ${60 + i * 20}%, 0 ${80 + i * 10}%)`,
          }}
          animate={{
            x: [-100, 100, -100],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 1.5,
          }}
        />
      ))}
    </div>
  );
};

export default FlowingWaves;