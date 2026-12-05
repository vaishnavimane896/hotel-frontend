import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary: "border-0 text-white shadow-md hover:brightness-105 hover:text-white",
  outline: "border-border bg-card text-foreground shadow-sm hover:bg-slate-50",
  dark: "border-0 bg-slate-900 text-white hover:bg-slate-800 hover:text-white",
  soft: "border-primary-200 bg-primary-50 text-primary-700 hover:bg-primary-100",
  white: "border-0 bg-card text-foreground shadow-sm hover:bg-slate-100",
};
const SIZES = {
  sm: "h-8 gap-1.5 rounded-lg px-3 text-xs",
  md: "h-10 gap-2 rounded-xl px-4 text-sm",
  lg: "h-11 gap-2 rounded-xl px-6 text-sm",
};
const primaryStyle = {
  background: "linear-gradient(180deg, #6090ff, #2d5bff)",
  boxShadow: "0 8px 18px -8px rgba(45,91,255,0.7)",
};

/**
 * Brand button on top of shadcn <Button>. Pass `to` for router links.
 * Variants mirror the dashboard hero buttons (orange gradient / white outline).
 */
export default function CtaButton({ variant = "primary", size = "md", to, className, style, children, ...props }) {
  const linkProps = to ? { render: <Link to={to} />, nativeButton: false } : {};
  return (
    <Button
      variant="ghost"
      {...linkProps}
      style={variant === "primary" ? { ...primaryStyle, ...style } : style}
      className={cn("justify-center font-bold", VARIANTS[variant], SIZES[size], className)}
      {...props}
    >
      {children}
    </Button>
  );
}
