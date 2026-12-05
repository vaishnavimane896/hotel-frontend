import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { LayoutGrid, Search } from "lucide-react";

export default function SettingsModulesDialog({
  currentPath,
  filteredModules,
  modalSearch,
  navigate,
  searchRef,
  setModalSearch,
  setShowQuickModal,
  showQuickModal,
}) {
  return (
    <>
      <Dialog open={showQuickModal} onOpenChange={setShowQuickModal}>
        <DialogContent
          showCloseButton={false}
          initialFocus={searchRef}
          className="gap-0 overflow-hidden rounded-3xl border border-border bg-card p-0 shadow-2xl ring-0 sm:max-w-2xl dark:border-slate-800 dark:bg-slate-900"
        >
              {/* Modal Header & Search */}
              <div className="p-5 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between pb-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-50 dark:bg-primary-950/60 text-primary">
                      <LayoutGrid className="h-4 w-4" />
                    </span>
                    <DialogTitle className="text-sm font-bold leading-normal text-foreground dark:text-slate-100">
                      All Settings Modules
                    </DialogTitle>
                    <DialogDescription className="sr-only">
                      Search and jump to any settings module.
                    </DialogDescription>
                  </div>
                  <Button variant="ghost"
                    type="button"
                    onClick={() => setShowQuickModal(false)}
                    className="border-0 h-7 px-2.5 rounded-lg text-xs font-semibold text-muted-foreground hover:text-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Esc ✕
                  </Button>
                </div>

                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    ref={searchRef}
                    type="text"
                    value={modalSearch}
                    onChange={(e) => setModalSearch(e.target.value)}
                    placeholder="Search settings modules (e.g. GST, QR, Printers, Staff)..."
                    className="h-auto w-full pl-9 pr-4 py-2 text-xs md:text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-border dark:border-slate-700 text-foreground dark:text-slate-100 focus:bg-card focus:outline-none focus:border-primary/50 transition-all placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Categorized Grid */}
              <div className="p-5 max-h-[60vh] overflow-y-auto space-y-4">
                {["Store", "Operations", "Finance & Admin"].map((groupName) => {
                  const groupItems = filteredModules.filter(
                    (m) => m.group === groupName
                  );
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={groupName} className="space-y-2">
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 px-1">
                        {groupName}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {groupItems.map((mod) => {
                          const Icon = mod.icon;
                          const isCurrent = currentPath.startsWith(mod.href);

                          return (
                            <Button variant="ghost"
                              key={mod.id}
                              type="button"
                              onClick={() => {
                                navigate(mod.href);
                                setShowQuickModal(false);
                              }}
                              className={`h-auto justify-start flex items-start gap-3 p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                                isCurrent
                                  ? "bg-primary-50/50 dark:bg-primary-950/30 border-primary/60 shadow-2xs ring-1 ring-primary-500/20"
                                  : "bg-slate-50/50 dark:bg-slate-800/40 border-slate-200/70 dark:border-slate-800 hover:border-primary/40 hover:bg-primary-50/20"
                              }`}
                            >
                              <div
                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                                  isCurrent
                                    ? "bg-primary text-white"
                                    : "bg-card dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700"
                                }`}
                              >
                                <Icon className="h-4 w-4" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-1">
                                  <span className="text-xs font-bold text-foreground dark:text-slate-100 truncate">
                                    {mod.label}
                                  </span>
                                  {isCurrent && (
                                    <span className="text-[10px] font-bold text-primary bg-primary-100 dark:bg-primary-950/80 px-1.5 py-0.2 rounded-md">
                                      Active
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] text-muted-foreground dark:text-slate-400 line-clamp-1 mt-0.5">
                                  {mod.fullTitle}
                                </p>
                              </div>
                            </Button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}

                {filteredModules.length === 0 && (
                  <div className="py-8 text-center">
                    <p className="text-xs text-muted-foreground">
                      No settings modules found matching "{modalSearch}".
                    </p>
                  </div>
                )}
              </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
