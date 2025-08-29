import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { AppHeader } from "./AppHeader";

interface LayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  showActions?: boolean;
}

export function Layout({ children, title, subtitle, showActions }: LayoutProps) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <SidebarInset className="flex-1 flex flex-col">
          <AppHeader title={title} subtitle={subtitle} showActions={showActions} />
          <main className="flex-1 overflow-auto">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}