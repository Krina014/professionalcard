import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Sparkles, Zap, TrendingUp, User, Menu } from "lucide-react";

interface AppHeaderProps {
  title: string;
  subtitle?: string;
  showActions?: boolean;
}

export function AppHeader({ title, subtitle, showActions = false }: AppHeaderProps) {
  return (
    <header className="h-16 bg-background border-b border-border flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="lg:hidden" />
        <div>
          <h1 className="text-xl font-bold text-text-heading">{title}</h1>
          {subtitle && (
            <p className="text-sm text-text-secondary">{subtitle}</p>
          )}
        </div>
      </div>

      {showActions && (
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-2">
            <Sparkles className="h-4 w-4" />
            <span className="hidden sm:inline">Build</span>
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Zap className="h-4 w-4" />
            <span className="hidden sm:inline">Train</span>
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <TrendingUp className="h-4 w-4" />
            <span className="hidden sm:inline">Improve</span>
          </Button>
          <div className="h-6 w-px bg-border mx-2" />
          <Button variant="ghost" size="sm" className="gap-2">
            <User className="h-4 w-4" />
            <span className="text-sm font-medium">Taylor Morgan</span>
          </Button>
        </div>
      )}
    </header>
  );
}