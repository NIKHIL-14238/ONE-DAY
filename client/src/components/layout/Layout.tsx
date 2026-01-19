import { AppSidebar, MobileNav } from "./AppSidebar";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background text-foreground font-sans selection:bg-primary/20 selection:text-primary">
      <AppSidebar />
      <main className="flex-1 overflow-y-auto overflow-x-hidden md:pb-0 pb-20">
        <div className="container mx-auto max-w-7xl p-6 md:p-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {children}
        </div>
      </main>
      <MobileNav />
    </div>
  );
}