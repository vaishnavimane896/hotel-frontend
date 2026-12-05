import * as React from "react";

export default function useOrdersClock({ refetch }) {
  const [now, setNow] = React.useState(() => Date.now());

  React.useEffect(() => {
    // refresh every 15s so website orders show up quickly
    const t = setInterval(() => { setNow(Date.now()); refetch(); }, 15000);
    return () => clearInterval(t);
  }, [refetch]);

  return { now, setNow };
}
