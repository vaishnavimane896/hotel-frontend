import { motion } from "motion/react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { QrCode, MapPin, Sparkles, Hash } from "lucide-react";
import FormSectionCard from "@/components/common/FormSectionCard";
import TablePreview from "./TablePreview";

/** Edit / create form for a table (submitted via the footer's Save button). */
export default function TableEditForm({ formData, sections, onSubmit, onChange }) {
  return (
  <motion.form
    key="edit"
    id="table-form"
    onSubmit={onSubmit}
    initial={{ opacity: 0, x: 8 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -8 }}
    transition={{ duration: 0.18 }}
    className="space-y-4 text-xs"
  >
    <TablePreview
      number={formData.number}
      shape={formData.shape || "Square"}
      capacity={formData.capacity}
      section={formData.section}
    />

    {/* Basic Identity */}
    <FormSectionCard icon={Sparkles} label="Basic Identity">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label htmlFor="number" className="text-xs font-semibold">
            Table Number *
          </Label>
          <div className="relative">
            <Hash className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              id="number"
              value={formData.number || ""}
              onChange={(e) =>
                onChange("number", e.target.value)
              }
              required
              className="h-9 text-xs font-mono rounded-xl bg-background border-border/80 pl-8"
            />
          </div>
        </div>
        <div className="space-y-1">
          <Label className="text-xs font-semibold">
            Table Name
          </Label>
          <Select
            value={formData.name || ""}
            onValueChange={(val) => onChange("name", val)}
          >
            <SelectTrigger className="h-9 text-xs rounded-xl bg-background border-border/80">
              <SelectValue placeholder="Select Table Name" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="VIP" className="text-xs">
                VIP
              </SelectItem>
              <SelectItem value="Maharaja" className="text-xs">
                Maharaja
              </SelectItem>
              <SelectItem value="Patio Booth" className="text-xs">
                Patio Booth
              </SelectItem>
              <SelectItem
                value="Family Special"
                className="text-xs"
              >
                Family Special
              </SelectItem>
              <SelectItem value="Executive" className="text-xs">
                Executive
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </FormSectionCard>

    {/* Placement & Capacity */}
    <FormSectionCard icon={MapPin} label="Placement & Capacity">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label className="text-xs font-semibold">
            Section / Area *
          </Label>
          <Select
            value={formData.section || ""}
            onValueChange={(val) =>
              onChange("section", val)
            }
          >
            <SelectTrigger className="h-9 text-xs rounded-xl bg-background border-border/80">
              <SelectValue placeholder="Select Area" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              {sections
                .filter((s) => s.id !== "all")
                .map((sec) => (
                  <SelectItem
                    key={sec.id}
                    value={sec.name}
                    className="text-xs"
                  >
                    {sec.name}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label
            htmlFor="capacity"
            className="text-xs font-semibold"
          >
            Capacity (Seats) *
          </Label>
          <Input
            id="capacity"
            type="number"
            min={1}
            value={formData.capacity || 2}
            onChange={(e) =>
              onChange("capacity", Number(e.target.value))
            }
            className="h-9 text-xs rounded-xl bg-background border-border/80"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label className="text-xs font-semibold">Shape</Label>
          <Select
            value={formData.shape || "Square"}
            onValueChange={(val) => onChange("shape", val)}
          >
            <SelectTrigger className="h-9 text-xs rounded-xl bg-background border-border/80">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="Square" className="text-xs">
                Square
              </SelectItem>
              <SelectItem value="Round" className="text-xs">
                Round
              </SelectItem>
              <SelectItem value="Rectangle" className="text-xs">
                Rectangle
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label className="text-xs font-semibold">Status</Label>
          <Select
            value={formData.status || "Available"}
            onValueChange={(val) =>
              onChange("status", val)
            }
          >
            <SelectTrigger className="h-9 text-xs rounded-xl bg-background border-border/80">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="Available" className="text-xs">
                Available
              </SelectItem>
              <SelectItem value="Occupied" className="text-xs">
                Occupied
              </SelectItem>
              <SelectItem value="Reserved" className="text-xs">
                Reserved
              </SelectItem>
              <SelectItem value="Cleaning" className="text-xs">
                Cleaning
              </SelectItem>
              <SelectItem
                value="Out of Service"
                className="text-xs"
              >
                Out of Service
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </FormSectionCard>

    {/* QR Ordering toggle */}
    <FormSectionCard icon={QrCode} label="QR Ordering">
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label className="text-xs font-medium">QR Ordering</Label>
          <p className="text-[11px] text-muted-foreground">
            Enable self-serve ordering
          </p>
        </div>
        <Switch
          checked={formData.qrEnabled || false}
          onCheckedChange={(val) =>
            onChange("qrEnabled", val)
          }
        />
      </div>
    </FormSectionCard>
  </motion.form>
  );
}
