import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Kbd } from "@/components/ui/kbd";
import { Badge } from "@/components/ui/badge";
import SmartImage from "@/components/common/SmartImage";
import VegMark from "@/components/common/VegMark";
import { useCustomerMenu } from "@/hooks/useCustomerMenu";
import { usePublicUi } from "@/context/public/publicUiStore";
import { PUBLIC_MENU } from "@/data/public/publicNav";
import { inr } from "@/lib/orderUtils";
import { Button } from "@/components/ui/button";
import useDebouncedValue from "@/hooks/useDebouncedValue";

/** Header search: live dish results (click opens the dish), Enter jumps to the filtered menu. */
function SearchBody() {
  const { closePanel, openDish } = usePublicUi();
  const { dishes, categories } = useCustomerMenu();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const debouncedQ = useDebouncedValue(q);

  const term = debouncedQ.trim().toLowerCase();
  const results = useMemo(
    () => (term ? dishes.filter((d) => `${d.name} ${d.description} ${d.categoryName} ${d.labels.join(" ")}`.toLowerCase().includes(term)).slice(0, 6) : []),
    [term, dishes],
  );
  const goMenu = (value) => { closePanel(); navigate(value ? `${PUBLIC_MENU}?q=${encodeURIComponent(value)}` : PUBLIC_MENU); };

  return (
    <>
      <form onSubmit={(e) => { e.preventDefault(); goMenu(q.trim()); }} className="relative border-b">
        <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search dishes or categories…" aria-label="Search the menu" className="h-14 rounded-none border-0 bg-transparent pl-11 pr-16 text-sm focus-visible:ring-0" />
        <Kbd className="absolute right-4 top-1/2 -translate-y-1/2">Esc</Kbd>
      </form>

      <div className="max-h-[55vh] overflow-y-auto p-2">
        {!term ? (
          <div className="p-3">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Browse categories</p>
            {categories.length === 0 ? (
              <p className="text-sm text-muted-foreground">The menu is being updated.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {categories.map((c) => (
                  <Button variant="unstyled" key={c.id} type="button" onClick={() => { closePanel(); navigate(`${PUBLIC_MENU}?category=${c.id}`); }} className="rounded-full border bg-card px-3.5 py-1.5 text-sm font-medium outline-none transition-colors hover:border-primary/50 hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/50">
                    {c.label} <span className="text-xs text-muted-foreground">{c.count}</span>
                  </Button>
                ))}
              </div>
            )}
          </div>
        ) : results.length === 0 ? (
          <p className="p-8 text-center text-sm text-muted-foreground">No dishes found for &ldquo;{q}&rdquo;.</p>
        ) : (
          <ul>
            {results.map((d) => (
              <li key={d.id}>
                <Button variant="unstyled" type="button" onClick={() => openDish(d)} className="flex w-full items-center gap-3 rounded-xl p-2 text-left outline-none transition-colors hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/50">
                  <SmartImage src={d.image} alt={d.name} className="size-11 shrink-0 rounded-lg" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5 truncate text-sm font-semibold">{d.veg === true && <VegMark veg className="shrink-0 scale-90" />}{d.name}</span>
                    <span className="block text-xs text-muted-foreground">{d.categoryName}</span>
                  </span>
                  {!d.available ? <Badge variant="outline">Sold out</Badge> : <span className="text-sm font-bold tabular-nums">{inr(d.price)}</span>}
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>
      {term && (
        <Button variant="unstyled" type="button" onClick={() => goMenu(q.trim())} className="flex w-full items-center justify-between border-t bg-muted/60 px-4 py-3 text-xs font-semibold text-foreground/80 outline-none hover:text-primary focus-visible:bg-muted">
          See all results for &ldquo;{q.trim()}&rdquo; in the menu <ArrowRight className="size-3.5" />
        </Button>
      )}
    </>
  );
}

export default function SearchCommandDialog() {
  const { panel, openPanel, closePanel } = usePublicUi();

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openPanel("search"); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openPanel]);

  return (
    <Dialog open={panel === "search"} onOpenChange={(o) => !o && closePanel()}>
      <DialogContent showCloseButton={false} className="top-[18%] w-[calc(100%-1.5rem)] max-w-xl -translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-xl">
        <DialogTitle className="sr-only">Search the menu</DialogTitle>
        <DialogDescription className="sr-only">Type to search dishes</DialogDescription>
        <SearchBody />
      </DialogContent>
    </Dialog>
  );
}
