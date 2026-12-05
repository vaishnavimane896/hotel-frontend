import { createElement, useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import {
  MoreVertical, Eye, Pencil, Trash2, Sliders, Package,
  Milk, Drumstick, CupSoda, Carrot, Wheat, Droplets, Egg, Sandwich, Fish, Beef, Soup, Leaf } from "lucide-react";
import EmptyState from "@/components/common/EmptyState";

/* Visual tokens per stock status (item.status is "In Stock" | "Low Stock" | "Out of Stock") */
export const STATUS_STYLES = {
  "In Stock": {
    bar: "from-primary-500 to-primary-400",
    badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
    dot: "bg-emerald-600",
    panel: "bg-primary-50/70 dark:bg-primary-500/5",
    iconWrap: "bg-primary-100 text-primary-500 dark:bg-primary-500/15",
    value: "text-primary-500",
    adjust: "bg-primary-100 hover:bg-primary-200/80 dark:bg-primary-500/15 dark:hover:bg-primary-500/25",
    adjustIcon: "text-primary-500",
    blob: "bg-primary-100/70 dark:bg-primary-500/10" },
  "Low Stock": {
    bar: "from-amber-400 to-amber-500",
    badge: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-400",
    dot: "bg-amber-500",
    panel: "bg-primary-50/70 dark:bg-primary-500/5",
    iconWrap: "bg-primary-100 text-primary-500 dark:bg-primary-500/15",
    value: "text-primary-500",
    adjust: "bg-primary-100 hover:bg-primary-200/80 dark:bg-primary-500/15 dark:hover:bg-primary-500/25",
    adjustIcon: "text-primary-500",
    blob: "bg-amber-100/70 dark:bg-amber-500/10" },
  "Out of Stock": {
    bar: "from-rose-500 to-red-500",
    badge: "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400",
    dot: "bg-rose-600",
    panel: "bg-rose-50/80 dark:bg-rose-500/5",
    iconWrap: "bg-rose-100 text-rose-500 dark:bg-rose-500/15",
    value: "text-rose-600",
    adjust: "bg-rose-100 hover:bg-rose-200/80 dark:bg-rose-500/15 dark:hover:bg-rose-500/25",
    adjustIcon: "text-rose-500",
    blob: "bg-rose-100/70 dark:bg-rose-500/10" } };


/* Icon shown when an item has no photo (or the photo fails to load) */
const NAME_ICON = [
  [/cheese|milk/i, Milk], [/chicken/i, Drumstick], [/cola|soda|drink|juice|water/i, CupSoda],
  [/tomato|onion|potato/i, Carrot], [/box|pack|bag|container/i, Package],
  [/rice/i, Wheat], [/oil/i, Droplets], [/egg/i, Egg], [/bread|bun/i, Sandwich],
  [/fish/i, Fish], [/beef|meat/i, Beef], [/salt|sauce|spice|pepper/i, Soup],
];
const CATEGORY_ICON = {
  ingredients: Leaf, beverages: CupSoda, packaging: Package, condiments: Soup, other: Package };

function getItemIcon(item) {
  const hit = NAME_ICON.find(([re]) => re.test(item.name || ""));
  return hit ? hit[1] : CATEGORY_ICON[(item.category || "").toLowerCase()] || Package;
}

export function ItemImage({ item }) {
  const [failed, setFailed] = useState(false);

  if (item.image && !failed) {
    return (
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        onError={() => setFailed(true)}
        className="relative h-full w-full object-contain drop-shadow-md"
      />
    );
  }
  return createElement(getItemIcon(item), {
    className: "relative h-12 w-12 text-primary-500 drop-shadow-sm",
    strokeWidth: 1.6,
    role: "img",
    "aria-label": item.name,
  });
}

const ghostIconBtn =
  "h-9 w-9 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:text-slate-200 dark:hover:bg-slate-800";

export function InventoryTable({
  filteredItems,
  setSelectedItem,
  setItemToEdit,
  setIsAddEditOpen,
  setAdjTargetItem,
  setIsAdjModalOpen,
  handleDeleteItem }) {
  if (filteredItems.length === 0) {
    return (
      <EmptyState
        title="No inventory items found"
        description="Try clearing your search or adjusting status and category filters."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {filteredItems.map((item, index) => {
        const s = STATUS_STYLES[item.status] || STATUS_STYLES["In Stock"];

        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04, duration: 0.3 }}
            className="relative overflow-hidden rounded-3xl bg-card dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-[0_10px_30px_-12px_rgba(120,53,15,0.18)]"
          >
            {/* status accent bar */}
            <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${s.bar}`} />

            <div className="p-5 pt-6 space-y-4">
              {/* SKU + status */}
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold tracking-wide text-muted-foreground dark:text-slate-400">
                  {item.sku || "NO-SKU"}
                </span>
                <span
                  className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold ${s.badge}`}
                >
                  <span className={`h-2.5 w-2.5 rounded-full ${s.dot}`} />
                  {item.status}
                </span>
              </div>

              {/* name + image */}
              <div className="flex items-center justify-between gap-3 min-h-[96px]">
                <div className="min-w-0">
                  <Button variant="ghost"
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="h-auto border-0 block max-w-full truncate text-left text-xl font-extrabold text-foreground dark:text-slate-50 hover:text-primary transition-colors"
                  >
                    {item.name}
                  </Button>
                  <p className="mt-1 truncate text-sm text-muted-foreground dark:text-slate-400">
                    {item.category}
                    {item.supplier ? ` • ${item.supplier}` : ""}
                  </p>
                </div>

                <div className="relative h-24 w-24 shrink-0 flex items-center justify-center">
                  <div className={`absolute inset-0 rounded-full ${s.blob}`} />
                  <ItemImage item={item} />
                </div>
              </div>

              {/* stock panel */}
              <div className={`flex items-center gap-4 rounded-2xl px-4 py-4 ${s.panel}`}>
                <div className={`h-14 w-14 rounded-full flex items-center justify-center shrink-0 ${s.iconWrap}`}>
                  <Package className="h-6 w-6" />
                </div>
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground dark:text-slate-400">
                    Available stock
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className={`text-3xl font-extrabold leading-tight ${s.value}`}>{item.stock}</span>
                    <span className="text-sm text-muted-foreground dark:text-slate-400">{item.unit}</span>
                  </div>
                </div>
              </div>

              {/* actions */}
              <div className="flex items-center">
                <Button
                  variant="ghost"
                  size="sm"
                  className={`h-10 rounded-xl px-4 gap-2 text-sm font-semibold text-foreground dark:text-slate-100 ${s.adjust}`}
                  onClick={() => {
                    setAdjTargetItem(item);
                    setIsAdjModalOpen(true);
                  }}
                >
                  <Sliders className={`h-4 w-4 ${s.adjustIcon}`} />
                  Adjust
                </Button>

                <span className="mx-3 h-6 w-px bg-slate-200 dark:bg-slate-700" />

                <div className="ml-auto flex items-center gap-1">
                  <DropdownMenu>
                    <DropdownMenuTrigger
  render={<Button variant="ghost" size="icon" aria-label="More actions" className={ghostIconBtn} />}
>
                        <MoreVertical className="h-[18px] w-[18px]" />
                      </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="end"
                      className="rounded-2xl p-1 shadow-xl border-border dark:border-slate-800 bg-card dark:bg-slate-900"
                    >
                      <DropdownMenuItem
                        className="text-xs gap-2 cursor-pointer rounded-xl py-2 px-3 font-semibold"
                        onClick={() => setSelectedItem(item)}
                      >
                        <Eye className="h-4 w-4" /> View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-xs gap-2 cursor-pointer rounded-xl py-2 px-3 font-semibold"
                        onClick={() => {
                          setItemToEdit(item);
                          setIsAddEditOpen(true);
                        }}
                      >
                        <Pencil className="h-4 w-4" /> Edit Item
                      </DropdownMenuItem>
                      <DropdownMenuSeparator className="my-1" />
                      <DropdownMenuItem
                        className="text-xs gap-2 text-rose-600 dark:text-rose-400 cursor-pointer rounded-xl py-2 px-3 font-semibold focus:bg-rose-500/10"
                        onClick={() => handleDeleteItem(item.id)}
                      >
                        <Trash2 className="h-4 w-4" /> Delete Item
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export default InventoryTable;
