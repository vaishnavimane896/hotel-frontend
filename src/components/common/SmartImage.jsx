import { useState } from "react";
import { UtensilsCrossed } from "lucide-react";
import { cn } from "@/lib/utils";

/** <img> that degrades to a branded placeholder if the source fails to load. */
export default function SmartImage({ src, alt = "", className, imgClassName, ...props }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div
        {...(alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true })}
        className={cn("flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 text-primary-300", className)}
      >
        <UtensilsCrossed className="h-1/4 w-1/4 min-h-5 min-w-5 max-h-10 max-w-10" />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={cn("object-cover", className, imgClassName)}
      {...props}
    />
  );
}
