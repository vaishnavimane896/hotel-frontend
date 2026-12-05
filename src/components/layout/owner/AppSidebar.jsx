import { NavLink, useLocation } from "react-router-dom";
import useAuthStore from "@/stores/authStore";
import { useLogout } from "@/api/authApi";
import { ChevronsUpDown, Store, LogOut, Crown } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { navigationItems } from "./ownerNavigation";

export function AppSidebar() {
  const logout = useLogout();
  const restaurant = useAuthStore((s) => s.restaurant);
  const { pathname } = useLocation();
  const isRouteActive = (item) =>
    item.end ? pathname === item.url : pathname === item.url || pathname.startsWith(item.url + "/");

  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-primary-100 bg-gradient-to-b from-[#eef2ff] to-white shadow-xs"
    >
      {/* Header / Branch Switcher */}
      <SidebarHeader className="border-b border-slate-100 p-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger
  render={
    <Button variant="ghost"
      type="button"
      className="border-0 justify-start flex h-12 w-full items-center gap-2 overflow-hidden rounded-xl p-2 text-left text-sm outline-hidden transition-colors hover:bg-slate-100 data-popup-open:bg-slate-100 group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-0!"
    />
  }
>
                  <div className="flex aspect-square h-9 w-9 items-center justify-center rounded-xl bg-primary text-white shadow-xs">
                    <Store className="h-5 w-5" />
                  </div>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-bold text-foreground">
                      {restaurant?.name || "DineFlow"}
                    </span>
                    <span className="truncate text-xs text-muted-foreground font-medium">
                      {[restaurant?.city, "Active"].filter(Boolean).join(" · ")}
                    </span>
                  </div>
                  <ChevronsUpDown className="ml-auto h-4 w-4 text-slate-400" />
                </DropdownMenuTrigger>
              <DropdownMenuContent className="w-(--anchor-width) min-w-56 rounded-xl p-1 shadow-lg">
                <DropdownMenuItem className="gap-2.5 p-2 rounded-lg cursor-pointer">
                  <div className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-slate-50">
                    <Store className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-xs text-foreground">{restaurant?.name || "Restaurant"}</p>
                    <p className="text-[10px] text-muted-foreground">{restaurant?.city || ""}</p>
                  </div>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Main Navigation Items */}
      <SidebarContent className="py-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 px-3 py-1">
            Management
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-0.5 px-2">
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    render={<NavLink to={item.url} end={item.end} />}
                    tooltip={item.title}
                    className={`gap-3 px-3 py-2.5 h-auto rounded-xl text-xs font-semibold transition-all ${
                      isRouteActive(item)
                        ? "bg-primary/10 text-primary shadow-2xs font-bold"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    <item.icon
                      className={`h-4 w-4 shrink-0 transition-colors ${
                        isRouteActive(item) ? "text-primary" : "text-muted-foreground"
                      }`}
                    />
                    <span>{item.title}</span>
                    {item.badge ? <item.badge /> : null}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer / Account Section */}
      <SidebarFooter className="border-t border-primary-100 p-3">
        {/* Upgrade card */}
        <div className="mb-2 rounded-2xl border border-primary-100 bg-white/80 p-3 shadow-xs group-data-[collapsible=icon]:hidden">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-100 text-primary">
              <Crown className="h-4 w-4" />
            </div>
            <p className="text-xs font-bold leading-tight text-foreground">
              Upgrade to
              <span className="block">Pro Plan</span>
            </p>
          </div>
          <p className="mt-2 text-[11px] leading-snug text-muted-foreground">
            Unlock advanced features and analytics.
          </p>
          <Button variant="ghost"
            type="button"
            className="border-0 mt-2.5 h-9 w-full rounded-xl bg-gradient-to-b from-[#6090ff] to-primary text-xs font-bold text-white shadow-md shadow-primary-500/30 transition hover:brightness-105"
          >
            Upgrade Now
          </Button>
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={() => logout.mutate()}
              className="hover:bg-rose-50 hover:text-rose-600 text-slate-600 transition-colors rounded-xl p-2.5"
            >
              <LogOut className="h-4 w-4" />
              <span className="font-semibold text-xs">Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
