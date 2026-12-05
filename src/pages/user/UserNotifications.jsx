import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { BellOff, Check, MailOpen, Settings2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { MotionPage } from "@/components/common/motion";
import PageHeader from "@/components/pages/user/shared/PageHeader";
import NotificationTabs from "@/components/pages/user/notifications/NotificationTabs";
import NotificationRow from "@/components/pages/user/notifications/NotificationRow";
import NotificationDetail from "@/components/pages/user/notifications/NotificationDetail";
import { NOTIFICATION_CATEGORIES } from "@/data/user/userNotificationsData";
import useUserFeed from "@/hooks/user/useUserFeed";
import { useAccountStore } from "@/context/user/userAccountStore";
import { useUserStore } from "@/context/user/userDashboardStore";
import { USER_PATHS } from "@/routes/paths";
import { cn } from "@/lib/utils";

/** /dashboard/user/notifications — category tabs, an inbox list on the left and the opened message on the right. */
export default function UserNotifications() {
  const readIds = useAccountStore((s) => s.readIds);
  const dismissedIds = useAccountStore((s) => s.dismissedIds);
  const markRead = useAccountStore((s) => s.markRead);
  const markUnread = useAccountStore((s) => s.markUnread);
  const markAllRead = useAccountStore((s) => s.markAllRead);
  const dismiss = useAccountStore((s) => s.dismissNotification);
  const restore = useAccountStore((s) => s.restoreNotifications);
  const [tab, setTab] = useState("all");
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const detailRef = useRef(null);

  const { items: visible } = useUserFeed();
  const isUnread = (n) => !readIds.includes(n.id);
  const counts = useMemo(() => Object.fromEntries(NOTIFICATION_CATEGORIES.map((c) => [c.id, c.id === "all" ? visible.length : visible.filter((n) => n.category === c.id).length])), [visible]);
  const unreadTotal = visible.filter((n) => !readIds.includes(n.id)).length;

  const items = visible.filter((n) => (tab === "all" || n.category === tab) && (!unreadOnly || isUnread(n) || n.id === selectedId));
  const selected = items.find((n) => n.id === selectedId) ?? null;
  const label = NOTIFICATION_CATEGORIES.find((c) => c.id === tab)?.filterLabel.toLowerCase();

  const select = (id) => { setSelectedId(id); markRead(id); };
  // On narrow screens the detail sits under the list, so bring it into view after picking.
  useEffect(() => {
    if (selected && window.matchMedia("(max-width: 1023px)").matches) detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [selectedId]); // eslint-disable-line react-hooks/exhaustive-deps

  const remove = (n) => {
    dismiss(n.id);
    setSelectedId(null);
    useUserStore.getState().showToast("Notification deleted", {
      actionLabel: "Undo",
      onAction: () => useAccountStore.setState((s) => ({ dismissedIds: s.dismissedIds.filter((x) => x !== n.id) })),
    });
  };

  return (
    <MotionPage className="space-y-5">
      <PageHeader
        crumb="Notifications"
        title="Notifications"
        subtitle={unreadTotal ? `You have ${unreadTotal} unread update${unreadTotal === 1 ? "" : "s"} about your orders, offers and payments.` : "You’re all caught up. We’ll let you know when something new arrives."}
        actions={
          <>
            <Link to={`${USER_PATHS.settings}#settings-notifications`} className={cn(buttonVariants({ variant: "outline" }), "h-11 gap-2 rounded-xl border-border bg-card px-4 text-sm font-semibold text-slate-700 shadow-sm")}>
              <Settings2 className="size-4" />Preferences
            </Link>
            <Button
              variant="outline" disabled={!unreadTotal}
              onClick={() => { markAllRead(visible.map((n) => n.id)); useUserStore.getState().showToast("All notifications marked as read"); }}
              className="h-11 gap-2 rounded-xl border-border bg-card px-4 text-sm font-semibold text-foreground shadow-sm"
            >
              <Check className="size-4" />Mark All as Read
            </Button>
          </>
        }
      />

      <NotificationTabs value={tab} onChange={(t) => { setTab(t); setSelectedId(null); }} counts={counts} unreadOnly={unreadOnly} onUnreadOnly={setUnreadOnly} />

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <section role="tabpanel" aria-labelledby={`ntab-${tab}`} aria-live="polite" className="min-h-[420px] rounded-3xl border border-slate-200/70 bg-card p-2.5 lg:max-h-[640px] lg:overflow-y-auto">
          {items.length ? (
            <ul className="space-y-1">
              <AnimatePresence initial={false}>
                {items.map((n, i) => <NotificationRow key={n.id} n={n} unread={isUnread(n)} selected={n.id === selectedId} onSelect={select} index={i} />)}
              </AnimatePresence>
            </ul>
          ) : (
            <div className="grid h-full min-h-[380px] place-items-center px-6 text-center">
              <div>
                <span className="mx-auto grid size-14 place-items-center rounded-full bg-primary-100 text-primary">{unreadOnly ? <MailOpen className="size-7" /> : <BellOff className="size-7" />}</span>
                <p className="mt-3 text-sm font-bold text-foreground">{unreadOnly ? "No unread notifications" : tab === "all" ? "You’re all caught up" : `No ${label} yet`}</p>
                <p className="mt-1 text-xs text-muted-foreground">New updates about your orders and offers will show up here.</p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {unreadOnly ? <Button variant="outline" onClick={() => setUnreadOnly(false)} className="h-9 rounded-lg border-primary-300 text-[13px] font-bold text-primary">Show all</Button> : null}
                  {dismissedIds.length ? <Button variant="outline" onClick={restore} className="h-9 rounded-lg border-primary-300 text-[13px] font-bold text-primary">Restore deleted ({dismissedIds.length})</Button> : null}
                </div>
              </div>
            </div>
          )}
        </section>

        <aside ref={detailRef} aria-label="Notification details" className={cn("scroll-mt-24 rounded-3xl border border-slate-200/70 bg-card", selected ? "block" : "hidden lg:block")}>
          <NotificationDetail
            n={selected}
            unread={selected ? isUnread(selected) : false}
            onToggleRead={() => (selected && isUnread(selected) ? markRead(selected.id) : markUnread(selected.id))}
            onDelete={() => remove(selected)}
            onAction={(n) => markRead(n.id)}
          />
        </aside>
      </div>
    </MotionPage>
  );
}
