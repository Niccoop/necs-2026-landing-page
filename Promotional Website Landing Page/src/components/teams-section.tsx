import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Trophy, Users } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const teams = {
  tacticalstrike: [
    {
      name: "Sentinel Elites",
      region: "NA",
      rank: 1,
      color: "from-red-500 to-orange-500",
      players: [
        { ign: "DuelMaster", name: "Alex Chen", role: "Duelist", country: "USA", bio: "3-time regional champion known for aggressive entry fragging and clutch plays under pressure." },
        { ign: "SmokeShow", name: "Maria Rodriguez", role: "Controller", country: "MEX", bio: "Master tactician with perfect smoke lineups. Her map control is considered the best in NA." },
        { ign: "FlashBang", name: "Tyler Johnson", role: "Initiator", country: "CAN", bio: "Former CS:GO pro who transitioned to Tactical Strike. Excels at gathering intel and setting up team plays." },
        { ign: "IronSight", name: "David Kim", role: "Sentinel", country: "USA", bio: "Defensive anchor with superhuman reaction times. Holds sites solo against impossible odds." },
        { ign: "Clutch", name: "Sarah Williams", role: "Flex", country: "USA", bio: "Versatile player who adapts to any agent. Known for game-winning 1v3 clutches in finals." }
      ]
    },
    {
      name: "Phantom Force",
      region: "EU",
      rank: 2,
      color: "from-purple-500 to-pink-500",
      players: [
        { ign: "Viper", name: "Lucas Schmidt", role: "Controller", country: "GER", bio: "Chemistry major turned pro gamer. Creates unstoppable toxic setups that choke out enemies." },
        { ign: "Jett", name: "Emma Dubois", role: "Duelist", country: "FRA", bio: "Lightning-fast duelist with pinpoint accuracy. Holds the EU record for most first bloods." },
        { ign: "Sage", name: "Sofia Andersson", role: "Sentinel", country: "SWE", bio: "Team's backbone with incredible game sense. Her wall placements have been studied worldwide." },
        { ign: "Phoenix", name: "James Clarke", role: "Duelist", country: "UK", bio: "Flashy player with explosive entry potential. Known for his signature self-revive plays." },
        { ign: "Omen", name: "Marco Rossi", role: "Controller", country: "ITA", bio: "Mysterious lurker who appears when least expected. Psychological warfare specialist." }
      ]
    },
    {
      name: "Nova Squad",
      region: "APAC",
      rank: 3,
      color: "from-blue-500 to-cyan-500",
      players: [
        { ign: "Reyna", name: "Yuki Tanaka", role: "Duelist", country: "JPN", bio: "Fearless fragger who thrives in chaos. Her dismiss timing is absolutely perfect every round." },
        { ign: "Breach", name: "Jin-Ho Park", role: "Initiator", country: "KOR", bio: "Strategic genius who turns disadvantages into advantages with perfectly timed flashes." },
        { ign: "Sova", name: "Arjun Patel", role: "Initiator", country: "IND", bio: "Information gathering mastermind. His recon arrows reveal enemy positions with surgical precision." },
        { ign: "Killjoy", name: "Mei Zhang", role: "Sentinel", country: "CHN", bio: "Tech prodigy whose util setups are studied in academy programs. Makes retake impossible." },
        { ign: "Yoru", name: "Liam Wong", role: "Duelist", country: "AUS", bio: "Unpredictable trickster who bends reality. His teleport plays have become legendary memes." }
      ]
    },
    {
      name: "Radiant Warriors",
      region: "SA",
      rank: 4,
      color: "from-green-500 to-emerald-500",
      players: [
        { ign: "Chamber", name: "Gabriel Silva", role: "Sentinel", country: "BRA", bio: "Calculated marksman with ice in his veins. Never misses operator shots when it matters most." },
        { ign: "Neon", name: "Isabella Santos", role: "Duelist", country: "BRA", bio: "Electric speedster who moves faster than enemies can react. Specializes in split-second decisions." },
        { ign: "KAY/O", name: "Diego Fernandez", role: "Initiator", country: "ARG", bio: "Suppression expert who shuts down enemy abilities. Former military tactical analyst." },
        { ign: "Astra", name: "Camila Morales", role: "Controller", country: "CHL", bio: "Cosmic controller who manipulates the battlefield from above. Unmatched global presence." },
        { ign: "Skye", name: "Luis Gomez", role: "Initiator", country: "COL", bio: "Support specialist whose flashes and heals keep the team alive in extended firefights." }
      ]
    }
  ],
  rocketsoccer: [
    {
      name: "Turbo Titans",
      region: "NA",
      rank: 1,
      color: "from-blue-500 to-cyan-500",
      players: [
        { ign: "RocketMan", name: "Chris Anderson", role: "Striker", country: "USA", bio: "High-octane striker with insane aerial mechanics. Scored the winning goal in last year's championship." },
        { ign: "AerialAce", name: "Jordan Lee", role: "Midfielder", country: "USA", bio: "Freestyle champion turned competitive player. Executes ceiling shots with 90% consistency." },
        { ign: "GoalKeeper", name: "Ryan Mitchell", role: "Defender", country: "CAN", bio: "Wall of defense who reads opponents like a book. Has the highest save percentage in the league." }
      ]
    },
    {
      name: "Supersonic Legends",
      region: "EU",
      rank: 2,
      color: "from-orange-500 to-red-500",
      players: [
        { ign: "BoostMaster", name: "Pierre Laurent", role: "Striker", country: "FRA", bio: "Boost management genius who never runs out. Punishes every mistake with powerful shots." },
        { ign: "FlipReset", name: "Max Müller", role: "Midfielder", country: "GER", bio: "Mechanical wizard famous for triple flip reset goals. Innovates new techniques monthly." },
        { ign: "Demolition", name: "Tom Davies", role: "Defender", country: "UK", bio: "Aggressive defender who disrupts enemy rotations. Demo king with over 1000 demolitions." }
      ]
    },
    {
      name: "Championship Drive",
      region: "OCE",
      rank: 3,
      color: "from-purple-500 to-pink-500",
      players: [
        { ign: "Ceiling", name: "Jack Thompson", role: "Striker", country: "AUS", bio: "Ceiling shot specialist who scores from impossible angles. Clutch performer in overtime." },
        { ign: "GroundGame", name: "Oliver Smith", role: "Midfielder", country: "NZL", bio: "Fundamental player with perfect positioning. Rarely goes for flashy plays but always scores." },
        { ign: "MidField", name: "Ethan Brown", role: "Defender", country: "AUS", bio: "Rotation expert who maintains perfect field presence. Never caught out of position." }
      ]
    },
    {
      name: "Velocity Elite",
      region: "MENA",
      rank: 4,
      color: "from-yellow-500 to-orange-500",
      players: [
        { ign: "Striker", name: "Ahmed Hassan", role: "Striker", country: "EGY", bio: "Rising star with lightning-fast decision making. Youngest player to reach Grand Champion." },
        { ign: "Defender", name: "Omar Al-Saud", role: "Defender", country: "SAU", bio: "Patient defender who waits for the perfect moment to clear. Master of fake challenges." },
        { ign: "AllRounder", name: "Khalid Rahman", role: "Midfielder", country: "UAE", bio: "Jack of all trades who fills any role. Adapts playstyle mid-match to counter opponents." }
      ]
    }
  ],
  smash: [
    {
      name: "Final Smash Pros",
      region: "NA",
      rank: 1,
      color: "from-red-500 to-pink-500",
      players: [
        { ign: "FoxMain", name: "Marcus Taylor", role: "Fox", country: "USA", bio: "Lightning-fast Fox player with frame-perfect shine combos. 5-year tournament veteran." },
        { ign: "MarioMaster", name: "Carlos Diaz", role: "Mario", country: "MEX", bio: "Fundamental Mario main who punishes every mistake. Known for amazing comeback victories." },
        { ign: "LinkLegend", name: "Jake Morrison", role: "Link", country: "USA", bio: "Zoning specialist whose bomb and arrow setups control the entire stage." },
        { ign: "PikaPro", name: "Amy Chen", role: "Pikachu", country: "CAN", bio: "Electric player with incredible edge guarding. Her Thunder spikes are unavoidable." },
        { ign: "FalconPunch", name: "Derek Stone", role: "Capt. Falcon", country: "USA", bio: "Hype machine who lands disrespectful Falcon Punches in grand finals. Crowd favorite." }
      ]
    },
    {
      name: "Platform Kings",
      region: "JP",
      rank: 2,
      color: "from-blue-500 to-purple-500",
      players: [
        { ign: "SwordFighter", name: "Kenji Yamamoto", role: "Cloud", country: "JPN", bio: "Limit Break master who dominates neutral. Studied frame data for 10,000 hours." },
        { ign: "ShieldBreaker", name: "Hiro Nakamura", role: "Marth", country: "JPN", bio: "Spacing god with perfect tipper consistency. Wins matches without taking damage." },
        { ign: "ComboWizard", name: "Ryu Sato", role: "Joker", country: "JPN", bio: "Arsene user who turns the tide with comeback mechanics. Undefeated in 2025." },
        { ign: "EdgeGuard", name: "Akira Suzuki", role: "Sephiroth", country: "JPN", bio: "Range abuser with godlike edge guarding. Forces opponents to approach recklessly." },
        { ign: "TechSkill", name: "Yuki Takahashi", role: "Sheik", country: "JPN", bio: "Technical player with insane combo extensions. Reaction time in top 0.1% globally." }
      ]
    },
    {
      name: "Knockout Crew",
      region: "EU",
      rank: 3,
      color: "from-green-500 to-cyan-500",
      players: [
        { ign: "SmashGod", name: "Viktor Petrov", role: "Steve", country: "RUS", bio: "Minecraft Steve master who builds walls mid-combo. Campy playstyle tilts opponents." },
        { ign: "WavedashKing", name: "Leon Fischer", role: "Kazuya", country: "GER", bio: "FGC veteran who brings traditional fighting game execution to Smash platform chaos." },
        { ign: "LCancel", name: "Pablo Garcia", role: "Samus", country: "ESP", bio: "Charge shot specialist who controls pace of every match. Patient and calculated." },
        { ign: "ParryMaster", name: "Henri Blanc", role: "Lucina", country: "FRA", bio: "Counter specialist with incredible reads. Parries attacks that shouldn't be parriable." },
        { ign: "RecoveryPro", name: "Lars Eriksen", role: "Zelda", country: "NOR", bio: "Teleport mixup artist who escapes impossible situations. Never gets edge guarded." }
      ]
    },
    {
      name: "Ultimate Champions",
      region: "SA",
      rank: 4,
      color: "from-orange-500 to-yellow-500",
      players: [
        { ign: "DashDancer", name: "Rafael Costa", role: "Roy", country: "BRA", bio: "Aggressive swordie with blazing fast movement. Overwhelms opponents with pressure." },
        { ign: "SpacingKing", name: "Miguel Torres", role: "Ike", country: "ARG", bio: "Heavy hitter who wins neutral with superior spacing. One mistake equals 60% damage." },
        { ign: "NeutralGame", name: "Sofia Ramirez", role: "Palutena", country: "CHL", bio: "Fundamental player with pristine neutral game. Rarely commits to unsafe options." },
        { ign: "FrameData", name: "Juan Herrera", role: "Snake", country: "PER", bio: "Explosive expert who plants traps everywhere. Forces opponents into his minefield." },
        { ign: "MindGames", name: "Ana Vargas", role: "Peach", country: "COL", bio: "Float-canceling queen with incredible conditioning. Opponents can't predict her movements." }
      ]
    }
  ],
  bashroyal: [
    {
      name: "Royal Champions",
      region: "NA",
      rank: 1,
      color: "from-red-500 to-blue-500",
      players: [
        { ign: "KingSlayer", name: "Brandon Lee", role: "Offensive", country: "USA", bio: "Aggressive player who wins through relentless pressure. Takes towers in under 60 seconds." },
        { ign: "TowerDefender", name: "Jessica Martinez", role: "Defensive", country: "USA", bio: "Defensive mastermind who turns defense into counter-attacks. Elixir management expert." },
        { ign: "ElixirMaster", name: "Kevin Nguyen", role: "Balanced", country: "CAN", bio: "Perfectly balanced player who never wastes elixir. Wins through superior economy." },
        { ign: "CycleKing", name: "Anthony Brown", role: "Cycle Deck", country: "USA", bio: "Fast cycle specialist who chips away towers. Plays 3x faster than normal players." }
      ]
    },
    {
      name: "Arena Legends",
      region: "EU",
      rank: 2,
      color: "from-purple-500 to-blue-500",
      players: [
        { ign: "MegaKnight", name: "Alessandro Bianchi", role: "Beatdown", country: "ITA", bio: "Heavy beatdown player who builds unstoppable pushes. Wins through overwhelming force." },
        { ign: "LogBait", name: "Marie Dupont", role: "Control", country: "FRA", bio: "Bait specialist who baits out spells then punishes. Psychological warfare expert." },
        { ign: "SpellCaster", name: "Oliver Wagner", role: "Spell Cycle", country: "GER", bio: "Spell cycle master who wins without touching the bridge. Frustrates opponents." },
        { ign: "BridgeSpam", name: "Carlos Mendez", role: "Aggressive", country: "ESP", bio: "Bridge spam legend who applies non-stop pressure. Opponents can't breathe." }
      ]
    },
    {
      name: "Crown Crushers",
      region: "APAC",
      rank: 3,
      color: "from-red-500 to-pink-500",
      players: [
        { ign: "HogRider", name: "Chen Wei", role: "Cycle", country: "CHN", bio: "Hog cycle virtuoso with perfect prediction timing. Outcycles any deck." },
        { ign: "XBowMaster", name: "Kim Min-jun", role: "Siege", country: "KOR", bio: "Siege specialist who locks down the battlefield. Defenders can't break through." },
        { ign: "MinerControl", name: "Raj Kumar", role: "Control", country: "IND", bio: "Miner control expert with unpredictable placements. Chip damage accumulates fast." },
        { ign: "BalloonFreeze", name: "Takeshi Sato", role: "Combo", country: "JPN", bio: "Combo player who executes devastating balloon freeze pushes. One mistake is GG." }
      ]
    },
    {
      name: "Trophy Titans",
      region: "SA",
      rank: 4,
      color: "from-green-500 to-cyan-500",
      players: [
        { ign: "GiantPrince", name: "Mateo Silva", role: "Beatdown", country: "BRA", bio: "Beatdown specialist who builds massive pushes. Towers crumble before his Giants." },
        { ign: "GoblinBarrel", name: "Sofia Lopez", role: "Bait", country: "ARG", bio: "Bait queen who always finds a way to connect barrel. Mind games on another level." },
        { ign: "RoyalGiant", name: "Diego Alvarez", role: "Bridge Spam", country: "MEX", bio: "Royal Giant user who constantly pressures. Opponents can't keep up with the pace." },
        { ign: "PekkaRam", name: "Carmen Rojas", role: "Heavy", country: "CHL", bio: "Heavy deck master who destroys with PEKKA and Ram. Unstoppable when ahead." }
      ]
    }
  ]
};

export function TeamsSection() {
  return (
    <section className="py-24 px-4 bg-slate-900/30 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, -30, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:48px_48px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl mb-4 text-white">Competing Teams</h2>
          <p className="text-slate-400 text-xl">The world's best teams battle for glory</p>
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
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {teams.tacticalstrike.map((team) => (
                <TeamCard key={team.name} team={team} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="rocketsoccer">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {teams.rocketsoccer.map((team) => (
                <TeamCard key={team.name} team={team} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="smash">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {teams.smash.map((team) => (
                <TeamCard key={team.name} team={team} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="bashroyal">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {teams.bashroyal.map((team) => (
                <TeamCard key={team.name} team={team} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

function TeamCard({ team }: { team: any }) {
  const [hoveredPlayer, setHoveredPlayer] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      whileHover={{ scale: 1.05 }}
    >
      <Card className="bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-all duration-300 overflow-hidden group">
        <motion.div 
          className={`h-1 bg-gradient-to-r ${team.color}`}
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          style={{ backgroundSize: "200% 100%" }}
        ></motion.div>
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-xl mb-2 text-white">{team.name}</h3>
              <Badge variant="outline" className="border-slate-700 text-slate-400">
                {team.region}
              </Badge>
            </div>
            {team.rank === 1 && (
              <motion.div
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Trophy className="w-5 h-5 text-yellow-500" />
              </motion.div>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-slate-400 mb-3">
              <Users className="w-4 h-4" />
              <span>Roster</span>
            </div>
            <div className="space-y-3">
              {team.players.map((player: any, idx: number) => (
                <motion.div
                  key={player.ign}
                  className="px-3 py-3 bg-slate-800/50 rounded hover:bg-slate-800/70 transition-colors cursor-pointer relative"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ x: 5 }}
                  onMouseEnter={() => setHoveredPlayer(player.ign)}
                  onMouseLeave={() => setHoveredPlayer(null)}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white">{player.ign}</span>
                    <Badge 
                      variant="outline" 
                      className="border-slate-600 text-slate-400 text-xs"
                    >
                      {player.country}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-400">{player.name}</span>
                    <span className={`bg-gradient-to-r ${team.color} bg-clip-text text-transparent`}>
                      {player.role}
                    </span>
                  </div>
                  {hoveredPlayer === player.ign && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-xs text-slate-400 mt-2 pt-2 border-t border-slate-700"
                    >
                      {player.bio}
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}