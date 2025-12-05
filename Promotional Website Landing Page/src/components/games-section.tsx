import { Card } from "./ui/card";
import { Crosshair, Car, Gamepad2, Zap, Trophy, Users, DollarSign } from "lucide-react";
import { motion } from "motion/react";
import { AnimatedCounter } from "./animated-counter";

const games = [
  {
    name: "Tactical Strike",
    icon: Crosshair,
    color: "from-red-500 to-orange-500",
    description: "5v5 tactical shooter featuring agents with unique abilities. Coordinate with your team to plant or defuse the spike in this high-stakes competition.",
    prize: "$500,000",
    teams: 16
  },
  {
    name: "Rocket Soccer",
    icon: Car,
    color: "from-blue-500 to-cyan-500",
    description: "High-octane vehicular soccer where supersonic cars compete to score goals. Master aerial mechanics and boost management to dominate the field.",
    prize: "$300,000",
    teams: 12
  },
  {
    name: "Smash Guys",
    icon: Gamepad2,
    color: "from-purple-500 to-pink-500",
    description: "Platform fighting mayhem where characters battle to knock opponents off the stage. Master combos, spacing, and mind games to emerge victorious.",
    prize: "$250,000",
    teams: 32
  },
  {
    name: "Bash Royal",
    icon: Zap,
    color: "from-yellow-500 to-orange-500",
    description: "Fast-paced mobile strategy where players deploy troops and spells to destroy opponent towers. Perfect elixir management wins games.",
    prize: "$200,000",
    teams: 16
  }
];

export function GamesSection() {
  return (
    <section className="py-24 px-4 bg-slate-950 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-0 w-96 h-96 bg-red-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl mb-4 text-white">Featured Games</h2>
          <p className="text-slate-400 text-xl">Four titles. One championship.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {games.map((game, idx) => {
            const Icon = game.icon;
            return (
              <motion.div
                key={game.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Card className="bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-all duration-300 overflow-hidden group">
                  <motion.div 
                    className={`h-2 bg-gradient-to-r ${game.color}`}
                    animate={{
                      scaleX: [1, 1.05, 1],
                    }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  ></motion.div>
                  <div className="p-8">
                    <motion.div 
                      className={`w-16 h-16 rounded-xl bg-gradient-to-br ${game.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                      whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="text-2xl mb-3 text-white">{game.name}</h3>
                    <p className="text-slate-400 mb-4">{game.description}</p>
                    <div className="pt-4 border-t border-slate-800">
                      <div className="text-slate-500">Prize Pool</div>
                      <motion.div 
                        className={`text-2xl bg-gradient-to-r ${game.color} bg-clip-text text-transparent`}
                        initial={{ scale: 1 }}
                        whileHover={{ scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        {game.prize}
                      </motion.div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}