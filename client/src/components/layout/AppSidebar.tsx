import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Timer, 
  Trophy, 
  FolderOpen, 
  User, 
  LogOut,
  CheckSquare,
  BarChart2
} from "lucide-react";
import { cn } from "@/lib/utils";
import logo from "@assets/generated_images/minimalist_abstract_logo_for_one_day_study_app.png";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: CheckSquare, label: "Tasks", href: "/tasks" },
  { icon: Timer, label: "Pomodoro", href: "/study" },
  { icon: BarChart2, label: "Stats", href: "/stats" },
  { icon: Trophy, label: "Leaderboard", href: "/leaderboard" },
  { icon: FolderOpen, label: "Resources", href: "/resources" },
  { icon: User, label: "Profile", href: "/profile" },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <div className="flex h-screen w-64 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground hidden md:flex">
      <div className="flex items-center gap-3 p-6">
        <div className="h-10 w-10 overflow-hidden rounded-xl bg-primary/20 p-1.5 backdrop-blur-md border border-primary/20 shadow-inner">
           <img src={logo} alt="One Day Logo" className="h-full w-full object-contain" />
        </div>
        <div>
          <h1 className="font-heading text-xl font-bold tracking-tight text-white">One Day</h1>
          <p className="text-xs text-muted-foreground">Improve daily.</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-4 py-4">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href} className={cn(
                  "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 cursor-pointer",
                  isActive
                    ? "bg-sidebar-primary/10 text-sidebar-primary shadow-[0_0_15px_rgba(74,222,128,0.1)] border border-sidebar-primary/20"
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}>
                <item.icon className={cn("h-5 w-5", isActive ? "stroke-[2.5px]" : "stroke-[1.5px]")} />
                {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-4">
        <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
          <LogOut className="h-5 w-5" />
          Logout
        </button>
      </div>
    </div>
  );
}

export function MobileNav() {
  const [location] = useLocation();
  
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 border-t border-border bg-background/80 backdrop-blur-lg p-4 z-50 flex justify-around">
        {navItems.map((item) => {
            const isActive = location === item.href;
            return (
             <Link key={item.href} href={item.href} className={cn(
                "p-2 transition-colors",
                isActive ? "text-primary" : "text-muted-foreground hover:text-primary"
             )}>
                <item.icon className="h-6 w-6" />
            </Link>
            )
        })}
    </div>
  )
}