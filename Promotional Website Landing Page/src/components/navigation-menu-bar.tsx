import { useState, useEffect } from "react";
import { Menu, X, Home, Gamepad2, Users, Trophy, Calendar, Ticket, Bell } from "lucide-react";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from "motion/react";
import { ThemeToggle } from "./theme-toggle";

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { id: "hero", label: "Home", icon: <Home className="w-4 h-4" /> },
  { id: "games", label: "Games", icon: <Gamepad2 className="w-4 h-4" /> },
  { id: "teams", label: "Teams", icon: <Users className="w-4 h-4" /> },
  { id: "bracket", label: "Bracket", icon: <Trophy className="w-4 h-4" /> },
  { id: "schedule", label: "Schedule", icon: <Calendar className="w-4 h-4" /> },
  { id: "tickets", label: "Tickets", icon: <Ticket className="w-4 h-4" /> },
  { id: "signup", label: "Notify Me", icon: <Bell className="w-4 h-4" /> },
];

interface NavigationMenuBarProps {
  activeSection: string;
  onSectionChange: (sectionId: string) => void;
}

export function NavigationMenuBar({ activeSection, onSectionChange }: NavigationMenuBarProps) {
  const handleSectionClick = (sectionId: string) => {
    onSectionChange(sectionId);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-lg shadow-lg shadow-cyan-500/5 relative overflow-hidden"
    >
      {/* Animated gradient line at bottom */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"
        animate={{
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Scanning effect */}
      <motion.div
        className="absolute top-0 bottom-0 w-32 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent"
        animate={{
          x: ["-100%", "200%"],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => handleSectionClick("hero")}
            className="flex items-center gap-2 group"
          >
            <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-2 rounded-lg group-hover:scale-110 transition-transform">
              <span className="text-white tracking-wider">NECS</span>
            </div>
          </button>

          {/* Navigation Items */}
          <div className="flex items-center gap-3">
            {navItems.map((item, index) => (
              <motion.button
                key={item.id}
                onClick={() => handleSectionClick(item.id)}
                className={`flex items-center gap-2 px-5 py-2 rounded-lg transition-all ${
                  activeSection === item.id
                    ? "bg-gradient-to-r from-cyan-500/30 to-blue-500/30 text-cyan-400 shadow-lg shadow-cyan-500/20"
                    : "text-slate-300 hover:text-cyan-400 hover:bg-slate-800/50"
                }`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div 
                  className={`transition-transform ${activeSection === item.id ? "text-cyan-400" : "text-slate-400"}`}
                  animate={activeSection === item.id ? {
                    rotate: [0, -5, 5, -5, 0],
                  } : {}}
                  transition={{ duration: 0.5 }}
                >
                  {item.icon}
                </motion.div>
                <span className="hidden lg:inline">{item.label}</span>
              </motion.button>
            ))}
            
            {/* Theme Toggle */}
            <motion.div 
              className="ml-4"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              <ThemeToggle />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}