import { Button } from "@/components/ui/button";
import { Plus, LayoutGrid, List, Settings } from "lucide-react";
import HeroBanner, { heroPrimaryBtn, heroPrimaryStyle, heroSecondaryBtn } from "@/components/common/HeroBanner";

export default function TablesHero({ activeView, setActiveView, onAddTable, onOpenSettings }) {
  return (
    <HeroBanner
      eyebrow="FLOOR PLAN · LIVE FLOOR VIEW"
      title="Your Floor, At a Glance"
      subtitle="See your layout at a glance and track table status across your restaurant."
      image="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=900&q=80"
      imagePosition="center"
      actions={
        <>
          <Button
            className={heroPrimaryBtn}
            style={heroPrimaryStyle}
            onClick={() => onAddTable()}
          >
            <Plus className="h-4 w-4" /> Add table
          </Button>
          <div className="flex w-full rounded-xl border border-border bg-card p-0.5 shadow-sm">
            {[
              { id: "floorplan", label: "Floor", icon: LayoutGrid },
              { id: "list", label: "List", icon: List },
            ].map(({ id, label, icon: ViewIcon }) => (
              <Button
                key={id}
                type="button"
                variant="ghost"
                size="sm"
                className={`h-8 flex-1 gap-1.5 rounded-lg px-2 text-xs font-semibold ${
                  activeView === id
                    ? "bg-primary text-white shadow-sm hover:bg-[#ea6c0b] hover:text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
                onClick={() => setActiveView(id)}
              >
                <ViewIcon className="h-3.5 w-3.5" />
                {label}
              </Button>
            ))}
          </div>
          <Button
            variant="outline"
            className={heroSecondaryBtn}
            onClick={() => onOpenSettings()}
          >
            <Settings className="h-3.5 w-3.5" /> Floor Settings
          </Button>
        </>
      }
    />
  );
}
