import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { tones } from "./staffTones";

export function IconTile({ icon: Icon, tone = "orange", size = "md", className = "" }) {
  const sizes = { sm: "h-8 w-8 rounded-lg [&>svg]:h-4 [&>svg]:w-4", md: "h-10 w-10 rounded-xl [&>svg]:h-[18px] [&>svg]:w-[18px]", lg: "h-12 w-12 rounded-2xl [&>svg]:h-5 [&>svg]:w-5" };
  return (
    <span className={`inline-flex shrink-0 items-center justify-center bg-gradient-to-br text-white shadow-lg ${tones[tone].tile} ${sizes[size]} ${className}`}>
      <Icon />
    </span>
  );
}

export function Pill({ tone = "stone", dot = false, children, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${tones[tone].soft} ${className}`}>
      {dot && <span className={`h-1.5 w-1.5 rounded-full ${tones[tone].bar}`} />}
      {children}
    </span>
  );
}

/* ---------- people ---------- */
const initialsOf = (name = "") => name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

export function UserAvatar({ name, src, size = "h-9 w-9", ring = true, className = "" }) {
  return (
    <Avatar className={`${size} ${ring ? "ring-2 ring-white dark:ring-slate-900" : ""} ${className}`}>
      {src ? <AvatarImage src={src} alt={name ? `${name} photo` : "Staff member photo"} /> : null}
      <AvatarFallback className="bg-gradient-to-br from-primary-200 to-amber-300 text-[11px] font-bold text-primary-900">
        {initialsOf(name)}
      </AvatarFallback>
    </Avatar>
  );
}
