import { cn } from "@/lib/utils";

/** Centered max-width wrapper used by every customer-facing section. */
export default function PageContainer({ className, children, ...props }) {
  return (
    <div className={cn("mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8", className)} {...props}>
      {children}
    </div>
  );
}
