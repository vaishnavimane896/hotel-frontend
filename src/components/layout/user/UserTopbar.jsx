import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bell, ChevronDown, CreditCard, Globe, LogOut, Search, Settings, User } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import useCurrentUser from "@/hooks/user/useCurrentUser";
import useUserFeed from "@/hooks/user/useUserFeed";
import { PUBLIC_PATHS, USER_PATHS } from "@/routes/paths";
import { cn } from "@/lib/utils";
import { useLogout } from "@/api/authApi";


/** Sticky top bar: sidebar toggle, global dish search, notifications and the account menu. */
export default function UserTopbar() {
  const me = useCurrentUser();
  const { items: feed, unread } = useUserFeed();
  const logout = useLogout();
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const term = q.trim();
    navigate(term ? `${USER_PATHS.menu}?q=${encodeURIComponent(term)}` : USER_PATHS.menu);
    setQ("");
  };

  return (
    <header className="sticky top-0 z-30 flex h-[68px] items-center gap-3 border-b border-primary-100/70 bg-background/85 px-4 backdrop-blur-md sm:px-6">
      <SidebarTrigger className="text-slate-600 hover:bg-primary-50" />

      <form onSubmit={submit} role="search" className="relative hidden max-w-md flex-1 sm:block">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search dishes, restaurants…"
          aria-label="Search dishes"
          className="h-10 rounded-xl border-primary-100 bg-card pl-10 text-[13px] shadow-xs placeholder:text-slate-400 focus-visible:border-primary-300"
        />
      </form>

      <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
        {/* Back to the public website */}
        <Link
          to={PUBLIC_PATHS.home}
          aria-label="Visit website"
          title="Visit website"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-10 gap-2 rounded-full border-primary-100 px-3 text-[13px] font-semibold text-primary-700 hover:bg-primary-50 sm:px-4")}
        >
          <Globe className="size-4" />
          <span className="hidden sm:inline">Visit website</span>
        </Link>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="ghost" size="icon-lg" aria-label={unread ? `Notifications, ${unread} unread` : "Notifications"} className="relative rounded-full text-slate-600 hover:bg-primary-50" />}
          >
            <Bell className="size-[18px]" />
            {unread > 0 ? <span className="absolute right-2 top-2 size-2 rounded-full bg-primary ring-2 ring-background" aria-hidden="true" /> : null}
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 rounded-2xl p-1.5 shadow-xl">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="px-2.5 py-2 text-sm font-bold text-foreground">Notifications</DropdownMenuLabel>
            </DropdownMenuGroup>
            {feed.length === 0 ? <p className="px-2.5 py-6 text-center text-xs text-muted-foreground">No notifications yet</p> : null}
            {feed.slice(0, 3).map((n) => (
              <DropdownMenuItem key={n.id} render={<Link to={USER_PATHS.notifications} />} className="flex-col items-start gap-0.5 rounded-xl p-2.5">
                <span className="flex w-full items-center justify-between gap-2">
                  <span className="text-[13px] font-semibold text-foreground">{n.title}</span>
                  <span className="shrink-0 text-[11px] text-slate-400">{n.time}</span>
                </span>
                <span className="text-xs text-muted-foreground">{n.preview}</span>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem render={<Link to={USER_PATHS.notifications} />} className="justify-center rounded-xl p-2 text-xs font-semibold text-primary">
              View all notifications
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Account */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="ghost" className="h-11 gap-2.5 rounded-full py-1 pl-1 pr-2.5 text-left hover:bg-primary-50" />}
          >
            <Avatar className="size-9">
              <AvatarImage src={me.avatar || undefined} alt={me.name ? `${me.name} profile photo` : "Your profile photo"} />
              <AvatarFallback className="bg-gradient-to-br from-primary-400 to-primary-600 text-xs font-bold text-white">
                {me.initials}
              </AvatarFallback>
            </Avatar>
            <span className="hidden text-[13px] font-semibold text-foreground sm:block">{me.name}</span>
            <ChevronDown className="hidden size-4 text-slate-400 sm:block" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 rounded-2xl p-1.5 shadow-xl">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="px-2.5 py-2">
                <span className="block text-sm font-bold text-foreground">{me.name}</span>
                <span className="block text-xs font-normal text-muted-foreground">{me.email}</span>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem render={<Link to={PUBLIC_PATHS.home} />} className="gap-2.5 rounded-xl p-2.5 text-[13px] font-medium"><Globe className="size-4" />Back to website</DropdownMenuItem>
            <DropdownMenuItem render={<Link to={USER_PATHS.profile} />} className="gap-2.5 rounded-xl p-2.5 text-[13px] font-medium"><User className="size-4" />Profile</DropdownMenuItem>
            <DropdownMenuItem render={<Link to={USER_PATHS.payments} />} className="gap-2.5 rounded-xl p-2.5 text-[13px] font-medium"><CreditCard className="size-4" />Payments</DropdownMenuItem>
            <DropdownMenuItem render={<Link to={USER_PATHS.settings} />} className="gap-2.5 rounded-xl p-2.5 text-[13px] font-medium"><Settings className="size-4" />Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => logout.mutate()} className="gap-2.5 rounded-xl p-2.5 text-[13px] font-medium text-rose-600"><LogOut className="size-4" />Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
