import { useEffect, useState } from "react";

/** Current time in ms that refreshes every `everyMs` (default 1 min): keeps Date.now() out of render. */
export default function useNow(everyMs = 60_000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), everyMs);
    return () => clearInterval(id);
  }, [everyMs]);
  return now;
}
