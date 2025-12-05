import { Button } from "./ui/button";
import { Calendar, MapPin, Tv, Trophy, Users, Zap } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ParticleBackground } from "./particle-background";
import { motion } from "motion/react";
import { TypingEffect } from "./typing-effect";
import { TournamentStats } from "./tournament-stats";
import gladiatorLogo from "figma:asset/e16d80bdb3d01150cc3ebe0633c980a17c2b3026.png";

interface HeroProps {
  onNavigate?: (sectionId: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  return (
    <>
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Gradient Orbs */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute top-0 left-0 w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, 100, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 left-1/2 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1553492206-f609eddc33dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3BvcnRzJTIwZ2FtaW5nJTIwYXJlbmF8ZW58MXx8fHwxNzYzMTM4NDMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Esports Arena"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/70 to-slate-950"></div>
        
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:64px_64px]" />
        
        <ParticleBackground />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        {/* Logo/Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <motion.div 
            className="inline-block bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 p-1 rounded-2xl mb-6"
            animate={{ 
              boxShadow: [
                "0 0 20px rgba(6, 182, 212, 0.3)",
                "0 0 40px rgba(139, 92, 246, 0.5)",
                "0 0 20px rgba(6, 182, 212, 0.3)"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="bg-slate-950 px-8 py-3 rounded-xl flex items-center gap-3">
              <motion.div
                initial={{ rotate: -10, scale: 0.8 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="relative"
              >
                <img 
                  src={gladiatorLogo} 
                  className="w-16 h-16" 
                  alt="Gladiator Logo"
                  style={{
                    filter: "brightness(0) saturate(100%) invert(55%) sepia(95%) saturate(2000%) hue-rotate(160deg) brightness(105%) contrast(101%) drop-shadow(0 0 8px rgba(34, 211, 238, 0.6))",
                  }}
                />
              </motion.div>
              <motion.span 
                className="text-cyan-400 tracking-widest"
                animate={{ 
                  textShadow: [
                    "0 0 10px rgba(6, 182, 212, 0.5)",
                    "0 0 20px rgba(6, 182, 212, 0.8)",
                    "0 0 10px rgba(6, 182, 212, 0.5)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                NECS 2026
              </motion.span>
            </div>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl mb-6 tracking-tight"
          >
            <motion.span 
              className="block text-white"
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              NATIONAL
            </motion.span>
            <motion.span 
              className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent"
              initial={{ scale: 1.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              ESPORTS
            </motion.span>
            <motion.span 
              className="block text-white"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              CHAMPIONSHIP
            </motion.span>
          </motion.h1>
        </motion.div>

        {/* Event Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-6 mb-12 text-slate-300"
        >
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-cyan-400" />
            <span>May 6-10, 2026</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-purple-400" />
            <span>Nashville, Tennessee</span>
          </div>
          <div className="flex items-center gap-2">
            <Tv className="w-5 h-5 text-blue-400" />
            <span>Live Broadcast</span>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-8 py-6"
            onClick={() => onNavigate?.('tickets')}
          >
            Get Tickets
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 px-8 py-6"
            onClick={() => onNavigate?.('schedule')}
          >
            View Schedule
          </Button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16"
        >
          <button
            onClick={() => onNavigate?.('games')}
            className="w-6 h-10 border-2 border-cyan-400 rounded-full mx-auto flex items-start justify-center p-2 hover:border-cyan-300 transition-colors cursor-pointer animate-bounce"
          >
            <div className="w-1 h-3 bg-cyan-400 rounded-full"></div>
          </button>
        </motion.div>
      </div>
    </div>
    <TournamentStats />
    </>
  );
}