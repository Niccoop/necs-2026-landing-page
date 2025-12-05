import { motion } from "motion/react";
import { ReactNode } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

export function GlowCard({ children, className = "", glowColor = "cyan" }: GlowCardProps) {
  const glowColors = {
    cyan: "group-hover:shadow-cyan-500/50",
    purple: "group-hover:shadow-purple-500/50",
    blue: "group-hover:shadow-blue-500/50",
    pink: "group-hover:shadow-pink-500/50",
    orange: "group-hover:shadow-orange-500/50",
  };

  return (
    <motion.div
      className={`group relative ${className}`}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      {/* Glow effect */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r from-${glowColor}-500 to-purple-600 rounded-lg blur opacity-0 group-hover:opacity-75 transition duration-500`} />
      
      {/* Content */}
      <div className="relative">
        {children}
      </div>
    </motion.div>
  );
}
