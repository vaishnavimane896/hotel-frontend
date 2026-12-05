import { ShoppingBag } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/button";
import SmartImage from "@/components/common/SmartImage";
import { usePublicCart } from "@/hooks/public/usePublicCart";
import { usePublicUi } from "@/context/public/publicUiStore";
import { inr } from "@/lib/orderUtils";

/** Sticky bar that slides up once something is in the cart. Hidden while any panel is open. */
export default function FloatingCartBar() {
  const { items, count, subtotal } = usePublicCart();
  const { panel, dish, openPanel } = usePublicUi();
  const show = count > 0 && !panel && !dish;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          className="fixed inset-x-3 bottom-3 z-30 mx-auto flex max-w-lg items-center gap-3 rounded-2xl border bg-card p-2.5 pl-3 shadow-2xl shadow-black/15"
        >
          <Button variant="unstyled" type="button" onClick={() => openPanel("cart")} aria-label="View cart" className="flex min-w-0 flex-1 items-center gap-3 rounded-lg text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
            <span className="flex -space-x-3">
              {items.slice(0, 3).map((l) => <SmartImage key={l.key} src={l.image} alt={l.name} className="size-9 rounded-full ring-2 ring-card" />)}
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block text-xs text-muted-foreground">{count} item{count > 1 ? "s" : ""} in cart</span>
              <span className="block text-base font-bold tabular-nums">{inr(subtotal)}</span>
            </span>
          </Button>
          <Button type="button" variant="outline" onClick={() => openPanel("cart")} className="hidden h-10 rounded-full px-4 text-sm font-semibold sm:inline-flex">View cart</Button>
          <Button type="button" onClick={() => openPanel("checkout")} className="h-10 gap-2 rounded-full px-5 text-sm font-semibold"><ShoppingBag className="size-4" />Checkout</Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
