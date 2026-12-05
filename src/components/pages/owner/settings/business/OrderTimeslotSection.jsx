import { Controller, useFieldArray } from "react-hook-form";
import { Plus, Trash2, Clock, Zap } from "lucide-react";

import SectionCard from "@/components/pages/owner/settings/SectionCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue } from "@/components/ui/select";

export default function OrderTimeslotSection({ control, register }) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "timeslots" });

  return (
    <SectionCard
      index="04"
      title="Order Fulfilment &amp; Timings"
      desc="Configure order handling and timing settings for your restaurant."
      art={Clock}
      right={
        <Button
          type="button"
          onClick={() =>
            append({
              startTime: "09:00",
              endTime: "12:00",
              label: "New Shift Window" })
          }
          className="bg-primary text-white hover:bg-primary-600 hover:text-white gap-1.5 text-xs font-bold h-9 px-4 rounded-xl shrink-0 border-0 shadow-md shadow-primary-300/50 transition-all"
        >
          <Plus className="h-3.5 w-3.5" /> Add Order Slot
        </Button>
      }
    >
      <div className="space-y-6">
        {/* Toggle Banner */}
        <div className="p-4 bg-primary-50/50 dark:bg-primary-950/20 rounded-2xl border border-primary-200/60 dark:border-primary-800/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-primary-500/10 text-primary flex items-center justify-center shrink-0">
              <Zap className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground dark:text-slate-100">
                Scheduled Pre-Ordering
              </p>
              <p className="text-[11px] text-muted-foreground dark:text-slate-400 mt-0.5">
                Allow customers to choose specific delivery/pickup windows in
                advance.
              </p>
            </div>
          </div>
          <Controller
            name="enableTimeslots"
            control={control}
            render={({ field }) => (
              <Switch checked={field.value} onCheckedChange={field.onChange} />
            )}
          />
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="space-y-2">
            <Label
              htmlFor="slotInterval"
              className="text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Slot Interval
            </Label>
            <Controller
              name="slotInterval"
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger
                    id="slotInterval"
                    className="h-10 text-xs bg-card dark:bg-slate-900 border-border dark:border-slate-800 rounded-xl font-medium"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 Minutes</SelectItem>
                    <SelectItem value="30">30 Minutes</SelectItem>
                    <SelectItem value="60">60 Minutes (1 Hr)</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="maxOrdersPerSlot"
              className="text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Max Orders / Slot
            </Label>
            <Input
              id="maxOrdersPerSlot"
              type="number"
              placeholder="e.g. 15"
              className="h-10 text-xs bg-card dark:bg-slate-900 border-border dark:border-slate-800 rounded-xl"
              {...register("maxOrdersPerSlot")}
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="leadTimeMinutes"
              className="text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Min Preparation Lead Time (Mins)
            </Label>
            <Input
              id="leadTimeMinutes"
              type="number"
              placeholder="e.g. 45"
              className="h-10 text-xs bg-card dark:bg-slate-900 border-border dark:border-slate-800 rounded-xl"
              {...register("leadTimeMinutes")}
            />
          </div>
        </div>

        {/* Dynamic Inner Cards */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Label className="text-xs font-bold text-foreground dark:text-slate-200 tracking-tight">
                Active Shift Windows
              </Label>
              <span className="inline-flex items-center justify-center h-5 px-2 rounded-full text-[11px] font-semibold bg-primary-100/70 dark:bg-primary-950/50 text-primary border border-primary-200/60 dark:border-primary-800/50">
                {fields.length}
              </span>
            </div>
            <span className="text-[11px] text-slate-400 font-medium">
              Order windows open during these hours
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {fields.map((field, index) => (
              <div
                key={field.id}
                className="group relative bg-linear-to-b from-white via-slate-50/50 to-slate-100/40 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-950/80 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md hover:border-primary-400/60 dark:hover:border-primary-500/40 transition-all duration-300 space-y-3.5"
              >
                {/* Card Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800/80">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-50 dark:bg-primary-950/60 text-primary border border-primary-100 dark:border-primary-900/40 shadow-2xs group-hover:scale-105 transition-transform">
                      <Clock className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-xs font-bold text-foreground dark:text-slate-100 tracking-tight">
                      Shift #{index + 1}
                    </span>
                  </div>

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => remove(index)}
                    className="h-7 w-7 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>

                {/* Inputs Section */}
                <div className="space-y-3">
                  {/* Shift Name Input */}
                  <div className="space-y-1.5">
                    <Label className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">
                      Shift Name
                    </Label>
                    <Input
                      placeholder="e.g. Lunch Peak"
                      className="h-8.5 text-xs bg-card dark:bg-slate-950 border-slate-200/90 dark:border-slate-800 rounded-xl font-medium focus:ring-2 focus:ring-primary-500/20 focus:border-primary transition-all"
                      {...register(`timeslots.${index}.label`)}
                    />
                  </div>

                  {/* Time Picker Inputs */}
                  <div className="grid grid-cols-2 gap-2.5 pt-0.5">
                    <div className="space-y-1.5">
                      <Label className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">
                        Start Time
                      </Label>
                      <Input
                        type="time"
                        className="h-8.5 text-xs font-medium bg-card dark:bg-slate-950 border-slate-200/90 dark:border-slate-800 rounded-xl px-2.5 focus:ring-2 focus:ring-primary-500/20 focus:border-primary transition-all"
                        {...register(`timeslots.${index}.startTime`)}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">
                        End Time
                      </Label>
                      <Input
                        type="time"
                        className="h-8.5 text-xs font-medium bg-card dark:bg-slate-950 border-slate-200/90 dark:border-slate-800 rounded-xl px-2.5 focus:ring-2 focus:ring-primary-500/20 focus:border-primary transition-all"
                        {...register(`timeslots.${index}.endTime`)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
