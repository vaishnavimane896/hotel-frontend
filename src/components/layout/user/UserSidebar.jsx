import { NavLink, useLocation } from "react-router-dom";
import { ChefHat, LogOut } from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar,
} from "@/components/ui/sidebar";
import { USER_NAV } from "@/data/user/userDashboardData";
import { USER_PATHS } from "@/routes/paths";
import { useLogout } from "@/api/authApi";
import { cn } from "@/lib/utils";
import { NAV_ICONS } from "./userNavIcons";
import useUnreadCount from "@/hooks/user/useUnreadCount";

/** Left navigation of the customer dashboard (collapses to icons on desktop, sheet on mobile). */
export default function UserSidebar() {
  const { pathname } = useLocation();
  const logout = useLogout();
  const { isMobile, setOpenMobile, state } = useSidebar();
  const collapsed = state === "collapsed" && !isMobile;
  const unread = useUnreadCount();

  const isActive = (item) => {
    const to = USER_PATHS[item.to];
    return item.end ? pathname === to : pathname === to || pathname.startsWith(`${to}/`);
  };
  const closeOnMobile = () => { if (isMobile) setOpenMobile(false); };

  return (
    <Sidebar collapsible="icon" className="border-r border-primary-100/80 bg-sidebar">
      <SidebarHeader className={cn("pb-2 pt-5", collapsed ? "px-0" : "px-4")}>
        <NavLink to={USER_PATHS.home} onClick={closeOnMobile} className={cn("flex items-center gap-2.5 overflow-hidden rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring", collapsed && "justify-center")}>
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-sm shadow-primary-500/30">
            <ChefHat className="size-5" />
          </span>
          <span className="leading-tight group-data-[collapsible=icon]:hidden">
            <span className="block text-[17px] font-extrabold tracking-tight text-foreground">DineFlow</span>
            <span className="block text-[11px] font-semibold text-muted-foreground">Bistro</span>
          </span>
        </NavLink>
      </SidebarHeader>

      <SidebarContent className={cn("pt-4", collapsed ? "px-0" : "px-3")}>
        <SidebarMenu className="gap-1">
          {USER_NAV.map((item) => {
            const Icon = NAV_ICONS[item.icon];
            const active = isActive(item);
            const badge = item.id === "notifications" ? unread : item.badge;
            return (
              <SidebarMenuItem key={item.id}>
                <SidebarMenuButton
                  render={<NavLink to={USER_PATHS[item.to]} end={item.end} onClick={closeOnMobile} />}
                  tooltip={item.label}
                  isActive={active}
                  className={cn(
                    "rounded-xl text-[13.5px] font-medium transition-colors",
                    collapsed ? "size-11 justify-center gap-0 px-0" : "h-11 gap-3 px-3.5",
                    active
                      ? "bg-primary-100/80 font-semibold text-primary hover:bg-primary-100 hover:text-primary"
                      : "text-slate-600 hover:bg-primary-50 hover:text-slate-900",
                  )}
                >
                  <Icon className={cn("size-[18px]", active ? "text-primary" : "text-muted-foreground")} />
                  {!collapsed && <span>{item.label}</span>}
                  {badge && !collapsed ? (
                    <span className="ml-auto grid size-5 place-items-center rounded-full bg-primary text-[11px] font-bold text-white group-data-[collapsible=icon]:hidden">
                      {badge}
                    </span>
                  ) : null}
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>

      </SidebarContent>

      <SidebarFooter className={cn("pb-5", collapsed ? "px-0" : "px-3")}>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Logout"
              onClick={() => logout.mutate()}
              className={cn("rounded-xl text-[13.5px] font-medium text-slate-600 hover:bg-rose-50 hover:text-rose-600", collapsed ? "size-11 justify-center gap-0 px-0" : "h-11 gap-3 px-3.5")}
            >
              <LogOut className="size-[18px]" />
              {!collapsed && <span>Logout</span>}
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}