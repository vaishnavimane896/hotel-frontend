import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, CalendarCheck, ClipboardList, Heart, LayoutDashboard, Menu, Phone, Search, ShoppingBag, UserRound } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import PublicBrand from "@/components/layout/public/PublicBrand";
import PageContainer from "@/components/common/PageContainer";
import { usePublicCart } from "@/hooks/public/usePublicCart";
import { usePublicWishlist } from "@/hooks/public/usePublicWishlist";
import { useBusiness } from "@/hooks/public/useBusiness";
import { useMyOrders } from "@/api/guestApi";
import { isActive as isOrderActive } from "@/lib/orderUtils";
import { useBookings } from "@/hooks/useBookings";
import { usePublicUi } from "@/context/public/publicUiStore";
import { PUBLIC_BASE, PUBLIC_NAV_LINKS } from "@/data/public/publicNav";
import { USER_PATHS } from "@/routes/paths";
import { cn } from "@/lib/utils";

/**
 * Count pill used inside the account menu / mobile list. The dropdown item turns every child's text
 * dark on hover/focus, so the colour is forced (!) to stay white on the orange pill.
 */
function MenuCount({ n }) {
  if (!n) return null;
  return <Badge className="ml-auto min-w-5 justify-center bg-primary px-1.5 font-bold tabular-nums text-white! group-focus/dropdown-menu-item:text-white!">{n}</Badge>;
}

/** Small count bubble for icon buttons. */
function Count({ n }) {
  if (!n) return null;
  return (
    <Badge className="pointer-events-none absolute -right-1 -top-1 h-4 min-w-4 justify-center px-1 text-[10px] font-bold text-white! ring-2 ring-background">
      {n > 99 ? "99+" : n}
    </Badge>
  );
}

function IconButton({ label, count, className, ...props }) {
  return (
    <Button variant="ghost" size="icon-lg" aria-label={label} title={label} className={cn("relative rounded-full text-foreground/70 hover:text-foreground", className)} {...props}>
      {props.children}
      <Count n={count} />
    </Button>
  );
}

/**
 * Customer header: one slim bar — logo, five links, and three actions (search, cart, account) plus "Book a table".
 * Orders, bookings and saved dishes live in the account menu so the bar stays uncluttered.
 */
export default function PublicNavbar() {
  const { pathname, hash } = useLocation();
  const { openPanel } = usePublicUi();
  const { count: cartCount } = usePublicCart();
  const { count: savedCount } = usePublicWishlist();
  const biz = useBusiness();
  const { data: myOrders } = useMyOrders();
  const activeOrders = (myOrders || []).filter(isOrderActive).length;
  const { openMineCount: activeBookings } = useBookings();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (link) => {
    if (link.end) return pathname === link.to && !hash;
    return pathname === link.to || pathname.startsWith(`${link.to}/`);
  };
  const accountCount = activeOrders + activeBookings;
  const status = biz.status;
  const go = (panel) => { setMobileOpen(false); openPanel(panel); };

  return (
    <header className={cn("sticky top-0 z-40 border-b bg-background/85 backdrop-blur-lg transition-shadow", scrolled ? "border-border shadow-sm" : "border-transparent")}>
      <PageContainer className="flex h-16 items-center gap-3">
        <Button variant="ghost" size="icon-lg" aria-label="Open menu" onClick={() => setMobileOpen(true)} className="-ml-2 rounded-full lg:hidden">
          <Menu className="size-5" />
        </Button>
        <PublicBrand to={PUBLIC_BASE} className="shrink-0" />

        <nav aria-label="Primary" className="ml-6 hidden items-center gap-1 lg:flex">
          {PUBLIC_NAV_LINKS.map((link) => {
            const active = isActive(link);
            return (
              <Link
                key={link.label}
                to={link.to}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-foreground",
                  active ? "text-foreground after:absolute after:inset-x-3 after:-bottom-[13px] after:h-0.5 after:rounded-full after:bg-primary" : "text-muted-foreground",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <IconButton label="Search dishes" onClick={() => openPanel("search")}><Search className="size-[18px]" /></IconButton>

          <DropdownMenu>
            <DropdownMenuTrigger render={<IconButton label="My account" count={accountCount} className="hidden sm:inline-flex" />}>
              <UserRound className="size-[18px]" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuGroup>
              <DropdownMenuLabel>My account</DropdownMenuLabel>
              <DropdownMenuItem render={<Link to={USER_PATHS.home} />} className="cursor-pointer gap-2 font-semibold text-primary focus:text-primary"><LayoutDashboard className="size-4" />My dashboard<ArrowUpRight className="ml-auto size-4 opacity-70" /></DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
              <DropdownMenuLabel>My activity</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => openPanel("orders")} className="cursor-pointer gap-2"><ClipboardList className="size-4" />My orders<MenuCount n={activeOrders} /></DropdownMenuItem>
              <DropdownMenuItem onClick={() => openPanel("bookings")} className="cursor-pointer gap-2"><CalendarCheck className="size-4" />My bookings<MenuCount n={activeBookings} /></DropdownMenuItem>
              <DropdownMenuItem onClick={() => openPanel("wishlist")} className="cursor-pointer gap-2"><Heart className="size-4" />Saved dishes<MenuCount n={savedCount} /></DropdownMenuItem>
              </DropdownMenuGroup>
              {biz.phone && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem render={<a href={biz.telHref} />} className="cursor-pointer gap-2"><Phone className="size-4" />{biz.phone}</DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          <IconButton label={`Cart${cartCount ? ` (${cartCount})` : ""}`} count={cartCount} onClick={() => openPanel("cart")}><ShoppingBag className="size-[18px]" /></IconButton>

          <Button onClick={() => openPanel("table-booking")} className="ml-2 hidden h-9 rounded-full px-4 text-sm font-semibold md:inline-flex">
            <CalendarCheck className="size-4" /> Book a table
          </Button>
        </div>
      </PageContainer>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-[min(86vw,340px)] gap-0 p-0">
          <SheetHeader className="p-5 pb-4">
            <SheetTitle><PublicBrand to={PUBLIC_BASE} /></SheetTitle>
            <SheetDescription className="flex items-center gap-2 text-xs">
              {status ? <><span className={cn("size-2 rounded-full", status.open ? "bg-emerald-500" : "bg-slate-400")} />{status.text}</> : "Menu"}
            </SheetDescription>
          </SheetHeader>
          <Separator />
          <nav aria-label="Mobile" className="flex flex-col gap-1 p-3">
            {PUBLIC_NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                aria-current={isActive(link) ? "page" : undefined}
                className={cn("rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors", isActive(link) ? "bg-secondary text-secondary-foreground" : "text-foreground/80 hover:bg-muted")}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Separator />
          <div className="grid gap-1 p-3">
            <Link to={USER_PATHS.home} onClick={() => setMobileOpen(false)} className={cn(buttonVariants({ variant: "ghost" }), "h-10 justify-start gap-3 px-3 text-sm font-semibold text-primary hover:text-primary")}><LayoutDashboard className="size-4" />My dashboard<ArrowUpRight className="ml-auto size-4 opacity-70" /></Link>
            <Button variant="ghost" onClick={() => go("orders")} className="h-10 justify-start gap-3 px-3 text-sm"><ClipboardList className="size-4" />My orders<MenuCount n={activeOrders} /></Button>
            <Button variant="ghost" onClick={() => go("bookings")} className="h-10 justify-start gap-3 px-3 text-sm"><CalendarCheck className="size-4" />My bookings<MenuCount n={activeBookings} /></Button>
            <Button variant="ghost" onClick={() => go("wishlist")} className="h-10 justify-start gap-3 px-3 text-sm"><Heart className="size-4" />Saved dishes<MenuCount n={savedCount} /></Button>
          </div>
          <div className="mt-auto p-4">
            <Button onClick={() => go("table-booking")} className="h-11 w-full rounded-xl text-sm font-semibold"><CalendarCheck className="size-4" /> Book a table</Button>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
