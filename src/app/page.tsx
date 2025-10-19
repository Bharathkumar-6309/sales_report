import { SidebarProvider, Sidebar } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { Main } from '@/components/layout/main';

export default function Home() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <Sidebar className="border-r">
          <SidebarNav />
        </Sidebar>
        <Main />
      </div>
    </SidebarProvider>
  );
}
