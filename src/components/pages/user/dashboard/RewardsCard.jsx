import { Gift, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import UserModal, { ModalDescription, ModalTitle } from "@/components/pages/user/shared/UserModal";
import useOrderStats from "@/hooks/user/useOrderStats";
import { USER_PATHS } from "@/routes/paths";

/** Orange promo tile for the rewards programme. "Learn More" (or the points stat) opens the dialog below. */
export default function RewardsCard({ onLearnMore }) {
  return (
    <section className="relative h-full min-h-[15rem] overflow-hidden rounded-3xl border border-primary-200/70 bg-gradient-to-br from-primary-100 via-primary-50 to-[#fff3e4] p-5">
      <h2 className="max-w-[12rem] text-[15px] font-extrabold leading-snug tracking-tight text-foreground">Dine &amp; Earn Reward Points</h2>
      <p className="mt-2 max-w-[11.5rem] text-xs leading-relaxed text-slate-600">Get points on every order and unlock exciting rewards!</p>
      <Button onClick={onLearnMore} className="mt-5 h-9 rounded-lg px-4 text-xs font-bold shadow-md shadow-primary-500/25">Learn More</Button>

      <motion.div
        initial={{ scale: 0.7, opacity: 0, rotate: -8 }}
        animate={{ scale: 1, opacity: 1, rotate: 0, y: [0, -7, 0] }}
        transition={{ default: { type: "spring", stiffness: 160, damping: 14, delay: 0.5 }, y: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.2 } }}
        className="absolute bottom-4 right-4 grid size-24 place-items-center rounded-3xl bg-gradient-to-br from-primary-400 to-primary-600 text-white shadow-lg shadow-primary-600/25"
        aria-hidden
      >
        <Gift className="size-11" strokeWidth={1.6} />
        <motion.span className="absolute -left-2 -top-2" animate={{ opacity: [0.4, 1, 0.4], scale: [0.85, 1.2, 0.85] }} transition={{ duration: 2, repeat: Infinity }}><Sparkles className="size-5 text-amber-400" /></motion.span>
      </motion.div>
    </section>
  );
}

const WAYS = [
  { title: "Earn on every order", body: "1 point for every ₹10 you spend on completed dine-in, pickup and delivery orders." },
  { title: "Counted automatically", body: "Points are added once the restaurant marks your order as completed." },
  { title: "Redeeming points", body: "Rewards you can spend your points on are coming soon. Your balance keeps growing meanwhile." },
];

export function RewardsDialog({ open, onOpenChange }) {
  const navigate = useNavigate();
  const { points, nextRewardAt } = useOrderStats();
  const pct = Math.min(100, Math.round(((points % 500) / 500) * 100));

  return (
    <UserModal open={open} onOpenChange={onOpenChange} bare size="md">
        <div className="bg-gradient-to-br from-primary-500 to-primary-600 p-6 pr-14 text-white">
          <ModalTitle className="text-sm font-semibold text-primary-100">Your reward points</ModalTitle>
          <ModalDescription className="sr-only">Points balance and how the rewards programme works.</ModalDescription>
          <p className="mt-1 text-4xl font-extrabold tabular-nums">{points}</p>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/25" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Progress to next milestone">
            <motion.div className="h-full rounded-full bg-card" initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }} />
          </div>
          <p className="mt-2 text-xs text-primary-100">{nextRewardAt - points} more points to your next {nextRewardAt}-point milestone</p>
        </div>
        <ul className="space-y-3.5 overflow-y-auto p-6">
          {WAYS.map((w) => (
            <li key={w.title} className="flex gap-3">
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary-100 text-primary"><Sparkles className="size-3.5" /></span>
              <div>
                <p className="text-[13.5px] font-bold text-foreground">{w.title}</p>
                <p className="text-xs leading-relaxed text-muted-foreground">{w.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="border-t border-primary-100 p-5 pt-4">
          <Button onClick={() => { onOpenChange(false); navigate(USER_PATHS.menu); }} className="h-11 w-full rounded-xl font-bold">Order now &amp; earn</Button>
        </div>
    </UserModal>
  );
}
