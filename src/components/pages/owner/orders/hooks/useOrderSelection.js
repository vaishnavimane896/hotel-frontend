import { NEXT_STATUS } from "@/lib/orderUtils";

export default function useOrderSelection({ checked, orders, pagedOrders, setChecked }) {
  const pageIds = pagedOrders.map((o) => o.id);
  const allChecked = pageIds.length > 0 && pageIds.every((id) => checked.includes(id));
  const someChecked = pageIds.some((id) => checked.includes(id)) && !allChecked;
  const toggleAll = () => setChecked((c) => (allChecked ? c.filter((id) => !pageIds.includes(id)) : Array.from(new Set([...c, ...pageIds]))));
  const toggleOne = (id) => setChecked((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
  const checkedOrders = orders.filter((o) => checked.includes(o.id));
  const bulkAdvanceable = checkedOrders.filter((o) => NEXT_STATUS[o.status]);

  return {
    allChecked,
    someChecked,
    toggleAll,
    toggleOne,
    checkedOrders,
    bulkAdvanceable,
  };
}
