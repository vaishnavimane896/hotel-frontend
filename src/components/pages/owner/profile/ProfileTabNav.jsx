import { Button } from "@/components/ui/button";
import DesignCard from "@/components/common/DesignCard";
import { TABS } from "@/components/pages/owner/profile/profileConfig";
import { motion } from "motion/react";

export default function ProfileTabNav({
  activeTab,
  setActiveTab,
}) {
  return (
    <>
      <DesignCard plain padded={false} className="!rounded-2xl">
        <div className="flex overflow-x-auto">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <Button
                key={tab.id}
                type="button"
                variant="ghost"
                onClick={() => setActiveTab(tab.id)}
                className={`relative h-auto shrink-0 gap-2 rounded-none px-4 py-3.5 text-xs font-bold whitespace-nowrap transition-colors ${
                  active
                    ? "bg-primary-50/60 text-primary hover:bg-primary-50/60 hover:text-primary"
                    : "text-muted-foreground hover:bg-primary-50/40 hover:text-slate-800"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                {tab.label}
                {active && (
                  <motion.span
                    layoutId="profile-tab-underline"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-primary"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
              </Button>
            );
          })}
        </div>
      </DesignCard>
    </>
  );
}
