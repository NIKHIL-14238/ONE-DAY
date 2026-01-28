import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, TrendingUp, Calendar, Clock, Flame } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { format, subDays, startOfToday } from "date-fns";

const HeatmapGrid = () => {
  // Generate mock data for the last 52 weeks (364 days)
  const today = startOfToday();
  const data = Array.from({ length: 364 }, (_, i) => {
    const date = subDays(today, 363 - i);
    // Random intensity: 0 (none), 1-2 (low), 3 (medium), 4 (high)
    const intensity = Math.random() > 0.6 ? Math.floor(Math.random() * 4) + 1 : 0;
    const hours = intensity === 0 ? 0 : (intensity * 1.5 + Math.random()).toFixed(1);
    return { date, intensity, hours };
  });

  // Group data into weeks (7 days each) for columns
  const weeks = [];
  for (let i = 0; i < data.length; i += 7) {
    weeks.push(data.slice(i, i + 7));
  }

  const getColor = (level: number) => {
    switch (level) {
      case 1: return "bg-[#0e4429]"; // Low (LeetCode dark green)
      case 2: return "bg-[#006d32]"; // Low-Medium
      case 3: return "bg-[#26a641]"; // Medium
      case 4: return "bg-[#39d353]"; // High
      default: return "bg-[#161b22]"; // None (LeetCode empty)
    }
  };

  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="flex flex-col space-y-2 mt-4 overflow-x-auto pb-2">
      <div className="flex gap-1 min-w-max">
        {/* Day labels column */}
        <div className="flex flex-col gap-1 pr-2 text-[10px] text-muted-foreground justify-between py-1">
          {dayLabels.map((day, i) => (
            <span key={day} className={i % 2 === 0 ? 'invisible' : ''}>{day}</span>
          ))}
        </div>

        {/* The Grid */}
        <div className="flex gap-1">
          <TooltipProvider delayDuration={0}>
            {weeks.map((week, weekIdx) => (
              <div key={weekIdx} className="flex flex-col gap-1">
                {week.map((day, dayIdx) => (
                  <Tooltip key={dayIdx}>
                    <TooltipTrigger asChild>
                      <div
                        className={`h-3 w-3 rounded-[2px] ${getColor(day.intensity)} transition-colors cursor-pointer hover:ring-1 hover:ring-primary/50`}
                      />
                    </TooltipTrigger>
                    <TooltipContent side="top" className="bg-[#0f172a] border-border text-xs px-2 py-1">
                      <p className="font-semibold text-white">
                        {day.hours} hours studied
                      </p>
                      <p className="text-muted-foreground">
                        {format(day.date, "MMM do, yyyy")}
                      </p>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </div>
            ))}
          </TooltipProvider>
        </div>
      </div>
      
      {/* Legend */}
      <div className="flex items-center gap-2 text-[10px] text-muted-foreground self-end pt-2">
        <span>Less</span>
        <div className="h-3 w-3 rounded-[2px] bg-[#161b22]" />
        <div className="h-3 w-3 rounded-[2px] bg-[#0e4429]" />
        <div className="h-3 w-3 rounded-[2px] bg-[#006d32]" />
        <div className="h-3 w-3 rounded-[2px] bg-[#26a641]" />
        <div className="h-3 w-3 rounded-[2px] bg-[#39d353]" />
        <span>More</span>
      </div>
    </div>
  );
};

export default function Dashboard() {
  return (
    <Layout>
      <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-white mb-2">Welcome back, Alex.</h1>
          <p className="text-muted-foreground">You've improved by <span className="text-primary font-semibold">+12%</span> this week. Keep focused.</p>
        </div>
        <Link href="/study">
            <Button size="lg" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(74,222,128,0.3)] transition-all hover:scale-105 active:scale-95 group font-semibold">
            <Play className="mr-2 h-4 w-4 fill-current group-hover:ml-1 transition-all" /> Start Session
            </Button>
        </Link>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="glass-card h-full border-l-4 border-l-orange-500">
            <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium text-muted-foreground">Current Streak</p>
                <Flame className="h-5 w-5 text-orange-500" />
                </div>
                <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-bold font-mono text-white">12</h3>
                <span className="text-sm text-muted-foreground">days</span>
                </div>
            </CardContent>
            </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="glass-card h-full border-l-4 border-l-blue-500">
            <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium text-muted-foreground">Total Hours</p>
                <Clock className="h-5 w-5 text-blue-500" />
                </div>
                <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-bold font-mono text-white">48.5</h3>
                <span className="text-sm text-muted-foreground">hrs</span>
                </div>
            </CardContent>
            </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="glass-card h-full border-l-4 border-l-purple-500">
            <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium text-muted-foreground">Sessions</p>
                <Calendar className="h-5 w-5 text-purple-500" />
                </div>
                <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-bold font-mono text-white">34</h3>
                <span className="text-sm text-muted-foreground">total</span>
                </div>
            </CardContent>
            </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card className="glass-card h-full border-l-4 border-l-primary">
            <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium text-muted-foreground">Rank</p>
                <TrendingUp className="h-5 w-5 text-primary" />
                </div>
                <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-bold font-mono text-white">#42</h3>
                <span className="text-sm text-primary font-medium">Top 5%</span>
                </div>
            </CardContent>
            </Card>
        </motion.div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="md:col-span-2"
        >
            <Card className="glass-card h-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    Consistency Map
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Every block represents a day. Darker green means more study time.</p>
                <HeatmapGrid />
            </CardContent>
            </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <Card className="glass-card h-full">
            <CardHeader>
                <CardTitle>Daily Quote</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col justify-center h-[80%]">
                <blockquote className="border-l-2 border-primary pl-4 italic text-muted-foreground">
                "It does not matter how slowly you go as long as you do not stop."
                </blockquote>
                <p className="mt-4 text-sm font-bold text-white text-right">- Confucius</p>
            </CardContent>
            </Card>
        </motion.div>
      </div>
    </Layout>
  );
}