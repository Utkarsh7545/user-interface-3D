import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import ParticleSystem from '@/components/3d/ParticleSystem';
import FloatingGeometry from '@/components/3d/FloatingGeometry';
import RotatingRings from '@/components/3d/RotatingRings';
import FlowingWaves from '@/components/3d/FlowingWaves';
import FloatingOrbs from '@/components/3d/FloatingOrbs';

interface LoginProps {
  onLogin: () => void;
}

const Login = ({ onLogin }: LoginProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onLogin();
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-background flex items-center justify-center">
      {/* Advanced Background Effects */}
      <div className="absolute inset-0">
        <FlowingWaves count={4} />
        <ParticleSystem count={35} />
        <RotatingRings count={5} />
        <FloatingOrbs count={7} />
      </div>

      {/* Floating Geometric Shapes */}
      <FloatingGeometry type="triangle" size={60} className="top-10 left-10" delay={0} />
      <FloatingGeometry type="hexagon" size={80} className="top-20 right-20" delay={1} />
      <FloatingGeometry type="diamond" size={50} className="bottom-20 left-20" delay={2} />
      <FloatingGeometry type="octagon" size={70} className="bottom-10 right-10" delay={1.5} />
      <FloatingGeometry type="cube" size={90} className="top-1/2 left-10" delay={0.5} />
      <FloatingGeometry type="sphere" size={60} className="top-1/3 right-16" delay={2.5} />

      {/* Additional Floating Elements */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-20 h-20 gradient-cosmic rounded-xl animate-rotate-3d opacity-30"
        animate={{ rotate: [0, 360], scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-16 h-16 gradient-aurora rounded-full animate-pulse-glow opacity-40"
        animate={{ y: [-20, 20, -20] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* Login Form */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md mx-4"
      >
        <Card className="glass-effect shadow-deep p-8 border-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl font-bold mb-2 gradient-cosmic bg-clip-text text-transparent font-display">
              Welcome Back
            </h1>
            <p className="text-muted-foreground">Enter your credentials to access your account</p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="relative"
            >
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-12 h-12 glass-effect border-border/30 focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
                required
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="relative"
            >
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-12 pr-12 h-12 glass-effect border-border/30 focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              <Button
                type="submit"
                className="btn-cosmic w-full h-12 text-lg font-semibold"
                disabled={!email || !password}
              >
                Sign In
              </Button>
            </motion.div>
          </form>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="text-center mt-6"
          >
            <p className="text-muted-foreground text-sm">
              Don't have an account?{' '}
              <a href="#" className="text-primary hover:text-primary/80 transition-colors font-medium">
                Sign up
              </a>
            </p>
          </motion.div>
        </Card>
      </motion.div>
    </div>
  );
};

export default Login;