import { Coins, Globe, Percent, FileText } from "lucide-react";

export const navTabs = [
  { id: "currency", label: "Currency Standard", icon: Coins },
  { id: "regional", label: "Regional & Time", icon: Globe },
  { id: "tax", label: "GST & Tax Compliance", icon: Percent },
  { id: "invoice", label: "Receipt & Thermal Slips", icon: FileText },
];

export const DEFAULT_VALUES = {
  symbol: "₹",
  position: "before",
  decimals: "2",
  country: "in",
  language: "en",
  timezone: "asia_kolkata",
  dateFormat: "ddmmyyyy",
  timeFormat: "12",
  enableTax: true,
  taxName: "GST",
  taxNumber: "",
  defaultTaxRate: "",
  taxMode: "exclusive",
  splitTax: "",
  invoicePrefix: "INV-",
  numberFormat: "padded",
  startNumber: "1",
  invoiceNotes: "",
  showTaxOnInvoice: true,
  showLogoOnInvoice: true,
};

export function formatMoney(amount, symbol = "₹", position = "before", decimals = "2") {
  const numDecimals = Number(decimals);
  const val = numDecimals === 0 ? Math.round(amount) : amount.toFixed(numDecimals);
  return position === "before" ? `${symbol}${val}` : `${val}${symbol}`;
}
