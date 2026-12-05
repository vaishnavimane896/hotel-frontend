export const STATUS_OPTIONS = [["all", "All Status"], ["published", "Published"], ["draft", "Draft"], ["ended", "Completed"], ["soldout", "Sold out"]];

/** The label shown on the status pill of one event. */
export function stateOf(e) {
  if (e.published === false) return "Draft";
  if (e.ended) return "Ended";
  if (e.state === "soldout") return "Sold out";
  if (e.state === "few") return "Few seats";
  return "Upcoming";
}
