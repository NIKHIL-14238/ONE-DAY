import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Folder, FileText, Search, Plus, MoreVertical, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const folders = [
  { id: 1, name: "DSA Notes", items: 12, color: "text-blue-400" },
  { id: 2, name: "System Design", items: 8, color: "text-purple-400" },
  { id: 3, name: "React Patterns", items: 5, color: "text-primary" },
  { id: 4, name: "Interview Prep", items: 15, color: "text-orange-400" },
];

const recentFiles = [
  { id: 1, name: "Graph_Algorithms_CheatSheet.pdf", size: "2.4 MB", date: "2 hrs ago", type: "pdf" },
  { id: 2, name: "Blind_75_Questions.xlsx", size: "125 KB", date: "Yesterday", type: "xls" },
  { id: 3, name: "Architecture_Diagrams.png", size: "4.1 MB", date: "2 days ago", type: "img" },
  { id: 4, name: "Redux_Middleware_Notes.md", size: "12 KB", date: "3 days ago", type: "doc" },
];

export default function Resources() {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
                <h1 className="text-3xl font-heading font-bold text-white mb-2">Resources</h1>
                <p className="text-muted-foreground">Your personal knowledge base.</p>
            </div>
            <div className="flex gap-2">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    <Plus className="h-4 w-4 mr-2" /> Upload
                </Button>
            </div>
        </div>

        <div className="relative mb-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
                placeholder="Search files, folders, or tags..." 
                className="pl-10 bg-secondary/30 border-secondary focus:border-primary/50 h-12 rounded-xl"
            />
        </div>

        <h2 className="text-lg font-bold text-white mb-4">Folders</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {folders.map((folder) => (
                <Card key={folder.id} className="glass-card hover:bg-secondary/40 transition-colors cursor-pointer group">
                    <CardContent className="p-6 flex flex-col items-center text-center">
                        <Folder className={`h-12 w-12 mb-3 ${folder.color} fill-current opacity-20 group-hover:opacity-40 transition-opacity`} />
                        <h3 className="font-bold text-white mb-1">{folder.name}</h3>
                        <p className="text-xs text-muted-foreground">{folder.items} items</p>
                    </CardContent>
                </Card>
            ))}
            <Card className="glass-card border-dashed border-2 border-secondary hover:border-primary/50 transition-colors cursor-pointer flex items-center justify-center min-h-[140px]">
                 <div className="flex flex-col items-center text-muted-foreground">
                    <Plus className="h-8 w-8 mb-2" />
                    <span className="text-sm font-medium">New Folder</span>
                 </div>
            </Card>
        </div>

        <h2 className="text-lg font-bold text-white mb-4">Recent Files</h2>
        <div className="space-y-2">
            {recentFiles.map((file) => (
                <div key={file.id} className="flex items-center justify-between p-4 rounded-xl bg-secondary/20 border border-transparent hover:bg-secondary/40 hover:border-primary/10 transition-colors group">
                    <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-lg bg-secondary/50 flex items-center justify-center">
                            <FileText className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                        <div>
                            <h4 className="font-medium text-white text-sm">{file.name}</h4>
                            <div className="flex gap-2 text-xs text-muted-foreground">
                                <span>{file.size}</span>
                                <span>•</span>
                                <span>{file.date}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button size="icon" variant="ghost" className="h-8 w-8 hover:bg-secondary">
                            <Download className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="ghost" className="h-8 w-8 hover:bg-secondary">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </Layout>
  );
}