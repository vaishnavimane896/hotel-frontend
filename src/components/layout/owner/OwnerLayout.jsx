import { Outlet } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { OwnerHeader } from "./OwnerHeader";

export { AppSidebar };

export default function OwnerLayout({ children }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-gradient-to-br from-[#f8fafc] via-[#f8fafc] to-[#eef2ff] text-foreground antialiased font-sans">
        <AppSidebar />

        <div className="flex-1 flex flex-col min-w-0">
          <OwnerHeader />

          {/* Main Workspace Area */}
          <main className="flex-1 min-w-0 overflow-x-clip p-3 md:p-3 max-w-7xl w-full mx-auto">
            {children || <Outlet />}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
