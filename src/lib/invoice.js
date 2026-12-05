import { fmtDateTime } from "@/data/user/userPaymentsData";
import { inr } from "@/data/user/userDashboardData";

/** Builds a plain-text invoice and downloads it. Replace with a server PDF when the API exists. */
export function downloadInvoice(txn, customerName = "Customer") {
  const { date, time } = fmtDateTime(txn.at);
  const lines = [
    "DineFlow Bistro — Invoice",
    "=========================",
    `Invoice no : #${txn.id}`,
    `Date       : ${date}, ${time}`,
    `Customer   : ${customerName}`,
    `Items      : ${txn.item}${txn.more ? ` + ${txn.more} more` : ""}`,
    `Paid with  : ${txn.method}`,
    `Status     : ${txn.status}`,
    "-------------------------",
    `Total      : ${inr(txn.amount)}`,
    "",
    "Thank you for dining with us.",
  ];
  const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/plain" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `invoice-${txn.id}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
