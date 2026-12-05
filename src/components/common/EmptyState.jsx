import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Inbox } from "lucide-react";

export function EmptyState({
  icon: Icon = Inbox,
  title = "No data found",
  description = "There are no items to display right now.",
  actionText,
  onAction,
  className = "" }) {
  return (
    <Card className={`border border-dashed border-slate-300 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 ${className}`}>
      <CardContent className="flex flex-col items-center justify-center p-8 sm:p-12 text-center">
        <div className="p-4 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 mb-4">
          <Icon className="h-8 w-8" />
        </div>
        <h3 className="text-base font-bold text-foreground dark:text-slate-100 mb-1">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground dark:text-slate-400 max-w-sm mb-6">
          {description}
        </p>
        {actionText && onAction && (
          <Button
            onClick={onAction}
            className="bg-primary hover:bg-primary-600 text-white font-medium shadow-sm"
          >
            {actionText}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

export default EmptyState;
