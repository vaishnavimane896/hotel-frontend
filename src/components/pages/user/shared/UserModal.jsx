import { Dialog as D } from "@base-ui/react/dialog";
import { AlertTriangle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * The one modal shell for the customer dashboard — always centred, warm backdrop, roomy header,
 * scrolling body and a footer strip. Replaces side drawers and the plain dialogs.
 *
 *   <UserModal open onOpenChange title description icon tone size footer>…</UserModal>
 *   <UserModal bare …>   // no header/footer: you render your own (must include <ModalTitle>)
 */
const SIZES = { sm: "sm:max-w-md", md: "sm:max-w-lg", lg: "sm:max-w-2xl", xl: "sm:max-w-4xl" };
export const TONES = {
  orange: "bg-primary-100 text-primary",
  rose: "bg-rose-100 text-rose-600",
  emerald: "bg-emerald-100 text-emerald-600",
  sky: "bg-sky-100 text-sky-600",
  violet: "bg-violet-100 text-violet-600",
};

export const ModalTitle = ({ className, ...p }) => <D.Title className={cn("text-lg font-extrabold tracking-tight text-foreground", className)} {...p} />;
export const ModalDescription = ({ className, ...p }) => <D.Description render={<div />} className={cn("mt-0.5 text-[13px] text-muted-foreground", className)} {...p} />;

export default function UserModal({
  open, onOpenChange, title, description, icon: Icon, tone = "orange", size = "md", footer, bare = false,
  className, bodyClassName, children,
}) {
  return (
    <D.Root open={open} onOpenChange={onOpenChange}>
      <D.Portal>
        <D.Backdrop className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[3px] duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
        <D.Popup
          className={cn(
            "fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-3xl bg-card text-card-foreground shadow-2xl shadow-primary-950/20 ring-1 ring-primary-100 outline-none duration-200",
            "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-open:slide-in-from-bottom-3 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
            SIZES[size], className,
          )}
        >
          {bare ? (
            children
          ) : (
            <>
              <div className="flex items-start gap-3.5 border-b border-primary-100/80 bg-gradient-to-b from-primary-50/90 to-transparent px-6 pb-4 pt-6 pr-14">
                {Icon ? <span className={cn("grid size-11 shrink-0 place-items-center rounded-2xl", TONES[tone])}><Icon className="size-5" /></span> : null}
                <div className="min-w-0 flex-1">
                  <ModalTitle>{title}</ModalTitle>
                  {description ? <ModalDescription>{description}</ModalDescription> : null}
                </div>
              </div>
              <div className={cn("min-h-0 flex-1 overflow-y-auto px-6 py-5", bodyClassName)}>{children}</div>
              {footer ? <div className="flex flex-col-reverse gap-2 border-t border-primary-100/80 bg-primary-50/40 px-6 py-4 sm:flex-row sm:justify-end">{footer}</div> : null}
            </>
          )}
          <D.Close
            aria-label="Close"
            className="absolute right-3.5 top-3.5 z-10 grid size-9 place-items-center rounded-full bg-white/85 text-slate-600 shadow-sm ring-1 ring-black/5 backdrop-blur transition hover:bg-card hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="size-4" />
          </D.Close>
        </D.Popup>
      </D.Portal>
    </D.Root>
  );
}

/** Small centred "are you sure?" modal. */
export function UserConfirm({ open, onOpenChange, title, description, confirmText = "Confirm", cancelText = "Cancel", tone = "rose", icon: Icon = AlertTriangle, onConfirm }) {
  return (
    <UserModal open={open} onOpenChange={onOpenChange} size="sm" bare className="sm:max-w-sm">
      <div className="px-6 pb-6 pt-8 text-center">
        <span className={cn("mx-auto grid size-14 place-items-center rounded-full", TONES[tone])}><Icon className="size-6" /></span>
        <ModalTitle className="mt-4 block">{title}</ModalTitle>
        <ModalDescription className="mt-1.5 leading-relaxed">{description}</ModalDescription>
        <div className="mt-6 grid grid-cols-2 gap-2.5">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="h-11 rounded-xl font-semibold">{cancelText}</Button>
          <Button type="button" onClick={onConfirm} className={cn("h-11 rounded-xl font-bold", tone === "rose" && "bg-rose-600 text-white hover:bg-rose-700")}>{confirmText}</Button>
        </div>
      </div>
    </UserModal>
  );
}
