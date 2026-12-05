import { useNavigate } from "react-router-dom";
import { Heart, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import SmartImage from "@/components/common/SmartImage";
import VegMark from "@/components/common/VegMark";
import { AddControl, Price } from "@/components/common/DishCard";
import { useCustomerMenu } from "@/hooks/useCustomerMenu";
import { usePublicWishlist } from "@/hooks/public/usePublicWishlist";
import { usePublicUi } from "@/context/public/publicUiStore";
import { PUBLIC_MENU } from "@/data/public/publicNav";
import { PanelDialog, PanelEmpty, PanelHeader } from "./panelUi";

/** Saved dishes. Dishes the owner removed from the menu quietly drop out of the list. */
export default function WishlistSheet({ open, onOpenChange }) {
  const navigate = useNavigate();
  const { ids, toggle } = usePublicWishlist();
  const { byId } = useCustomerMenu();
  const { openDish } = usePublicUi();
  const dishes = ids.map((id) => byId.get(id)).filter(Boolean);

  return (
    <PanelDialog open={open} onOpenChange={onOpenChange}>
        <PanelHeader icon={Heart} title="Saved dishes" description={dishes.length ? `${dishes.length} saved` : "Tap the heart on a dish to save it."} />
        <div className="flex-1 overflow-y-auto">
          {dishes.length === 0 ? (
            <PanelEmpty icon={Heart} title="No saved dishes yet" description="Tap the heart on any dish to keep it here for later.">
              <Button onClick={() => { onOpenChange(false); navigate(PUBLIC_MENU); }} className="rounded-full px-5">Browse menu</Button>
            </PanelEmpty>
          ) : (
            <ul className="divide-y px-5">
              {dishes.map((dish) => (
                <li key={dish.id} className="flex items-center gap-3 py-3.5">
                  <Button variant="unstyled" type="button" onClick={() => openDish(dish)} aria-label={`View ${dish.name}`} className="flex min-w-0 flex-1 items-center gap-3 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                    <SmartImage src={dish.image} alt={dish.name} className="size-14 shrink-0 rounded-xl" />
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 text-sm font-semibold">{dish.veg === true && <VegMark veg className="shrink-0" />}<span className="truncate">{dish.name}</span></span>
                      <span className="block truncate text-xs text-muted-foreground">{dish.categoryName}</span>
                      <Price dish={dish} />
                    </span>
                  </Button>
                  <AddControl dish={dish} />
                  <Button type="button" variant="ghost" size="icon-xs" aria-label={`Remove ${dish.name} from saved`} onClick={() => toggle(dish.id)} className="text-muted-foreground hover:text-destructive"><X className="size-3.5" /></Button>
                </li>
              ))}
            </ul>
          )}
        </div>
    </PanelDialog>
  );
}
