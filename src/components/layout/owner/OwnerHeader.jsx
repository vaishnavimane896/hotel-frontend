import { Link } from "react-router-dom";
import { OWNER_PATHS } from "@/routes/paths";
import useAuthStore from "@/stores/authStore";
import { useLogout } from "@/api/authApi";
import { Bell, Search, ChevronDown } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Kbd } from "@/components/ui/kbd";

const initialsOf = (name = "") => name.split(" ").filter(Boolean).map((p) => p[0]).slice(0, 2).join("").toUpperCase() || "U";

/** Sticky top bar: sidebar trigger, quick search, notifications and account menu. */
export function OwnerHeader() {
  const user = useAuthStore((s) => s.user);
  const logout = useLogout();
  const displayName = user?.displayName || [user?.firstName, user?.lastName].filter(Boolean).join(" ") || "Account";
  const roleLabel = user?.role === "staff" ? user?.staffRole || "Staff" : "Restaurant Owner";
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-6 py-3.5 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg p-1.5" />

        {/* Quick Search */}
        <div className="relative hidden md:block w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            type="text"
            placeholder="Search orders, tables, dishes..."
            className="h-auto w-full pl-9 pr-16 py-2 text-xs md:text-xs rounded-xl bg-slate-100 border border-transparent focus:border-primary/40 focus:bg-card text-foreground focus:outline-none transition-all placeholder:text-slate-400"
          />
          <Kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md bg-slate-200/70 px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
            Ctrl + K
          </Kbd>
        </div>
      </div>

      {/* Header Right Actions */}
      <div className="flex items-center gap-3">
        {/* Notifications */}
        <Button variant="ghost" className="h-auto border-0 relative p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors">
          <Bell className="h-4 w-4" />
        </Button>

        <div className="h-4 w-px bg-slate-200" />

        {/* User Avatar Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger
  render={<Button variant="ghost" type="button" className="h-auto border-0 justify-start flex items-center gap-2.5 p-1 rounded-xl hover:bg-slate-100 transition-colors text-left" />}
>
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-amber-600 text-white font-bold text-xs flex items-center justify-center shadow-2xs">
                {initialsOf(displayName)}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-foreground leading-tight">
                  {displayName}
                </p>
                <p className="text-[10px] text-muted-foreground leading-tight">
                  {roleLabel}
                </p>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400 hidden sm:block" />
            </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-48 rounded-xl p-1 shadow-lg"
          >
            <DropdownMenuItem
              render={<Link to={OWNER_PATHS.profile} />}
              className="p-2 text-xs font-medium cursor-pointer rounded-lg"
            >
              Owner Profile
            </DropdownMenuItem>
            <DropdownMenuItem className="p-2 text-xs font-medium cursor-pointer rounded-lg">
              Billing & Plan
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => logout.mutate()} className="p-2 text-xs font-medium text-rose-600 cursor-pointer rounded-lg">
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
