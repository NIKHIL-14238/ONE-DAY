import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, TrendingUp, Calendar, Clock, Flame } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

const HeatmapGrid = () => {
  // Mock data for heatmap
  const days = Array.from({ length: 364 }, (_, i) => {
    const intensity = Math.random() > 0.7 ? Math.floor(Math.random() * 4) : 0;
    return intensity;
  });

  const getColor = (level: number) => {
    switch (level) {
      case 1: return "bg-primary/30";
      case 2: return "bg-primary/50";
      case 3: return "bg-primary/70";
      case 4: return "bg-primary";
      default: return "bg-secondary";
    }
  };

  return (
    <div className="flex flex-wrap gap-1 w-full max-w-[800px] mt-4">
      {days.map((level, i) => (
        <div 
            key={i} 
            className={`h-2.5 w-2.5 rounded-sm ${getColor(level)} transition-all hover:scale-125 cursor-pointer`}
            title={`Day ${i+1}: ${level > 0 ? 'Studied' : 'Rest'}`}
        />
      ))}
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