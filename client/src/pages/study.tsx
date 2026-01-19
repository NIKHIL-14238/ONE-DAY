import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useState, useEffect } from "react";
import { Play, Pause, Square, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Study() {
  const [isActive, setIsActive] = useState(false);
  const [time, setTime] = useState(0); // in seconds
  const [sessionType, setSessionType] = useState<"focus" | "break">("focus");

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setTime(0);
  };

  // Mock sessions
  const sessions = [
    { id: 1, type: "DSA Practice", duration: "45m", time: "10:00 AM" },
    { id: 2, type: "System Design", duration: "1h 20m", time: "Yesterday" },
    { id: 3, type: "React Docs", duration: "30m", time: "Yesterday" },
  ];

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-heading font-bold text-white mb-8">Focus Session</h1>

        <div className="grid gap-8 md:grid-cols-2">
            {/* Timer Card */}
          <Card className="glass-card flex flex-col items-center justify-center p-12 min-h-[500px] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
            
            <div className="relative mb-12">
                {/* Outer Ring Effect */}
                <div className={cn("absolute inset-0 rounded-full blur-3xl transition-all duration-1000", isActive ? "bg-primary/20 scale-125" : "bg-transparent scale-100")}></div>
                
                <div className="w-64 h-64 rounded-full border-8 border-secondary flex items-center justify-center relative bg-background/50 backdrop-blur-sm shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                    <div className="text-center z-10">
                        <div className="text-5xl font-mono font-bold tracking-widest text-white tabular-nums drop-shadow-lg">
                            {formatTime(time)}
                        </div>
                        <p className="text-muted-foreground mt-2 uppercase tracking-widest text-xs font-semibold">
                            {isActive ? "Focusing..." : "Ready"}
                        </p>
                    </div>
                    
                    {/* Simple SVG progress ring (static for mock) */}
                     <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="4" className="text-secondary opacity-30" />
                        {isActive && (
                            <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="4" className="text-primary animate-[spin_4s_linear_infinite] origin-center opacity-80" strokeDasharray="20 10" />
                        )}
                    </svg>
                </div>
            </div>

            <div className="flex gap-4">
                <Button 
                    size="icon" 
                    variant="outline" 
                    className="h-14 w-14 rounded-full border-2 border-secondary hover:border-primary/50 hover:bg-primary/10 transition-all"
                    onClick={resetTimer}
                >
                    <RotateCcw className="h-5 w-5" />
                </Button>

                <Button 
                    size="lg" 
                    className={cn(
                        "h-14 px-8 rounded-full text-lg font-bold transition-all shadow-lg hover:scale-105 active:scale-95",
                        isActive ? "bg-amber-500 hover:bg-amber-600 text-white" : "bg-primary hover:bg-primary/90 text-primary-foreground"
                    )}
                    onClick={toggleTimer}
                >
                    {isActive ? <Pause className="mr-2 fill-current" /> : <Play className="mr-2 fill-current" />}
                    {isActive ? "Pause" : "Start Focus"}
                </Button>

                <Button 
                    size="icon" 
                    variant="outline" 
                    className="h-14 w-14 rounded-full border-2 border-secondary hover:border-destructive/50 hover:bg-destructive/10 hover:text-destructive transition-all"
                >
                    <Square className="h-5 w-5 fill-current" />
                </Button>
            </div>
          </Card>

          {/* Recent Sessions */}
          <div className="space-y-6">
            <Card className="glass-card h-full">
                <CardContent className="pt-6">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <RotateCcw className="h-5 w-5 text-muted-foreground" />
                        Recent Sessions
                    </h2>
                    <div className="space-y-4">
                        {sessions.map((session) => (
                            <div key={session.id} className="group flex items-center justify-between p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 border border-transparent hover:border-primary/20 transition-all cursor-pointer">
                                <div>
                                    <h3 className="font-medium text-white group-hover:text-primary transition-colors">{session.type}</h3>
                                    <p className="text-xs text-muted-foreground">{session.time}</p>
                                </div>
                                <div className="font-mono text-sm font-bold bg-background/50 px-3 py-1 rounded-md">
                                    {session.duration}
                                </div>
                            </div>
                        ))}
                        <div className="p-4 rounded-xl border border-dashed border-muted text-center text-sm text-muted-foreground hover:bg-secondary/20 transition-colors cursor-pointer">
                            + Log Manual Session
                        </div>
                    </div>
                </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}