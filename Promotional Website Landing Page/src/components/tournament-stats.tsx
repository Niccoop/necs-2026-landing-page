import { motion } from "motion/react";
import { Trophy, Users, DollarSign, Globe } from "lucide-react";
import { AnimatedCounter } from "./animated-counter";

const stats = [
  {
    icon: DollarSign,
    value: 1300000,
    suffix: "",
    prefix: "$",
    label: "Total Prize Pool",
    color: "from-yellow-500 to-orange-500"
  },
  {
    icon: Users,
    value: 200,
    suffix: "+",
    prefix: "",
    label: "Pro Players",
    color: "from-cyan-500 to-blue-500"
  },
  {
    icon: Trophy,
    value: 4,
    suffix: " Games",
    prefix: "",
    label: "Tournament Titles",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Globe,
    value: 50,
    suffix: "K+",
    prefix: "",
    label: "Live Viewers Expected",
    color: "from-blue-500 to-cyan-500"
  }
];

export function TournamentStats() {
  return (
    <section className="py-16 px-4 bg-slate-950 relative overflow-hidden border-y border-slate-800">
      {/* Animated background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-0 left-1/4 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="text-center group"
              >
                <motion.div 
                  className={`w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Icon className="w-8 h-8 text-white" />
                </motion.div>
                <div className={`text-4xl mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                  <AnimatedCounter
                    end={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    duration={2.5}
                  />
                </div>
                <div className="text-slate-400">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
