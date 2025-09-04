import { motion } from 'framer-motion';
import { Card } from "@/components/ui/card";
import { Cpu, Layers, Zap, Sparkles, Orbit, Palette } from "lucide-react";
import FloatingGeometry from '@/components/3d/FloatingGeometry';

const FeaturesSection = () => {
  const features = [
    {
      icon: Cpu,
      title: "Advanced 3D Rendering",
      description: "Experience cutting-edge 3D graphics with real-time rendering and dynamic lighting effects.",
      gradient: "gradient-cosmic"
    },
    {
      icon: Layers,
      title: "Multi-layer Animations",
      description: "Complex layered animations that create depth and immersion in every interaction.",
      gradient: "gradient-aurora"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized performance ensuring smooth 60fps animations across all devices.",
      gradient: "gradient-mesh"
    },
    {
      icon: Sparkles,
      title: "Particle Systems",
      description: "Dynamic particle effects that respond to user interactions and create magical experiences.",
      gradient: "gradient-cosmic"
    },
    {
      icon: Orbit,
      title: "Orbital Mechanics",
      description: "Realistic physics-based animations with gravitational effects and orbital movements.",
      gradient: "gradient-aurora"
    },
    {
      icon: Palette,
      title: "Dynamic Theming",
      description: "Adaptive color schemes and gradients that evolve based on user preferences.",
      gradient: "gradient-mesh"
    }
  ];

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <FloatingGeometry type="triangle" size={100} className="top-20 left-10 opacity-20" delay={0} />
        <FloatingGeometry type="hexagon" size={120} className="bottom-20 right-10 opacity-20" delay={1} />
        <FloatingGeometry type="sphere" size={80} className="top-1/2 right-1/4 opacity-20" delay={2} />
      </div>

      {/* Section Wave Animation */}
      <motion.div
        className="absolute inset-0 opacity-10"
        animate={{
          background: [
            "linear-gradient(90deg, hsl(var(--primary) / 0.1), hsl(var(--secondary) / 0.1), hsl(var(--accent) / 0.1))",
            "linear-gradient(90deg, hsl(var(--accent) / 0.1), hsl(var(--primary) / 0.1), hsl(var(--secondary) / 0.1))",
            "linear-gradient(90deg, hsl(var(--secondary) / 0.1), hsl(var(--accent) / 0.1), hsl(var(--primary) / 0.1))"
          ]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="gradient-cosmic bg-clip-text text-transparent">
              Powerful Features
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover the advanced capabilities that make our platform the ultimate 
            destination for immersive 3D web experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <Card className="glass-effect p-8 h-full border-0 hover:shadow-glow transition-all duration-500 relative overflow-hidden">
                {/* Card Background Effect */}
                <motion.div
                  className={`absolute inset-0 ${feature.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, 0]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                <div className="relative z-10">
                  <motion.div
                    className={`w-16 h-16 ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-glow`}
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </motion.div>

                  <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;