import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Trash2, Edit2, CheckCircle2, Circle } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Task {
  id: number;
  text: string;
  completed: boolean;
  category: string;
}

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: "Complete DSA practice", completed: false, category: "Study" },
    { id: 2, text: "Review React patterns", completed: true, category: "Tech" },
    { id: 3, text: "Read System Design blog", completed: false, category: "Reading" },
  ]);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (!newTask.trim()) return;
    const task: Task = {
      id: Date.now(),
      text: newTask,
      completed: false,
      category: "General",
    };
    setTasks([task, ...tasks]);
    setNewTask("");
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-heading font-bold text-white mb-2">Tasks</h1>
          <p className="text-muted-foreground">Manage your daily study goals.</p>
        </header>

        <div className="flex gap-2 mb-8">
          <Input 
            placeholder="Add a new task..." 
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
            className="bg-secondary/30 border-secondary focus:border-primary/50 h-12 rounded-xl"
          />
          <Button onClick={addTask} size="lg" className="rounded-xl h-12 px-6">
            <Plus className="h-5 w-5 mr-2" /> Add
          </Button>
        </div>

        <div className="space-y-3">
          <AnimatePresence>
            {tasks.map((task) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className={`group flex items-center justify-between p-4 rounded-xl border transition-all ${
                  task.completed 
                    ? "bg-secondary/10 border-transparent opacity-60" 
                    : "bg-secondary/30 border-secondary hover:border-primary/20"
                }`}
              >
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => toggleTask(task.id)}
                    className={`transition-colors ${task.completed ? "text-primary" : "text-muted-foreground hover:text-primary"}`}
                  >
                    {task.completed ? <CheckCircle2 className="h-6 w-6" /> : <Circle className="h-6 w-6" />}
                  </button>
                  <div>
                    <span className={`text-sm font-medium ${task.completed ? "line-through text-muted-foreground" : "text-white"}`}>
                      {task.text}
                    </span>
                    <div className="flex gap-2 mt-1">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-primary/70 bg-primary/10 px-2 py-0.5 rounded">
                        {task.category}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-white">
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => deleteTask(task.id)}
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {tasks.length === 0 && (
            <div className="text-center py-12 border-2 border-dashed border-secondary rounded-2xl">
              <p className="text-muted-foreground">No tasks for today. Take a break!</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}