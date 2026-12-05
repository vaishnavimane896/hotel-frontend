import { Wallet } from "lucide-react";
import { MotionPage, Stagger, StaggerItem } from "@/components/common/motion";
import PaymentStats from "@/components/pages/user/payments/PaymentStats";
import SavedMethods from "@/components/pages/user/payments/SavedMethods";
import AddMethodCard from "@/components/pages/user/payments/AddMethodCard";
import TransactionHistory from "@/components/pages/user/payments/TransactionHistory";
import PaymentSummary from "@/components/pages/user/payments/PaymentSummary";
import InvoicesPanel from "@/components/pages/user/payments/InvoicesPanel";

const focusAddForm = () => {
  const card = document.getElementById("add-method");
  card?.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(() => document.getElementById("card-number")?.focus({ preventScroll: true }), 350);
};

/** /dashboard/user/payments — methods, add form, history, spend summary and invoices. */
export default function UserPayments() {
  return (
    <MotionPage>
      <Stagger stagger={0.07} className="space-y-4">
        <StaggerItem>
          <h1 className="flex items-center gap-2 text-3xl font-extrabold tracking-tight text-foreground"><Wallet className="size-7 text-primary" aria-hidden="true" />Payments</h1>
          <p className="mt-1 text-sm text-muted-foreground">Manage your payment methods, view transaction history and download invoices.</p>
        </StaggerItem>
        <StaggerItem><PaymentStats /></StaggerItem>
        <StaggerItem>
          <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,400px)]">
            <div className="min-w-0 space-y-4">
              <SavedMethods onAdd={focusAddForm} />
              <TransactionHistory />
            </div>
            <div className="min-w-0 space-y-4">
              <AddMethodCard />
              <PaymentSummary />
              <InvoicesPanel />
            </div>
          </div>
        </StaggerItem>
      </Stagger>
    </MotionPage>
  );
}
