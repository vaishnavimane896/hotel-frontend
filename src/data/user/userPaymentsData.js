export const SEED_METHODS = [];
export const BANKS = ["HDFC Bank", "ICICI Bank", "State Bank of India", "Axis Bank", "Kotak Mahindra Bank", "Bank of Maharashtra"];
export const TXN_FILTERS = [{ value: "all", label: "All Transactions" }, { value: "Paid", label: "Paid" }, { value: "Refunded", label: "Refunded" }];
export const fmtDateTime = (iso) => { const d = new Date(iso); return { date: d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }), time: d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }) }; };
