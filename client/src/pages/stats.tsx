import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from "recharts";
import { Clock, CheckCircle2, Flame, TrendingUp } from "lucide-react";

const data = [
  { name: 'Mon', hours: 4, tasks: 5 },
  { name: 'Tue', hours: 6, tasks: 8 },
  { name: 'Wed', hours: 3, tasks: 3 },
  { name: 'Thu', hours: 7, tasks: 12 },
  { name: 'Fri', hours: 5, tasks: 7 },
  { name: 'Sat', hours: 8, tasks: 15 },
  { name: 'Sun', hours: 2, tasks: 2 },
];

export default function Stats() {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-heading font-bold text-white mb-2">Productivity Stats</h1>
          <p className="text-muted-foreground">Deep dive into your study patterns.</p>
        </header>

        <div className="grid gap-6 md:grid-cols-3 mb-8">
          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Focus Time</p>
                  <h3 className="text-2xl font-bold text-white">35.5h</h3>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Weekly Goal: 40h</span>
                  <span className="text-primary font-bold">88%</span>
                </div>
                <Progress value={88} className="h-1.5" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Tasks Done</p>
                  <h3 className="text-2xl font-bold text-white">52</h3>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Completion Rate</span>
                  <span className="text-blue-500 font-bold">92%</span>
                </div>
                <Progress value={92} className="h-1.5" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-xl bg-orange-500/10 text-orange-500">
                  <Flame className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Best Day</p>
                  <h3 className="text-2xl font-bold text-white">Saturday</h3>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-orange-500 font-bold">
                <TrendingUp className="h-4 w-4" />
                <span>+15% from last week</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="glass-card mb-8">
          <CardContent className="pt-6 h-[400px]">
            <h3 className="text-lg font-bold text-white mb-6">Study Hours per Day</h3>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12 }}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12 }}
                />
                <Tooltip 
                  cursor={{ fill: '#334155', opacity: 0.4 }}
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                />
                <Bar dataKey="hours" radius={[4, 4, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.hours > 5 ? 'var(--color-primary)' : '#334155'} 
                      className="transition-all duration-300"
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}