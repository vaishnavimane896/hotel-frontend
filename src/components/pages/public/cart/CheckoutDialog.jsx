import { Dialog, DialogContent } from "@/components/ui/dialog";
import { usePublicUi } from "@/context/public/publicUiStore";
import { CheckoutForm } from "./checkout/CheckoutForm";

export default function CheckoutDialog() {
  const { panel, closePanel } = usePublicUi();
  // The popup unmounts when closed, so the form starts fresh on every open.
  return (
    <Dialog open={panel === "checkout"} onOpenChange={(o) => !o && closePanel()}>
      <DialogContent className="w-[calc(100%-1.5rem)] max-w-4xl gap-0 overflow-hidden p-0 sm:max-w-4xl">
        <CheckoutForm onClose={closePanel} />
      </DialogContent>
    </Dialog>
  );
}
