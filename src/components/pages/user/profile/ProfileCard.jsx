import { ArrowRight, CalendarDays, Crown, Gift, Heart, Mail, MapPin, Phone, Star, UtensilsCrossed } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import AnimatedNumber from "@/components/common/AnimatedNumber";
import { AvatarMenu, useAvatarEditor } from "@/components/pages/user/shared/avatarEditor";
import { useAccountStore } from "@/context/user/userAccountStore";
import { useUserStore } from "@/context/user/userDashboardStore";
import { useMyOrders } from "@/api/guestApi";
import { formatDate } from "@/lib/userData";
import { USER_PATHS } from "@/routes/paths";

const initials = (n) => n.split(" ").filter(Boolean).map((p) => p[0]).slice(0, 2).join("").toUpperCase();

/** Left identity card: peach wave, avatar (tap the camera to change it), name, contact lines, quick numbers and a rewards nudge. */
export default function ProfileCard() {
  const profile = useAccountStore((s) => s.profile);
  const favs = useUserStore((s) => s.favs.length);
  const editor = useAvatarEditor();
  const orders = useMyOrders().data || [];

  const contact = [
    [Mail, profile.email || "—"],
    [Phone, profile.phone || "—"],
    [MapPin, profile.location || "—"],
    [CalendarDays, `Joined ${formatDate(profile.memberSince)}`],
  ];
  const stats = [
    { icon: UtensilsCrossed, value: orders.length, label: "Orders", tone: "text-primary-500" },
    { icon: Heart, value: favs, label: "Favourites", tone: "text-rose-500" },
    { icon: Star, value: 0, label: "Points", tone: "text-amber-500" },
  ];

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200/70 bg-card">
      {/* wave header */}
      <div className="relative h-36 bg-gradient-to-br from-primary-400 via-primary-300 to-amber-200">
        <motion.svg aria-hidden="true" viewBox="0 0 400 140" preserveAspectRatio="none" className="absolute inset-0 size-full"
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <path d="M0 90 C80 40 140 120 230 70 C300 30 350 40 400 10 L400 140 L0 140 Z" fill="#fff" fillOpacity="0.22" />
          <path d="M120 140 C190 90 260 130 330 80 C360 60 385 70 400 50 L400 140 Z" fill="#fff" fillOpacity="0.18" />
        </motion.svg>
      </div>

      <div className="-mt-[72px] flex flex-col items-center px-5 pb-5 text-center">
        <div className="relative">
          <motion.div key={profile.avatar} initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 20 }}>
            <Avatar className="size-36 ring-[6px] ring-white shadow-xl">
              {profile.avatar ? <AvatarImage src={profile.avatar} alt={profile.fullName} /> : null}
              <AvatarFallback className="bg-primary-100 text-5xl font-extrabold text-primary">{initials(profile.fullName)}</AvatarFallback>
            </Avatar>
          </motion.div>
          <AvatarMenu editor={editor} className="absolute bottom-1 right-1 grid size-10 place-items-center rounded-full border-2 border-white bg-card text-foreground shadow-md hover:bg-primary-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        </div>

        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-foreground">{profile.fullName}</h2>
        <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-primary-100 px-4 py-1.5 text-sm font-semibold text-primary"><Crown className="size-4" aria-hidden="true" />{profile.accountType || "Customer"}</span>
        {editor.error ? <p role="alert" className="mt-2 text-xs font-medium text-rose-600">{editor.error}</p> : null}
        {editor.elements}

        <ul className="mt-5 w-full space-y-3.5 border-t border-slate-100 pt-5 text-left">
          {contact.map(([Icon, text], i) => (
            <motion.li key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.07 }} className="flex items-center gap-3.5 px-2 text-[14.5px] text-foreground">
              <Icon className="size-5 shrink-0 text-slate-600" aria-hidden="true" /><span className="min-w-0 break-words">{text}</span>
            </motion.li>
          ))}
        </ul>

        <dl className="mt-5 grid w-full grid-cols-3 divide-x divide-slate-100 rounded-2xl bg-slate-50 py-3">
          {stats.map(({ icon: Icon, value, label, tone }) => (
            <div key={label} className="flex flex-col items-center gap-0.5">
              <Icon className={`size-4 ${tone}`} aria-hidden="true" />
              <dd className="text-lg font-extrabold leading-none text-foreground tabular-nums"><AnimatedNumber value={value} /></dd>
              <dt className="text-[11px] text-muted-foreground">{label}</dt>
            </div>
          ))}
        </dl>

        <Link to={USER_PATHS.menu} className="group mt-4 flex w-full items-center gap-3 rounded-2xl bg-gradient-to-r from-primary-50 to-primary-100/60 p-3.5 text-left transition-shadow hover:shadow-[0_10px_24px_-16px_rgba(26,64,230,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <motion.span animate={{ rotate: [0, -8, 8, 0] }} transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 2 }} className="grid size-11 shrink-0 place-items-center rounded-xl bg-card text-primary shadow-sm"><Gift className="size-5" /></motion.span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block text-[15px] font-extrabold text-foreground">Dine &amp; <span className="text-primary">Earn</span></span>
            <span className="text-xs text-slate-600">Order now and earn points on every meal.</span>
          </span>
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-white transition-transform group-hover:translate-x-0.5"><ArrowRight className="size-4" /></span>
        </Link>
      </div>
    </section>
  );
}
