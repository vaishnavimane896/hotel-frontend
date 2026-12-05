import { Bell, CalendarCheck, CircleCheck, Gift, LayoutGrid, Package, Receipt, ShoppingBag, Settings, ShieldAlert, Star, Tag, Truck, Undo2, CreditCard } from "lucide-react";

/** Icon + colour per notification `kind` (see userNotificationsData). */
export const KIND_STYLE = {
  order: { icon: Package, cls: "bg-primary-100 text-primary-500" },
  delivery: { icon: Truck, cls: "bg-primary-100 text-primary-500" },
  paid: { icon: CircleCheck, cls: "bg-emerald-100 text-emerald-500" },
  delivered: { icon: Package, cls: "bg-primary-100 text-primary-500" },
  offer: { icon: Tag, cls: "bg-rose-100 text-rose-500" },
  newdish: { icon: Star, cls: "bg-sky-100 text-sky-500" },
  gift: { icon: Gift, cls: "bg-violet-100 text-violet-500" },
  booking: { icon: CalendarCheck, cls: "bg-amber-100 text-amber-500" },
  welcome: { icon: Settings, cls: "bg-slate-200 text-slate-600" },
  refund: { icon: Undo2, cls: "bg-sky-100 text-sky-500" },
  security: { icon: ShieldAlert, cls: "bg-slate-200 text-slate-600" },
};

export const CATEGORY_ICONS = { grid: LayoutGrid, orders: ShoppingBag, payments: CreditCard, offers: Tag, system: Settings, bell: Bell, receipt: Receipt };
