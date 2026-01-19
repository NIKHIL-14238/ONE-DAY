import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Medal, Flame } from "lucide-react";

const leaderboardData = [
  { id: 1, name: "Alex Chen", streak: 12, hours: 48.5, score: 2450, avatar: "AC" },
  { id: 2, name: "Sarah Jones", streak: 45, hours: 42.0, score: 2100, avatar: "SJ" },
  { id: 3, name: "Mike Ross", streak: 8, hours: 39.2, score: 1950, avatar: "MR" },
  { id: 4, name: "Emily Wang", streak: 15, hours: 35.0, score: 1800, avatar: "EW" },
  { id: 5, name: "David Kim", streak: 3, hours: 31.5, score: 1650, avatar: "DK" },
];

export default function Leaderboard() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
            <div>
                <h1 className="text-3xl font-heading font-bold text-white mb-2">Leaderboard</h1>
                <p className="text-muted-foreground">Competitors studying for <span className="text-white font-medium">Software Engineering</span></p>
            </div>
            <div className="flex gap-2">
                <div className="px-4 py-2 bg-secondary rounded-lg text-sm font-medium text-muted-foreground">Global</div>
                <div className="px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-lg text-sm font-medium">Friends</div>
            </div>
        </div>

        <Tabs defaultValue="weekly" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3 bg-secondary/50 mb-8 p-1">
            <TabsTrigger value="daily">Daily</TabsTrigger>
            <TabsTrigger value="weekly">Weekly</TabsTrigger>
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
          </TabsList>

          <TabsContent value="weekly">
            <div className="grid gap-4">
                {/* Top 3 Podium Mockup */}
                <div className="grid grid-cols-3 gap-4 mb-8 items-end">
                    <div className="flex flex-col items-center">
                        <Avatar className="h-16 w-16 border-4 border-slate-400 mb-2">
                            <AvatarFallback>SJ</AvatarFallback>
                        </Avatar>
                        <div className="bg-slate-800 p-4 rounded-t-xl w-full text-center h-32 flex flex-col justify-end border-t-4 border-slate-400 relative">
                            <Medal className="h-8 w-8 text-slate-400 absolute -top-4 left-1/2 -translate-x-1/2" />
                            <span className="font-bold text-white">Sarah</span>
                            <span className="text-xs text-muted-foreground">2100 pts</span>
                            <div className="text-2xl font-bold text-slate-500 mt-2">2</div>
                        </div>
                    </div>
                    <div className="flex flex-col items-center">
                        <Avatar className="h-20 w-20 border-4 border-yellow-500 mb-2 shadow-[0_0_20px_rgba(234,179,8,0.3)]">
                            <AvatarFallback>AC</AvatarFallback>
                        </Avatar>
                        <div className="bg-slate-800 p-4 rounded-t-xl w-full text-center h-40 flex flex-col justify-end border-t-4 border-yellow-500 relative bg-gradient-to-b from-yellow-500/10 to-transparent">
                             <Trophy className="h-10 w-10 text-yellow-500 absolute -top-5 left-1/2 -translate-x-1/2 fill-yellow-500/20" />
                            <span className="font-bold text-white text-lg">Alex</span>
                            <span className="text-xs text-yellow-500 font-medium">2450 pts</span>
                            <div className="text-4xl font-bold text-yellow-500 mt-2">1</div>
                        </div>
                    </div>
                    <div className="flex flex-col items-center">
                        <Avatar className="h-16 w-16 border-4 border-orange-700 mb-2">
                            <AvatarFallback>MR</AvatarFallback>
                        </Avatar>
                        <div className="bg-slate-800 p-4 rounded-t-xl w-full text-center h-24 flex flex-col justify-end border-t-4 border-orange-700 relative">
                             <Medal className="h-8 w-8 text-orange-700 absolute -top-4 left-1/2 -translate-x-1/2" />
                            <span className="font-bold text-white">Mike</span>
                            <span className="text-xs text-muted-foreground">1950 pts</span>
                            <div className="text-2xl font-bold text-orange-700 mt-2">3</div>
                        </div>
                    </div>
                </div>

              {leaderboardData.slice(3).map((user, index) => (
                <Card key={user.id} className="glass-card hover:bg-secondary/40 transition-colors border-0 border-b border-border rounded-none first:rounded-t-xl last:rounded-b-xl last:border-0">
                  <CardContent className="flex items-center p-4">
                    <span className="w-8 text-lg font-bold text-muted-foreground">{index + 4}</span>
                    <Avatar className="h-10 w-10 mr-4 border border-primary/20">
                      <AvatarFallback className="bg-secondary text-primary">{user.avatar}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-bold text-white">{user.name}</h3>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Flame className="h-3 w-3 text-orange-500" /> {user.streak} day streak</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono font-bold text-primary text-lg">{user.score}</div>
                      <div className="text-xs text-muted-foreground">{user.hours} hrs</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="daily">
            <div className="text-center py-10 text-muted-foreground">Daily stats reset at midnight.</div>
          </TabsContent>
          <TabsContent value="monthly">
             <div className="text-center py-10 text-muted-foreground">Monthly rankings are calculated on the 1st.</div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}