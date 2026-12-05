import { motion } from "motion/react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Phone,
  Mail,
  Calendar,
  Globe,
  Tag,
  Pencil,
  Trash2,
  Heart,
  FileText,
  Activity,
  UserCheck,
  X,
} from "lucide-react";

export default function CustomerProfileSheet({
  customer,
  open,
  onClose,
  onEdit,
  onDelete,
}) {
  if (!customer) return null;

  const initials = `${customer.firstName?.[0] || ""}${customer.lastName?.[0] || ""}`.toUpperCase();

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[90vh] w-full flex-col gap-0 overflow-hidden rounded-3xl border-0 bg-card p-0 shadow-2xl sm:max-w-xl dark:bg-slate-900"
      >
        <div className="flex-1 space-y-6 overflow-y-auto pb-2">

          {/* Bold solid color header block */}
          <DialogHeader className="px-6 pt-6 pb-5 bg-primary-500 gap-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-2xl bg-white/20 text-white flex items-center justify-center font-extrabold text-sm shrink-0">
                  {initials || "?"}
                </div>
                <div className="space-y-0.5">
                  <DialogTitle className="text-xl font-extrabold tracking-tight text-white">
                    {customer.firstName} {customer.lastName}
                  </DialogTitle>
                  <DialogDescription className="text-xs font-mono text-white/80 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-card animate-pulse" />
                    ID: {customer.id}
                  </DialogDescription>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs px-3 py-1.5 rounded-full font-bold bg-card text-primary-600 shadow-sm">
                  {customer.status}
                </span>
                <Button variant="ghost"
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="border-0 h-8 w-8 rounded-full bg-white/20 text-white hover:bg-white/30 flex items-center justify-center transition-colors"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </DialogHeader>

          <div className="px-6 space-y-6">

            {/* Bright stat chips, each a different solid color */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 rounded-2xl bg-blue-500 text-center shadow-md shadow-blue-500/20">
                <span className="text-[10px] font-bold uppercase text-white/80 block mb-1">
                  Visits
                </span>
                <span className="font-mono text-base font-extrabold text-white">
                  {customer.visits}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-violet-500 text-center shadow-md shadow-violet-500/20">
                <span className="text-[10px] font-bold uppercase text-white/80 block mb-1">
                  Orders
                </span>
                <span className="font-mono text-base font-extrabold text-white">
                  {customer.totalOrders}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-emerald-500 text-center shadow-md shadow-emerald-500/20">
                <span className="text-[10px] font-bold uppercase text-white/80 block mb-1">
                  Spent
                </span>
                <span className="font-mono text-base font-extrabold text-white">
                  ${customer.totalSpent.toFixed(2)}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-amber-500 text-center shadow-md shadow-amber-500/20">
                <span className="text-[10px] font-bold uppercase text-white/80 block mb-1">
                  Avg
                </span>
                <span className="font-mono text-base font-extrabold text-white">
                  ${customer.avgSpend.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Contact Details Panel */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 space-y-3.5 text-xs">
              <div className="font-bold text-primary-600 uppercase tracking-wider text-[10px] flex items-center gap-1.5">
                <UserCheck className="h-3.5 w-3.5" /> Personal Bio & Contact
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-card dark:bg-slate-900 border border-border dark:border-slate-800">
                  <span className="h-6 w-6 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-semibold text-foreground dark:text-slate-200">{customer.phone || "N/A"}</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-card dark:bg-slate-900 border border-border dark:border-slate-800">
                  <span className="h-6 w-6 rounded-lg bg-violet-500/10 text-violet-500 flex items-center justify-center shrink-0">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <span className="truncate font-semibold text-foreground dark:text-slate-200">{customer.email || "N/A"}</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-card dark:bg-slate-900 border border-border dark:border-slate-800">
                  <span className="h-6 w-6 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                    <Calendar className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-semibold text-foreground dark:text-slate-200">Joined: {customer.joinedDate}</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-card dark:bg-slate-900 border border-border dark:border-slate-800">
                  <span className="h-6 w-6 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                    <Globe className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-semibold text-foreground dark:text-slate-200">Lang: {customer.preferredLanguage || "English"}</span>
                </div>
              </div>

              {customer.tags && customer.tags.length > 0 && (
                <div className="pt-2.5 border-t border-border dark:border-slate-700 flex flex-wrap items-center gap-1.5">
                  <Tag className="h-3 w-3 text-primary-500" />
                  {customer.tags.map((tag) => (
                    <Badge key={tag} className="text-[10px] rounded-lg px-2.5 bg-primary-500/10 text-primary-600 border border-primary-500/20 font-semibold">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}

              {customer.notes && (
                <div className="pt-2.5 border-t border-border dark:border-slate-700 text-slate-600 dark:text-slate-300 flex items-start gap-2 bg-card dark:bg-slate-900 p-3 rounded-xl border border-border dark:border-slate-800">
                  <FileText className="h-3.5 w-3.5 shrink-0 text-primary-500 mt-0.5" />
                  <p className="text-[11px] italic leading-relaxed">{customer.notes}</p>
                </div>
              )}
            </div>

            {/* Activity Timeline & Favorites */}
            <div className="space-y-3">
              <div className="font-bold text-primary-600 uppercase tracking-wider text-[10px] flex items-center gap-1.5">
                <Activity className="h-3.5 w-3.5" /> Recent History & Favorites
              </div>

              {customer.favoriteItems && customer.favoriteItems.length > 0 && (
                <div className="flex items-center gap-2 text-xs bg-amber-500 text-white p-3 rounded-2xl shadow-md shadow-amber-500/20">
                  <Heart className="h-4 w-4 shrink-0 fill-white/40" />
                  <span className="font-bold">Favorites:</span>
                  <span className="truncate font-medium">
                    {customer.favoriteItems.join(", ")}
                  </span>
                </div>
              )}

              <div className="space-y-2 border-l-2 border-primary-400 pl-3.5 ml-1">
                {customer.activities && customer.activities.length > 0 ? (
                  customer.activities.map((act) => (
                    <div key={act.id} className="text-xs space-y-0.5 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800">
                      <span className="font-bold text-foreground dark:text-slate-100 block">
                        {act.title}
                      </span>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                        {act.time}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 dark:text-slate-500 italic p-2">
                    No recent activity logged.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <DialogFooter className="m-0 flex-row justify-between gap-3 rounded-none border-t border-slate-100 bg-card px-6 py-4 dark:border-slate-800 dark:bg-slate-900">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
            <Button
              variant="outline"
              size="sm"
              className="w-full text-rose-600 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-xs gap-1.5 rounded-xl h-10 border-rose-300 font-bold"
              onClick={() => {
                onDelete(customer.id);
                onClose();
              }}
            >
              <Trash2 className="h-4 w-4" /> Delete Profile
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
            <Button
              size="sm"
              className="w-full text-xs gap-1.5 rounded-xl h-10 bg-primary-500 hover:bg-primary-600 text-white shadow-lg shadow-primary-500/30 font-bold"
              onClick={() => {
                onEdit(customer);
                onClose();
              }}
            >
              <Pencil className="h-4 w-4" /> Edit Profile
            </Button>
          </motion.div>
        </DialogFooter>

      </DialogContent>
    </Dialog>
  );
}