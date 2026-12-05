import * as React from "react";
import { motion } from "motion/react";
import { Dialog, DialogContent, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Settings, Sliders, LayoutGrid } from "lucide-react";
import PageHeaderBanner from "@/components/common/PageHeaderBanner";
import FormSectionCard from "@/components/common/FormSectionCard";

const ACCENT = "#2d5bff";

export default function FloorPlanSettingsModal({
  open,
  onClose,
  settings,
  onSaveSettings,
}) {
  const [localSettings, setLocalSettings] = React.useState(settings);

  React.useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  const handleChange = (key, value) => {
    setLocalSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    onSaveSettings(localSettings);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg p-0 overflow-hidden bg-card border border-border/80 shadow-2xl rounded-3xl">
        {/* Reused Shared Page Header Banner Component */}
        <PageHeaderBanner
          icon={Settings}
          title="Floor Plan & Table Settings"
          subtitle="Configure visual grid display preferences and default table metrics."
          badgeText="Preferences"
          badgeVariant="outline"
          actionLabel="Save Settings"
          onAction={handleSave}
          showGradientBar={true}
          accentColor={ACCENT}
        />

        {/* Scrollable Form Body */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="max-h-[55vh] overflow-y-auto px-6 py-4"
        >
          <div className="space-y-4 text-xs">
            {/* Floor Plan Display */}
            <FormSectionCard icon={Sliders} label="Floor Plan Display">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-xs font-semibold">
                    Show Alignment Grid
                  </Label>
                  <Switch
                    checked={localSettings.showGrid}
                    onCheckedChange={(val) => handleChange("showGrid", val)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label className="text-xs font-semibold">
                    Snap to Grid
                  </Label>
                  <Switch
                    checked={localSettings.snapToGrid}
                    onCheckedChange={(val) => handleChange("snapToGrid", val)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label className="text-xs font-semibold">
                    Show Table Number
                  </Label>
                  <Switch
                    checked={localSettings.showTableNumber}
                    onCheckedChange={(val) =>
                      handleChange("showTableNumber", val)
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label className="text-xs font-semibold">
                    Show Capacity Label
                  </Label>
                  <Switch
                    checked={localSettings.showCapacity}
                    onCheckedChange={(val) =>
                      handleChange("showCapacity", val)
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label className="text-xs font-semibold">
                    Show Architectural Decor (Bar, Entrance, Pass, Plants)
                  </Label>
                  <Switch
                    checked={localSettings.showDecor ?? true}
                    onCheckedChange={(val) =>
                      handleChange("showDecor", val)
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label className="text-xs font-semibold">
                    Floor Pattern Style Theme
                  </Label>
                  <Select
                    value={localSettings.floorPatternStyle || "studio"}
                    onValueChange={(val) => handleChange("floorPatternStyle", val)}
                  >
                    <SelectTrigger className="h-8 w-44 text-xs rounded-xl bg-background border-border/80">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      <SelectItem value="blueprint" className="text-xs">
                        Architectural Blueprint
                      </SelectItem>
                      <SelectItem value="parquet" className="text-xs">
                        Hardwood Parquet
                      </SelectItem>
                      <SelectItem value="slate" className="text-xs">
                        Slate Mosaic Tiles
                      </SelectItem>
                      <SelectItem value="studio" className="text-xs">
                        Studio Grid
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </FormSectionCard>

            {/* New Table Defaults */}
            <FormSectionCard icon={LayoutGrid} label="New Table Defaults">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label className="text-xs font-semibold">
                    Default Capacity
                  </Label>
                  <Input
                    type="number"
                    value={localSettings.defaultCapacity}
                    onChange={(e) =>
                      handleChange(
                        "defaultCapacity",
                        Number(e.target.value),
                      )
                    }
                    className="h-9 text-xs rounded-xl bg-background border-border/80 font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-semibold">
                    Default Shape
                  </Label>
                  <Select
                    value={localSettings.defaultShape}
                    onValueChange={(val) => handleChange("defaultShape", val)}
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
              </div>
              <div className="flex items-center justify-between pt-1">
                <Label className="text-xs font-semibold">
                  Enable QR Ordering by Default
                </Label>
                <Switch
                  checked={localSettings.defaultQrEnabled}
                  onCheckedChange={(val) =>
                    handleChange("defaultQrEnabled", val)
                  }
                />
              </div>
            </FormSectionCard>
          </div>
        </motion.div>

        {/* Footer */}
        <DialogFooter className="px-6 py-4.5 sm:py-5 bg-muted/40 border-t border-border/60 flex items-center justify-end gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="text-xs rounded-xl h-9 px-4"
            onClick={onClose}
          >
            Cancel
          </Button>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              size="sm"
              className="text-xs rounded-xl h-9 px-5 shadow-lg shadow-primary/20 font-medium text-white"
              style={{ backgroundColor: ACCENT }}
              onClick={handleSave}
            >
              Save Settings
            </Button>
          </motion.div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
