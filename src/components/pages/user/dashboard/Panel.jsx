import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/** Shared-ui card with an icon + title row and an optional "View All →" link. Used by every dashboard section. */
export default function Panel({ title, icon: Icon, to, actionLabel = "View All", onAction, actions, className, bodyClassName, children }) {
  const linkCls = "inline-flex items-center gap-1 rounded-md text-xs font-semibold text-primary transition-all hover:gap-1.5 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  const action = actions ? actions : to ? (
    <Link to={to} className={linkCls}>{actionLabel}<ArrowRight className="size-3" /></Link>
  ) : onAction ? (
    <Button variant="unstyled" type="button" onClick={onAction} className={linkCls}>{actionLabel}<ArrowRight className="size-3" /></Button>
  ) : null;
  return (
    <Card className={cn("gap-0 [--card-spacing:--spacing(5)]", className)}>
      {title ? (
        <CardHeader className="pt-(--card-spacing)">
          <CardTitle className="flex items-center gap-2 text-[15px] font-semibold">
            {Icon ? <Icon className="size-[18px] text-primary" aria-hidden="true" /> : null}{title}
          </CardTitle>
          {action ? <CardAction className="self-center">{action}</CardAction> : null}
        </CardHeader>
      ) : null}
      <CardContent className={cn("pb-(--card-spacing)", title ? "pt-4" : "pt-(--card-spacing)", bodyClassName)}>{children}</CardContent>
    </Card>
  );
}
