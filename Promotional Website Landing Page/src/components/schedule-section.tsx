import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Calendar, Clock, Tv, Radio } from "lucide-react";
import { motion } from "motion/react";

const schedule = [
  {
    day: "Day 1",
    date: "May 6, 2026",
    events: [
      { time: "10:00 AM", game: "Tactical Strike", round: "Group Stage - Group A", stream: "Main Stage" },
      { time: "1:00 PM", game: "Rocket Soccer", round: "Group Stage - Group A", stream: "Main Stage" },
      { time: "4:00 PM", game: "Smash Guys", round: "Group Stage - Pool 1", stream: "Secondary Stage" },
      { time: "6:00 PM", game: "Bash Royal", round: "Group Stage - Group A", stream: "Mobile Arena" },
      { time: "7:00 PM", game: "Tactical Strike", round: "Group Stage - Group B", stream: "Main Stage" }
    ]
  },
  {
    day: "Day 2",
    date: "May 7, 2026",
    events: [
      { time: "10:00 AM", game: "Rocket Soccer", round: "Group Stage - Group B", stream: "Main Stage" },
      { time: "12:00 PM", game: "Bash Royal", round: "Group Stage - Group B", stream: "Mobile Arena" },
      { time: "1:00 PM", game: "Smash Guys", round: "Group Stage - Pool 2", stream: "Main Stage" },
      { time: "4:00 PM", game: "Tactical Strike", round: "Playoffs - Quarterfinals", stream: "Main Stage" },
      { time: "7:00 PM", game: "Rocket Soccer", round: "Playoffs - Quarterfinals", stream: "Secondary Stage" }
    ]
  },
  {
    day: "Day 3",
    date: "May 8, 2026",
    events: [
      { time: "11:00 AM", game: "Smash Guys", round: "Playoffs - Top 16", stream: "Main Stage" },
      { time: "1:00 PM", game: "Bash Royal", round: "Playoffs - Quarterfinals", stream: "Mobile Arena" },
      { time: "2:00 PM", game: "Tactical Strike", round: "Playoffs - Semifinals", stream: "Main Stage" },
      { time: "5:00 PM", game: "Rocket Soccer", round: "Playoffs - Semifinals", stream: "Main Stage" },
      { time: "8:00 PM", game: "Smash Guys", round: "Playoffs - Top 8", stream: "Main Stage" }
    ]
  },
  {
    day: "Day 4",
    date: "May 9, 2026",
    events: [
      { time: "11:00 AM", game: "Bash Royal", round: "Semifinals", stream: "Mobile Arena" },
      { time: "12:00 PM", game: "All Games", round: "Semifinals Day", stream: "All Stages" },
      { time: "3:00 PM", game: "Smash Guys", round: "Semifinals", stream: "Main Stage" },
      { time: "6:00 PM", game: "Tactical Strike", round: "3rd Place Match", stream: "Main Stage" },
      { time: "8:00 PM", game: "Rocket Soccer", round: "3rd Place Match", stream: "Secondary Stage" }
    ]
  },
  {
    day: "Day 5",
    date: "May 10, 2026",
    events: [
      { time: "1:00 PM", game: "Bash Royal", round: "Grand Finals", stream: "Mobile Arena" },
      { time: "2:00 PM", game: "Smash Guys", round: "Grand Finals", stream: "Main Stage" },
      { time: "4:30 PM", game: "Rocket Soccer", round: "Grand Finals", stream: "Main Stage" },
      { time: "7:00 PM", game: "Tactical Strike", round: "Grand Finals", stream: "Main Stage" },
      { time: "9:30 PM", game: "All Games", round: "Closing Ceremony", stream: "Main Stage" }
    ]
  }
];

const gameColors: Record<string, string> = {
  "Tactical Strike": "from-red-500 to-orange-500",
  "Rocket Soccer": "from-blue-500 to-cyan-500",
  "Smash Guys": "from-purple-500 to-pink-500",
  "Bash Royal": "from-yellow-500 to-orange-500",
  "All Games": "from-cyan-500 to-purple-500"
};

export function ScheduleSection() {
  return (
    <section id="schedule" className="py-24 px-4 bg-slate-950 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/3 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/3 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        {/* Animated lines */}
        <div className="absolute inset-0 opacity-20">
          <motion.div
            className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
            animate={{
              y: [0, 800, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-6 py-2 mb-6">
            <Tv className="w-4 h-4 text-blue-400" />
            <span className="text-blue-400">Live Stream Schedule</span>
          </div>
          <h2 className="text-5xl mb-4 text-white">Event Schedule</h2>
          <p className="text-slate-400 text-xl">Five days of non-stop competitive gaming</p>
        </motion.div>

        <div className="space-y-8">
          {schedule.map((day, idx) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="bg-slate-900/50 border-slate-800 overflow-hidden">
                <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border-b border-slate-800 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h3 className="text-2xl text-white mb-1">{day.day}</h3>
                      <div className="flex items-center gap-2 text-slate-400">
                        <Calendar className="w-4 h-4" />
                        <span>{day.date}</span>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      className="border-cyan-400 text-cyan-400 hover:bg-cyan-400/10"
                    >
                      <Tv className="w-4 h-4 mr-2" />
                      Watch Live
                    </Button>
                  </div>
                </div>

                <div className="p-6">
                  <div className="space-y-4">
                    {day.events.map((event, idx) => (
                      <div
                        key={idx}
                        className="flex flex-wrap items-center gap-4 p-4 bg-slate-800/30 rounded-lg hover:bg-slate-800/50 transition-colors"
                      >
                        <div className="flex items-center gap-2 min-w-[120px]">
                          <Clock className="w-4 h-4 text-slate-500" />
                          <span className="text-slate-300">{event.time}</span>
                        </div>

                        <div className="flex-1 min-w-[200px]">
                          <div className={`inline-block px-3 py-1 rounded bg-gradient-to-r ${gameColors[event.game]} text-white text-sm mb-2`}>
                            {event.game}
                          </div>
                          <div className="text-white">{event.round}</div>
                        </div>

                        <Badge variant="outline" className="border-slate-700 text-slate-400">
                          <Tv className="w-3 h-3 mr-1" />
                          {event.stream}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}