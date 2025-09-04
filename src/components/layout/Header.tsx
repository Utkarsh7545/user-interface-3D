import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Home, User, Settings, LogOut } from "lucide-react";

interface HeaderProps {
  onLogout: () => void;
}

const Header = ({ onLogout }: HeaderProps) => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative z-50 glass-effect border-b border-border/20"
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex items-center space-x-2"
          >
            <div className="w-8 h-8 gradient-cosmic rounded-lg shadow-glow animate-pulse-glow" />
            <h1 className="text-2xl font-bold gradient-cosmic bg-clip-text text-transparent">
              Future3D
            </h1>
          </motion.div>

          {/* Navigation */}
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="hidden md:flex items-center space-x-6"
          >
            <a href="#home" className="text-foreground/80 hover:text-primary transition-colors flex items-center space-x-2">
              <Home className="w-4 h-4" />
              <span>Home</span>
            </a>
            <a href="#profile" className="text-foreground/80 hover:text-primary transition-colors flex items-center space-x-2">
              <User className="w-4 h-4" />
              <span>Profile</span>
            </a>
            <a href="#settings" className="text-foreground/80 hover:text-primary transition-colors flex items-center space-x-2">
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </a>
          </motion.nav>

          {/* User Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex items-center space-x-4"
          >
            <div className="hidden md:flex items-center space-x-3">
              <div className="w-8 h-8 gradient-aurora rounded-full animate-pulse-glow" />
              <div>
                <p className="text-sm font-medium">Utkarsh</p>
                <p className="text-xs text-muted-foreground">Premium User</p>
              </div>
            </div>
            <Button
              onClick={onLogout}
              variant="ghost"
              size="sm"
              className="hover:bg-destructive/10 hover:text-destructive"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
