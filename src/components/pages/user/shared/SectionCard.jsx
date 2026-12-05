import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/**
 * Card with an icon tile, title, one-line description and an optional right-hand action.
 * Shared by the Payments and Settings pages so every section reads the same.
 */
export default function SectionCard({ icon: Icon, title, description, action, id, className, bodyClassName, children }) {
  return (
    <Card id={id} className={cn("scroll-mt-24 gap-0 [--card-spacing:--spacing(5)]", className)}>
      <CardHeader className="pt-(--card-spacing)">
        <div className="flex min-w-0 items-start gap-3">
          {Icon ? (
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><Icon className="size-5" /></span>
          ) : null}
          <div className="min-w-0">
            <CardTitle className="text-base font-semibold">{title}</CardTitle>
            {description ? <CardDescription className="mt-0.5">{description}</CardDescription> : null}
          </div>
        </div>
        {action ? <CardAction>{action}</CardAction> : null}
      </CardHeader>
      <CardContent className={cn("pb-(--card-spacing) pt-4", bodyClassName)}>{children}</CardContent>
    </Card>
  );
}
