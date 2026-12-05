import {
  AVATAR_TONES,
  LOYALTY_ICONS,
  initialsOf,
  loyaltyBadge,
} from "@/components/pages/owner/customers/customersUi";
import { AnimatePresence, motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Eye,
  Mail,
  MoreVertical,
  Pencil,
  Phone,
} from "lucide-react";

export default function CustomerRows({
  filteredCustomers,
  handleDeleteCustomer,
  setCustomerToEdit,
  setIsFormOpen,
  setSelectedCustomer,
}) {
  return (
    <>
      <AnimatePresence>
        {filteredCustomers.map((customer, idx) => {
          const tone = AVATAR_TONES[idx % AVATAR_TONES.length];
          const loyalty = loyaltyBadge(customer);
          const LoyaltyIcon = LOYALTY_ICONS[loyalty.label];
          return (
            <motion.div
              key={customer.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ delay: idx * 0.04 }}
              className="grid grid-cols-[auto_2fr_1.5fr_0.8fr_0.8fr_1fr_0.8fr_auto] gap-4 items-center px-5 py-4 hover:bg-slate-50/50 transition-colors"
            >
              {/* Checkbox */}
              <Checkbox aria-label="Select customer" />

              {/* Customer */}
              <div className="flex items-center gap-3 min-w-0">
                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-bold text-xs ${tone}`}>
                  {initialsOf(customer)}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-foreground truncate">
                    {customer.firstName} {customer.lastName}
                  </p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-1">
                    <Badge className={`text-[9px] font-bold px-1.5 py-0 rounded-full border ${loyalty.class}`}>
                      <LoyaltyIcon className="h-2.5 w-2.5 mr-0.5" /> {loyalty.label}
                    </Badge>
                    {customer.hasAccount && (
                      <Badge className="text-[9px] font-bold px-1.5 py-0 rounded-full border bg-sky-50 text-sky-700 border-sky-200">Website account</Badge>
                    )}
                    {customer.status === "Blocked" && (
                      <Badge className="text-[9px] font-bold px-1.5 py-0 rounded-full border bg-rose-50 text-rose-700 border-rose-200">Blocked</Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Contact */}
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-1.5 text-xs text-slate-600">
                  <Phone className="h-3 w-3 text-slate-400 shrink-0" />
                  <span className="truncate font-medium">{customer.phone}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Mail className="h-3 w-3 text-slate-300 shrink-0" />
                  <span className="truncate">{customer.email}</span>
                </div>
              </div>

              {/* Visits */}
              <span className="text-sm font-bold text-foreground">{customer.visits}</span>

              {/* Total Spent */}
              <span className="text-sm font-black text-primary font-mono">
                ₹{Number(customer.totalSpent).toLocaleString("en-IN")}
              </span>

              {/* Last Visit */}
              <div>
                <p className="text-xs font-semibold text-slate-700">
                  {customer.lastVisit?.split(" ").slice(0, 3).join(" ") || "N/A"}
                </p>
                <p className="text-[10px] text-slate-400">
                  {customer.lastVisit?.includes("days") ? customer.lastVisit.split("days")[1] + " days ago" : ""}
                </p>
              </div>

              {/* Loyalty */}
              <Badge className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border w-fit gap-1 ${loyalty.class}`}>
                <LoyaltyIcon className="h-3 w-3" /> {loyalty.label}
              </Badge>

              {/* Actions */}
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => setSelectedCustomer(customer)}
                  className="rounded-lg text-muted-foreground hover:text-slate-800"
                  title="View"
                  aria-label="View customer"
                >
                  <Eye className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => { setCustomerToEdit(customer); setIsFormOpen(true); }}
                  className="rounded-lg text-muted-foreground hover:text-slate-800"
                  title="Edit"
                  aria-label="Edit customer"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label="More actions"
                        className="rounded-lg text-muted-foreground hover:text-slate-800"
                      />
                    }
                  >
                    <MoreVertical className="h-3.5 w-3.5" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="rounded-xl">
                    <DropdownMenuItem className="text-xs gap-2 cursor-pointer" onClick={() => handleDeleteCustomer(customer.id)}>
                      Delete Customer
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </>
  );
}
