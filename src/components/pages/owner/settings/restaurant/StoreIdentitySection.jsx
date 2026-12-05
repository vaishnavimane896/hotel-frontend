import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Store, X } from "lucide-react";
import SectionCard from "@/components/pages/owner/settings/SectionCard";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

export default function StoreIdentitySection({
  cuisines,
  form,
  handleAddCuisine,
  handleRemoveCuisine,
  legalName,
  newCuisine,
  setField,
  setLegalName,
  setNewCuisine,
}) {
  return (
    <SectionCard index="01" title="Restaurant Identity" desc="Set your restaurant name, tagline, description and category." art={Store}>
    <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label
                        htmlFor="restName"
                        className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        Restaurant Display Name{" "}
                        <span className="text-rose-500">*</span>
                      </Label>
                      <Input
                        id="restName"
                        value={form.name}
                        onChange={setField("name")}
                        className="h-10 text-xs rounded-xl border-border dark:border-slate-800 focus:ring-2 focus:ring-primary-500/20 focus:border-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="bizName"
                        className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        Legal Business Name
                      </Label>
                      <Input
                        id="bizName"
                        value={legalName}
                        onChange={(e) => setLegalName(e.target.value)}
                        className="h-10 text-xs rounded-xl border-border dark:border-slate-800 focus:ring-2 focus:ring-primary-500/20 focus:border-primary"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="description"
                      className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Storefront Bio / Description
                    </Label>
                    <Textarea
                      id="description"
                      rows={3}
                      value={form.tagline}
                      onChange={setField("tagline")}
                      maxLength={300}
                      placeholder="A short line about your restaurant"
                      className="text-xs resize-none rounded-xl border-border dark:border-slate-800 focus:ring-2 focus:ring-primary-500/20 focus:border-primary"
                    />
                  </div>

                  <Separator className="bg-slate-100 dark:bg-slate-800" />

                  {/* CUISINES / SPECIALTIES */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Cuisines & Specialties
                      </Label>
                      <span className="text-[11px] text-slate-400">
                        Shows on menu filters
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {cuisines.map((cuisine) => (
                        <Badge
                          key={cuisine}
                          className="bg-primary-50 text-primary-700 dark:bg-primary-950/40 dark:text-primary-300 border border-primary-200/80 dark:border-primary-800/60 text-xs px-3 py-1 flex items-center gap-1.5 rounded-lg font-medium transition-all"
                        >
                          {cuisine}
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            aria-label={`Remove ${cuisine}`}
                            onClick={() => handleRemoveCuisine(cuisine)}
                            className="h-4 w-4 rounded-full p-0 hover:bg-transparent hover:text-red-600"
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 max-w-md pt-1">
                      <Input
                        value={newCuisine}
                        onChange={(e) => setNewCuisine(e.target.value)}
                        placeholder="e.g. Mexican, Bakery, Vegan..."
                        className="h-9 text-xs rounded-xl border-border dark:border-slate-800 focus:ring-2 focus:ring-primary-500/20 focus:border-primary"
                      />
                      <Button
                        type="button"
                        onClick={handleAddCuisine}
                        variant="outline"
                        className="h-9 text-xs gap-1 border-border dark:border-slate-800 hover:bg-primary-50 hover:text-primary-600 dark:hover:bg-primary-950/40 rounded-xl font-medium shrink-0"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add
                      </Button>
                    </div>
                  </div>
                </div>
    </SectionCard>
  );
}
