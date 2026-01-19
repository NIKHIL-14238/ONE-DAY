import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Camera } from "lucide-react";

export default function Profile() {
  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-heading font-bold text-white mb-8">Profile Settings</h1>

        <div className="bg-card glass-card rounded-xl border border-border p-6 md:p-8 space-y-8">
            
            {/* Profile Picture Section */}
            <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="relative group cursor-pointer">
                    <Avatar className="h-24 w-24 border-4 border-secondary shadow-xl">
                        <AvatarFallback className="bg-primary/20 text-primary text-2xl font-bold">AC</AvatarFallback>
                    </Avatar>
                    <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Camera className="h-6 w-6 text-white" />
                    </div>
                </div>
                <div className="text-center md:text-left space-y-2">
                    <h2 className="text-xl font-bold text-white">Alex Chen</h2>
                    <p className="text-sm text-muted-foreground">Preparing for <span className="text-primary">Software Engineering Placements</span></p>
                    <Button variant="outline" size="sm" className="mt-2">Change Avatar</Button>
                </div>
            </div>

            <Separator className="bg-secondary" />

            {/* Personal Info */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Personal Information</h3>
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="name">Display Name</Label>
                        <Input id="name" defaultValue="Alex Chen" className="bg-secondary/30 border-secondary" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" defaultValue="alex@example.com" className="bg-secondary/30 border-secondary" />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="bio">Bio</Label>
                        <Input id="bio" defaultValue="Aspiring Full Stack Developer. Coffee enthusiast." className="bg-secondary/30 border-secondary" />
                    </div>
                </div>
            </div>

            <Separator className="bg-secondary" />

            {/* Goals */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Study Goals</h3>
                <div className="grid gap-4 md:grid-cols-2">
                     <div className="space-y-2">
                        <Label htmlFor="target">Daily Target (Hours)</Label>
                        <Input id="target" type="number" defaultValue="4" className="bg-secondary/30 border-secondary" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="exam">Exam Type</Label>
                        <Input id="exam" defaultValue="Placements" className="bg-secondary/30 border-secondary" />
                    </div>
                </div>
            </div>

            <Separator className="bg-secondary" />

            {/* Preferences */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Preferences</h3>
                <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                        <Label>Public Profile</Label>
                        <p className="text-xs text-muted-foreground">Allow others to see your progress on the leaderboard.</p>
                    </div>
                    <Switch checked={true} />
                </div>
                 <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                        <Label>Daily Reminders</Label>
                        <p className="text-xs text-muted-foreground">Get notified at 9 AM to start your day.</p>
                    </div>
                    <Switch checked={true} />
                </div>
                 <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                        <Label>Dark Mode</Label>
                        <p className="text-xs text-muted-foreground">Always on for better focus.</p>
                    </div>
                    <Switch checked={true} disabled />
                </div>
            </div>

            <div className="flex justify-end pt-4">
                <Button className="bg-primary text-primary-foreground font-bold px-8">Save Changes</Button>
            </div>

        </div>
      </div>
    </Layout>
  );
}