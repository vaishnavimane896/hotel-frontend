import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useFreeTables } from "@/api/guestApi";

const KEY = "dineflow:dinein-table";
const TTL = 4 * 60 * 60 * 1000; // a scanned table stays "yours" for one sitting

const digits = (v) => String(v || "").replace(/\D/g, "").padStart(2, "0");

function read() {
  try {
    const saved = JSON.parse(window.sessionStorage.getItem(KEY) || "null");
    return saved && Date.now() - saved.at < TTL ? saved.ref : "";
  } catch {
    return "";
  }
}

/**
 * Table QR support. A table's QR opens  /menu?table=T-05 .
 * The reference is kept for the visit (sessionStorage, 4 h) and resolved against the owner's free tables,
 * so ordering from that link is automatically a Dine In order for that exact table.
 */
export function useDineInTable() {
  const [params] = useSearchParams();
  const fromUrl = params.get("table") || "";
  const [ref, setRef] = useState(() => fromUrl || read());
  const [seenUrl, setSeenUrl] = useState(fromUrl);
  if (fromUrl !== seenUrl) {
    setSeenUrl(fromUrl);
    if (fromUrl) setRef(fromUrl);
  }
  const { data, isLoading } = useFreeTables(Boolean(ref));
  const tables = useMemo(() => data || [], [data]);

  useEffect(() => {
    try {
      if (ref) window.sessionStorage.setItem(KEY, JSON.stringify({ ref, at: Date.now() }));
      else window.sessionStorage.removeItem(KEY);
    } catch { /* private mode: the link still works for this page view */ }
  }, [ref]);

  const table = useMemo(() => {
    if (!ref) return null;
    const r = String(ref).trim().toLowerCase();
    return tables.find((t) => [t.id, t.number, t.name].some((v) => String(v || "").toLowerCase() === r)) ||
      tables.find((t) => digits(t.number) === digits(ref)) || null;
  }, [ref, tables]);

  /** `unknown`: a table link was scanned but it is not a free table of this restaurant (yet). */
  return { table, ref, unknown: Boolean(ref) && !isLoading && !table, loading: Boolean(ref) && isLoading, clear: () => setRef("") };
}
