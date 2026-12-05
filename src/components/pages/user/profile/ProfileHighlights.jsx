import { CalendarDays, Crown, MapPin, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { useAccountStore } from "@/context/user/userAccountStore";
import { formatDate } from "@/lib/userData";

/** Four at-a-glance cards above the tabs: account type, city, joined date and status. */
export default function ProfileHighlights() {
  const profile = useAccountStore((s) => s.profile);
  const items = [
    { icon: Crown, value: profile.accountType || "Customer", label: "Account Type", tone: "bg-primary-100 text-primary-500" },
    { icon: MapPin, value: (profile.location || "—").split(",")[0], label: "Delivery City", tone: "bg-emerald-100 text-emerald-500" },
    { icon: CalendarDays, value: formatDate(profile.memberSince), label: "Joined On", tone: "bg-violet-100 text-violet-500" },
    { icon: ShieldCheck, value: "Active", label: "Account Status", tone: "bg-sky-100 text-sky-500", live: true },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
      {items.map((it, i) => (
        <motion.div key={it.label} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -3 }} transition={{ duration: 0.35, delay: 0.05 + i * 0.07 }}
          className="relative flex items-center gap-3.5 rounded-3xl border border-slate-200/70 bg-card px-4 py-4 transition-shadow hover:shadow-[0_14px_30px_-20px_rgba(26,64,230,0.4)]">
          <span className={`grid size-12 shrink-0 place-items-center rounded-full ${it.tone}`}><it.icon className="size-6" aria-hidden="true" /></span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[16px] font-extrabold text-foreground">{it.value}</p>
            <p className="truncate text-[13px] text-muted-foreground">{it.label}</p>
          </div>
          {it.live ? (
            <span aria-hidden="true" className="absolute right-4 top-4 flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400/70" />
              <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
            </span>
          ) : null}
        </motion.div>
      ))}
    </div>
  );
}
