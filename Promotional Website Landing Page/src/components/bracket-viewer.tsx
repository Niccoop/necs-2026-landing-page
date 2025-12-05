import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { motion } from "motion/react";
import { Trophy, Crown } from "lucide-react";

const tacticalStrikeBracket = {
  semifinals: [
    {
      match: 1,
      team1: { name: "Sentinel Elites", score: 2, winner: true },
      team2: { name: "Nova Squad", score: 1, winner: false },
    },
    {
      match: 2,
      team1: { name: "Phantom Force", score: 2, winner: true },
      team2: { name: "Radiant Warriors", score: 0, winner: false },
    },
  ],
  finals: {
    team1: { name: "Sentinel Elites", score: 3, winner: true },
    team2: { name: "Phantom Force", score: 2, winner: false },
  },
};

const rocketSoccerBracket = {
  semifinals: [
    {
      match: 1,
      team1: { name: "Turbo Titans", score: 4, winner: true },
      team2: { name: "Championship Drive", score: 2, winner: false },
    },
    {
      match: 2,
      team1: { name: "Supersonic Legends", score: 4, winner: true },
      team2: { name: "Velocity Elite", score: 3, winner: false },
    },
  ],
  finals: {
    team1: { name: "Turbo Titans", score: null, winner: false },
    team2: { name: "Supersonic Legends", score: null, winner: false },
  },
};

const smashBracket = {
  semifinals: [
    {
      match: 1,
      team1: { name: "Final Smash Pros", score: 3, winner: true },
      team2: { name: "Knockout Crew", score: 1, winner: false },
    },
    {
      match: 2,
      team1: { name: "Platform Kings", score: null, winner: false },
      team2: { name: "Ultimate Champions", score: null, winner: false },
    },
  ],
  finals: {
    team1: { name: "TBD", score: null, winner: false },
    team2: { name: "TBD", score: null, winner: false },
  },
};

const bashRoyalBracket = {
  semifinals: [
    {
      match: 1,
      team1: { name: "Royal Champions", score: 3, winner: true },
      team2: { name: "Crown Crushers", score: 2, winner: false },
    },
    {
      match: 2,
      team1: { name: "Arena Legends", score: 3, winner: true },
      team2: { name: "Trophy Titans", score: 1, winner: false },
    },
  ],
  finals: {
    team1: { name: "Royal Champions", score: null, winner: false },
    team2: { name: "Arena Legends", score: null, winner: false },
  },
};

export function BracketViewer() {
  return (
    <section className="py-24 px-4 bg-slate-900/30 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent_50%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-6 py-2 mb-6">
            <Trophy className="w-4 h-4 text-purple-400" />
            <span className="text-purple-400">Live Tournament Brackets</span>
          </div>
          <h2 className="text-5xl mb-4 text-white">Tournament Brackets</h2>
          <p className="text-slate-400 text-xl">Follow the path to championship glory</p>
        </motion.div>

        <Tabs defaultValue="tacticalstrike" className="w-full">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 bg-slate-800/50 mb-12">
            <TabsTrigger value="tacticalstrike" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-500 data-[state=active]:to-orange-500">
              Tactical Strike
            </TabsTrigger>
            <TabsTrigger value="rocketsoccer" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-cyan-500">
              Rocket Soccer
            </TabsTrigger>
            <TabsTrigger value="smash" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500">
              Smash Guys
            </TabsTrigger>
            <TabsTrigger value="bashroyal" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500 data-[state=active]:to-orange-500">
              Bash Royal
            </TabsTrigger>
          </TabsList>

          <TabsContent value="tacticalstrike">
            <BracketView bracket={tacticalStrikeBracket} color="from-red-500 to-orange-500" />
          </TabsContent>

          <TabsContent value="rocketsoccer">
            <BracketView bracket={rocketSoccerBracket} color="from-blue-500 to-cyan-500" />
          </TabsContent>

          <TabsContent value="smash">
            <BracketView bracket={smashBracket} color="from-purple-500 to-pink-500" />
          </TabsContent>

          <TabsContent value="bashroyal">
            <BracketView bracket={bashRoyalBracket} color="from-yellow-500 to-orange-500" />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

function BracketView({ bracket, color }: { bracket: any; color: string }) {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="grid md:grid-cols-3 gap-8 items-center">
        {/* Semifinals */}
        <div className="space-y-8">
          <div className="text-center mb-4">
            <Badge className={`bg-gradient-to-r ${color}`}>Semifinals</Badge>
          </div>
          {bracket.semifinals.map((match: any, idx: number) => (
            <motion.div
              key={match.match}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <MatchCard match={match} color={color} />
            </motion.div>
          ))}
        </div>

        {/* Connector Lines */}
        <div className="hidden md:block relative h-full">
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-full h-full" viewBox="0 0 200 400">
              {/* Top bracket line */}
              <path
                d="M 0 100 L 50 100 L 50 200 L 100 200"
                stroke="url(#gradient1)"
                strokeWidth="2"
                fill="none"
                className="opacity-50"
              />
              {/* Bottom bracket line */}
              <path
                d="M 0 300 L 50 300 L 50 200 L 100 200"
                stroke="url(#gradient1)"
                strokeWidth="2"
                fill="none"
                className="opacity-50"
              />
              {/* Finals line */}
              <path
                d="M 100 200 L 200 200"
                stroke="url(#gradient1)"
                strokeWidth="2"
                fill="none"
                className="opacity-50"
              />
              <defs>
                <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        {/* Finals */}
        <div>
          <div className="text-center mb-4">
            <Badge className={`bg-gradient-to-r ${color}`}>
              <Crown className="w-3 h-3 mr-1" />
              Grand Finals
            </Badge>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-2 border-yellow-500/50 p-6 shadow-2xl shadow-yellow-500/20">
              <div className="space-y-4">
                <TeamDisplay team={bracket.finals.team1} color={color} isFinals />
                <div className="text-center text-slate-500">VS</div>
                <TeamDisplay team={bracket.finals.team2} color={color} isFinals />
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function MatchCard({ match, color }: { match: any; color: string }) {
  return (
    <Card className="bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-all p-4">
      <div className="space-y-3">
        <TeamDisplay team={match.team1} color={color} />
        <div className="text-center text-slate-500 text-sm">VS</div>
        <TeamDisplay team={match.team2} color={color} />
      </div>
    </Card>
  );
}

function TeamDisplay({ team, color, isFinals }: { team: any; color: string; isFinals?: boolean }) {
  const isLive = team.score === null && team.name !== "TBD";
  
  return (
    <div
      className={`flex items-center justify-between p-3 rounded-lg ${
        team.winner
          ? `bg-gradient-to-r ${color} bg-opacity-10 border-2 border-current`
          : "bg-slate-800/50"
      }`}
    >
      <div className="flex items-center gap-2">
        {team.winner && <Trophy className="w-4 h-4 text-yellow-500" />}
        <span className={`${team.winner ? "text-white" : "text-slate-300"} ${isFinals ? "text-lg" : ""}`}>
          {team.name}
        </span>
        {isLive && (
          <Badge variant="outline" className="border-red-500 text-red-500 text-xs animate-pulse">
            LIVE
          </Badge>
        )}
      </div>
      <div
        className={`text-xl ${
          team.winner ? `bg-gradient-to-r ${color} bg-clip-text text-transparent` : "text-slate-500"
        }`}
      >
        {team.score !== null ? team.score : "-"}
      </div>
    </div>
  );
}