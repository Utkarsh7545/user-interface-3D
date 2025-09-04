import { motion } from 'framer-motion';

interface FloatingGeometryProps {
  type: 'triangle' | 'hexagon' | 'diamond' | 'octagon' | 'cube' | 'sphere';
  size?: number;
  className?: string;
  delay?: number;
}

const FloatingGeometry = ({ type, size = 50, className = "", delay = 0 }: FloatingGeometryProps) => {
  const getShape = () => {
    const baseClasses = "absolute shadow-glow";
    
    switch (type) {
      case 'triangle':
        return (
          <div 
            className={`${baseClasses} gradient-cosmic`}
            style={{
              width: 0,
              height: 0,
              borderLeft: `${size/2}px solid transparent`,
              borderRight: `${size/2}px solid transparent`,
              borderBottom: `${size}px solid currentColor`,
              filter: 'drop-shadow(0 0 20px hsl(var(--primary) / 0.5))'
            }}
          />
        );
      case 'hexagon':
        return (
          <div 
            className={`${baseClasses} gradient-cosmic`}
            style={{
              width: `${size}px`,
              height: `${size * 0.866}px`,
              clipPath: 'polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)',
              filter: 'drop-shadow(0 0 20px hsl(var(--secondary) / 0.5))'
            }}
          />
        );
      case 'diamond':
        return (
          <div 
            className={`${baseClasses} gradient-aurora`}
            style={{
              width: `${size}px`,
              height: `${size}px`,
              transform: 'rotate(45deg)',
              filter: 'drop-shadow(0 0 20px hsl(var(--accent) / 0.5))'
            }}
          />
        );
      case 'octagon':
        return (
          <div 
            className={`${baseClasses} gradient-mesh`}
            style={{
              width: `${size}px`,
              height: `${size}px`,
              clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
              filter: 'drop-shadow(0 0 20px hsl(var(--primary) / 0.5))'
            }}
          />
        );
      case 'cube':
        return (
          <div 
            className={`${baseClasses} relative`}
            style={{ width: `${size}px`, height: `${size}px` }}
          >
            <div className="absolute inset-0 gradient-cosmic shadow-deep" 
                 style={{ transform: 'rotateX(60deg) rotateY(-45deg)' }} />
            <div className="absolute inset-0 gradient-aurora opacity-80" 
                 style={{ transform: 'translateX(10px) translateY(-10px) rotateX(60deg) rotateY(-45deg)' }} />
          </div>
        );
      case 'sphere':
        return (
          <div 
            className={`${baseClasses} rounded-full gradient-cosmic animate-pulse-glow`}
            style={{
              width: `${size}px`,
              height: `${size}px`,
              background: 'radial-gradient(circle at 30% 30%, hsl(var(--primary)), hsl(var(--secondary)), hsl(var(--accent)))'
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      className={className}
      animate={{
        y: [-10, 10, -10],
        x: [-5, 5, -5],
        rotate: [0, 360],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 6 + delay,
        repeat: Infinity,
        ease: "easeInOut",
        delay: delay,
      }}
    >
      {getShape()}
    </motion.div>
  );
};

export default FloatingGeometry;