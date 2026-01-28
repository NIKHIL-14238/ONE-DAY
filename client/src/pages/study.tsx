import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, Coffee, Target } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Study() {
  const [isActive, setIsActive] = useState(false);
  const [time, setTime] = useState(25 * 60); // 25 minutes default
  const [sessionType, setSessionType] = useState<"focus" | "break">("focus");

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime - 1);
      }, 1000);
    } else if (time === 0) {
      setIsActive(false);
      // Logic for switching focus/break could go here
    }
    return () => clearInterval(interval);
  }, [isActive, time]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setTime(sessionType === "focus" ? 25 * 60 : 5 * 60);
  };

  const switchMode = (mode: "focus" | "break") => {
    setSessionType(mode);
    setIsActive(false);
    setTime(mode === "focus" ? 25 * 60 : 5 * 60);
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-heading font-bold text-white mb-8">Pomodoro Timer</h1>

        <div className="grid gap-8 md:grid-cols-2">
          <Card className="glass-card flex flex-col items-center justify-center p-12 min-h-[500px] relative overflow-hidden">
            <div className="flex gap-4 mb-8">
              <Button 
                variant={sessionType === "focus" ? "default" : "outline"}
                className={cn("rounded-full px-6", sessionType === "focus" && "bg-primary text-primary-foreground")}
                onClick={() => switchMode("focus")}
              >
                <Target className="mr-2 h-4 w-4" /> Focus
              </Button>
              <Button 
                variant={sessionType === "break" ? "default" : "outline"}
                className={cn("rounded-full px-6", sessionType === "break" && "bg-blue-500 text-white")}
                onClick={() => switchMode("break")}
              >
                <Coffee className="mr-2 h-4 w-4" /> Break
              </Button>
            </div>
            
            <div className="relative mb-12">
                <div className={cn(
                  "absolute inset-0 rounded-full blur-3xl transition-all duration-1000", 
                  isActive ? (sessionType === "focus" ? "bg-primary/20 scale-125" : "bg-blue-500/20 scale-125") : "bg-transparent scale-100"
                )}></div>
                
                <div className="w-64 h-64 rounded-full border-8 border-secondary flex items-center justify-center relative bg-background/50 backdrop-blur-sm shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                    <div className="text-center z-10">
                        <div className="text-6xl font-mono font-bold tracking-widest text-white tabular-nums drop-shadow-lg">
                            {formatTime(time)}
                        </div>
                        <p className="text-muted-foreground mt-2 uppercase tracking-widest text-xs font-semibold">
                            {isActive ? "Ticking..." : "Paused"}
                        </p>
                    </div>
                    
                     <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="4" className="text-secondary opacity-30" />
                        <circle 
                          cx="50" cy="50" r="46" 
                          fill="none" 
                          stroke="currentColor" 
                          strokeWidth="4" 
                          className={cn("transition-all duration-1000", sessionType === "focus" ? "text-primary" : "text-blue-500")}
                          strokeDasharray="289"
                          strokeDashoffset={289 - (time / (sessionType === "focus" ? 25 * 60 : 5 * 60)) * 289}
                        />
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
                        "h-14 px-12 rounded-full text-lg font-bold transition-all shadow-lg hover:scale-105 active:scale-95",
                        isActive ? "bg-amber-500 hover:bg-amber-600 text-white" : "bg-primary hover:bg-primary/90 text-primary-foreground"
                    )}
                    onClick={toggleTimer}
                >
                    {isActive ? <Pause className="mr-2 fill-current" /> : <Play className="mr-2 fill-current" />}
                    {isActive ? "Pause" : "Start Focus"}
                </Button>
            </div>
          </Card>

          <div className="space-y-6">
            <Card className="glass-card h-full">
              <CardContent className="pt-6">
                <h2 className="text-xl font-bold mb-4">Focus Tips</h2>
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-secondary/30 border border-secondary">
                    <h4 className="font-bold text-white text-sm mb-1">Remove Distractions</h4>
                    <p className="text-xs text-muted-foreground">Put your phone away and close unnecessary tabs.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-secondary/30 border border-secondary">
                    <h4 className="font-bold text-white text-sm mb-1">Hydrate</h4>
                    <p className="text-xs text-muted-foreground">Keep a glass of water nearby to stay alert.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-secondary/30 border border-secondary">
                    <h4 className="font-bold text-white text-sm mb-1">Set a Small Goal</h4>
                    <p className="text-xs text-muted-foreground">Decide exactly what you want to achieve in this session.</p>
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