import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import Study from "@/pages/study";
import Leaderboard from "@/pages/leaderboard";
import Resources from "@/pages/resources";
import Profile from "@/pages/profile";
import Tasks from "@/pages/tasks";
import Stats from "@/pages/stats";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/tasks" component={Tasks} />
      <Route path="/study" component={Study} />
      <Route path="/stats" component={Stats} />
      <Route path="/leaderboard" component={Leaderboard} />
      <Route path="/resources" component={Resources} />
      <Route path="/profile" component={Profile} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;