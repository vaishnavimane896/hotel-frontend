import { Bell, Check, Clock, Mail, Trash2 } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { KIND_STYLE } from "./notifyUi";
import { NOTIFICATION_CATEGORIES } from "@/data/user/userNotificationsData";
import { USER_PATHS } from "@/routes/paths";
import { cn } from "@/lib/utils";

const CATEGORY_LABEL = Object.fromEntries(NOTIFICATION_CATEGORIES.map((c) => [c.id, c.label]));

/** Right-hand panel: "Select a notification" until one is picked, then its full details and actions. */
export default function NotificationDetail({ n, unread, onToggleRead, onDelete, onAction }) {
  const reduce = useReducedMotion();
  const navigate = useNavigate();
  return (
    <AnimatePresence mode="wait" initial={false}>
      {n ? (
        <motion.div key={n.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }} className="flex flex-col p-6 sm:p-8">
          {(() => {
            const { icon: Icon, cls } = KIND_STYLE[n.kind];
            return (
              <>
                <div className="flex items-start gap-4">
                  <span className={cn("grid size-14 shrink-0 place-items-center rounded-full", cls)}><Icon className="size-6" aria-hidden="true" /></span>
                  <div className="min-w-0">
                    <h2 className="text-xl font-extrabold leading-snug tracking-tight text-foreground">{n.title}</h2>
                    <p className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 font-medium text-slate-600"><Clock className="size-3" aria-hidden="true" />{n.time}</span>
                      <span className="rounded-full bg-primary-100 px-2.5 py-1 font-semibold text-primary-700">{CATEGORY_LABEL[n.category]}</span>
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-[15px] leading-relaxed text-slate-700">{n.body}</p>
                {n.points ? <span className="mt-4 w-fit rounded-xl bg-violet-100 px-3.5 py-2 text-sm font-extrabold text-violet-700">+{n.points} reward points</span> : null}
                {n.image ? <img src={n.image} alt={n.title} loading="lazy" className="mt-5 h-44 w-full max-w-sm rounded-2xl bg-slate-100 object-cover" /> : null}

                <div className="mt-7 flex flex-wrap items-center gap-2.5">
                  {n.action ? <Button onClick={() => { onAction(n); navigate(USER_PATHS[n.action.to]); }} className="h-10 rounded-xl px-5 text-sm font-bold shadow-md shadow-primary/25">{n.action.label}</Button> : null}
                  <Button variant="outline" onClick={onToggleRead} className="h-10 gap-2 rounded-xl border-border text-sm font-semibold text-slate-700">
                    {unread ? <><Check className="size-4" />Mark as read</> : <><Mail className="size-4" />Mark as unread</>}
                  </Button>
                  <Button variant="ghost" onClick={onDelete} aria-label="Delete notification" className="h-10 gap-2 rounded-xl text-sm font-semibold text-rose-600 hover:bg-rose-50 hover:text-rose-700"><Trash2 className="size-4" />Delete</Button>
                </div>
              </>
            );
          })()}
        </motion.div>
      ) : (
        <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid min-h-[420px] place-items-center p-8 text-center">
          <div>
            <div className="relative mx-auto grid size-44 place-items-center">
              <motion.span aria-hidden="true" className="absolute inset-0 rounded-[46%_54%_52%_48%/55%_45%_55%_45%] bg-gradient-to-br from-primary-100 to-primary-50" animate={reduce ? undefined : { rotate: [0, 6, -4, 0], scale: [1, 1.04, 1] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
              <motion.span className="relative text-primary" style={{ transformOrigin: "50% 15%" }} animate={reduce ? undefined : { rotate: [0, 14, -12, 8, -4, 0] }} transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1.6, ease: "easeInOut" }}>
                <Bell className="size-20 fill-primary-300" strokeWidth={1.4} aria-hidden="true" />
              </motion.span>
              <motion.svg aria-hidden="true" viewBox="0 0 40 40" className="absolute -right-1 top-2 size-10 text-primary" animate={reduce ? undefined : { opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity }}>
                <g stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M8 30 L16 22" /><path d="M20 34 L26 22" /><path d="M6 18 L16 16" /></g>
              </motion.svg>
            </div>
            <h2 className="mt-5 text-xl font-extrabold tracking-tight text-foreground">Select a notification</h2>
            <p className="mx-auto mt-1.5 max-w-[16rem] text-[15px] leading-snug text-muted-foreground">Choose a notification from the list to view its details here.</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
