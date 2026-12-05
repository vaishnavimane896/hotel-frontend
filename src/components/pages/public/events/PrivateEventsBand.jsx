import { Plus } from "lucide-react";
import PageContainer from "@/components/common/PageContainer";
import { Button } from "@/components/ui/button";
import { useEventActions } from "./EventActionsContext";

export default function PrivateEventsBand() {
  const { openCustomEvent } = useEventActions();
  return (
    <section className="py-10 sm:py-14" aria-labelledby="private-title">
      <PageContainer>
        <div className="rounded-3xl border bg-card p-6 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Private events</p>
          <h2 id="private-title" className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">Host your own celebration</h2>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">Birthdays, anniversaries, corporate dinners. Tell us the date and guest count and we&apos;ll get back to you.</p>
          <div className="mt-6">
            <Button
              onClick={openCustomEvent}
              className="h-12 rounded-full px-8 text-sm font-bold shadow-lg shadow-primary/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/40 active:translate-y-0"
            >
              <Plus className="size-4" />
              Create your own event
            </Button>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}