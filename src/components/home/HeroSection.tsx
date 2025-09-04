import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap } from "lucide-react";
import ParticleSystem from '@/components/3d/ParticleSystem';
import FloatingOrbs from '@/components/3d/FloatingOrbs';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <ParticleSystem count={40} />
        <FloatingOrbs count={5} />
        <div className="absolute inset-0 gradient-mesh opacity-30" />
      </div>

      {/* Morphing Background Shapes */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-64 h-64 gradient-cosmic opacity-20 animate-morph"
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360]
        }}
        transition={{ 
          duration: 12, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-48 h-48 gradient-aurora opacity-25 animate-morph"
        animate={{ 
          scale: [1.2, 1, 1.2],
          rotate: [360, 180, 0]
        }}
        transition={{ 
          duration: 15, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: 2
        }}
      />
      <motion.div
        className="absolute top-1/2 right-1/3 w-32 h-32 gradient-mesh opacity-30 animate-morph"
        animate={{ 
          scale: [1, 1.5, 1],
          x: [-20, 20, -20],
          y: [-10, 10, -10]
        }}
        transition={{ 
          duration: 10, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: 1
        }}
      />

      {/* Hero Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5, type: "spring" }}
            className="inline-flex items-center space-x-2 glass-effect px-6 py-3 rounded-full mb-8"
          >
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            <span className="text-sm font-medium">Welcome to the Future</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-6xl md:text-8xl font-display font-bold mb-6 leading-tight"
          >
            <span className="gradient-cosmic bg-clip-text text-transparent">
              Experience
            </span>
            <br />
            <span className="text-foreground">3D Magic</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Immerse yourself in a world of stunning visual effects, advanced 3D animations, 
            and cutting-edge web technologies that push the boundaries of digital experience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Button className="btn-cosmic text-lg px-8 py-6 h-auto group">
              Explore Now
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" className="glass-effect border-primary/30 hover:border-primary/50 text-lg px-8 py-6 h-auto group">
              <Zap className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
              Learn More
            </Button>
          </motion.div>
        </motion.div>

        {/* Floating Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20"
        >
          {[
            { number: "50+", label: "3D Effects", delay: 0 },
            { number: "100+", label: "Animations", delay: 0.1 },
            { number: "∞", label: "Possibilities", delay: 0.2 }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.4 + stat.delay, duration: 0.5 }}
              className="glass-effect p-6 rounded-2xl hover:shadow-glow transition-all duration-300"
            >
              <div className="text-4xl font-bold gradient-cosmic bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;