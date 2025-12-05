import { motion } from "motion/react";
import { Twitter, Youtube, Twitch, Instagram, Facebook, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter", color: "hover:text-blue-400" },
  { icon: Youtube, href: "#", label: "YouTube", color: "hover:text-red-500" },
  { icon: Twitch, href: "#", label: "Twitch", color: "hover:text-purple-500" },
  { icon: Instagram, href: "#", label: "Instagram", color: "hover:text-pink-500" },
  { icon: Facebook, href: "#", label: "Facebook", color: "hover:text-blue-600" },
];

export function SocialMediaBar() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <>
      {/* Main Sidebar */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ 
          x: isVisible ? 0 : -80, 
          opacity: isVisible ? 1 : 0 
        }}
        transition={{ duration: 0.3 }}
        className="fixed left-4 top-1/2 -translate-y-1/2 z-40 hidden lg:block pointer-events-none"
      >
        <div className="bg-slate-900/90 backdrop-blur-lg border border-slate-800 rounded-2xl p-3 shadow-lg pointer-events-auto">
          <div className="flex flex-col gap-4">
            {socialLinks.map((social, idx) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.2 + idx * 0.1 }}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-10 h-10 flex items-center justify-center rounded-lg bg-slate-800/50 text-slate-400 ${social.color} transition-colors group relative`}
                  aria-label={social.label}
                >
                  <Icon className="w-5 h-5" />
                  <span className="absolute left-full ml-3 bg-slate-900 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    {social.label}
                  </span>
                </motion.a>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Toggle Button */}
      <motion.button
        initial={{ x: -100, opacity: 0 }}
        animate={{ 
          x: 0, 
          opacity: 1 
        }}
        transition={{ duration: 0.6, delay: 1 }}
        onClick={() => setIsVisible(!isVisible)}
        className="fixed left-4 bottom-8 z-40 hidden lg:flex items-center justify-center w-10 h-10 rounded-full bg-slate-900/90 backdrop-blur-lg border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 transition-colors shadow-lg"
        aria-label={isVisible ? "Hide social media" : "Show social media"}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isVisible ? (
          <ChevronLeft className="w-5 h-5" />
        ) : (
          <ChevronRight className="w-5 h-5" />
        )}
      </motion.button>
    </>
  );
}