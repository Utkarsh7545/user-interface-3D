import { motion } from 'framer-motion';

interface RotatingRingsProps {
  count?: number;
  className?: string;
}

const RotatingRings = ({ count = 3, className = "" }: RotatingRingsProps) => {
  return (
    <div className={`absolute inset-0 ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <motion.div
          key={i}
          className="absolute left-1/2 top-1/2 rounded-full border-2 opacity-30"
          style={{
            width: `${(i + 1) * 100}px`,
            height: `${(i + 1) * 100}px`,
            marginLeft: `-${(i + 1) * 50}px`,
            marginTop: `-${(i + 1) * 50}px`,
            borderColor: i % 3 === 0 ? 'hsl(var(--primary))' : 
                        i % 3 === 1 ? 'hsl(var(--secondary))' : 'hsl(var(--accent))',
            borderStyle: i % 2 === 0 ? 'solid' : 'dashed',
            filter: `drop-shadow(0 0 20px ${i % 3 === 0 ? 'hsl(var(--primary) / 0.3)' : 
                                           i % 3 === 1 ? 'hsl(var(--secondary) / 0.3)' : 'hsl(var(--accent) / 0.3)'})`
          }}
          animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
          transition={{
            duration: 10 + i * 2,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

export default RotatingRings;