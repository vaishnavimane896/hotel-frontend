import { Badge } from "@/components/ui/badge";

export function PageHeader({
  title,
  description,
  badgeText,
  badgeVariant = "secondary",
  children,
  className = "" }) {
  return (
    <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 ${className}`}>
      <div className="space-y-1">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground dark:text-slate-100">
            {title}
          </h1>
          {badgeText && (
            <Badge variant={badgeVariant} className="text-xs font-semibold">
              {badgeText}
            </Badge>
          )}
        </div>
        {description && (
          <p className="text-sm text-muted-foreground dark:text-slate-400">
            {description}
          </p>
        )}
      </div>
      {children && (
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {children}
        </div>
      )}
    </div>
  );
}

export default PageHeader;
