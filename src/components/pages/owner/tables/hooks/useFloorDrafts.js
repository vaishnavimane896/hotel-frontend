import * as React from "react";
import { useQueryClient } from "@tanstack/react-query";
import { getErrorMessage } from "@/lib/api";
import { tableKeys } from "@/api/tablesApi";

/** Shows drag/resize edits instantly and saves them to the server shortly after. */
export default function useFloorDrafts({ savePositions, updateDecor }) {
  const queryClient = useQueryClient();

  const [drafts, setDrafts] = React.useState({ tables: {}, decor: {} });
  const draftsRef = React.useRef(drafts);
  const flushTimer = React.useRef(null);
  const queueDraft = React.useCallback((kind, id, patch) => {
    const next = {
      ...draftsRef.current,
      [kind]: { ...draftsRef.current[kind], [id]: { ...draftsRef.current[kind][id], ...patch } },
    };
    draftsRef.current = next;
    setDrafts(next);
    clearTimeout(flushTimer.current);
    flushTimer.current = setTimeout(async () => {
      const sent = draftsRef.current;
      const moved = (map) => Object.entries(map).filter(([, v]) => v.posX !== undefined).map(([id, v]) => ({ id, posX: v.posX, posY: v.posY }));
      const resized = Object.entries(sent.decor).filter(([, v]) => v.width !== undefined);
      try {
        const tablePos = moved(sent.tables);
        const decorPos = moved(sent.decor);
        if (tablePos.length || decorPos.length) await savePositions.mutateAsync({ tables: tablePos, decor: decorPos });
        await Promise.all(resized.map(([id, v]) => updateDecor.mutateAsync({ id, width: v.width, height: v.height })));
        await queryClient.invalidateQueries({ queryKey: tableKeys.all });
      } catch (error) {
        window.alert(getErrorMessage(error));
      }
      // drop only what was saved; newer edits made meanwhile stay
      const cleaned = { tables: { ...draftsRef.current.tables }, decor: { ...draftsRef.current.decor } };
      for (const kind of ["tables", "decor"]) {
        for (const id of Object.keys(sent[kind])) {
          if (draftsRef.current[kind][id] === sent[kind][id]) delete cleaned[kind][id];
        }
      }
      draftsRef.current = cleaned;
      setDrafts(cleaned);
    }, 500);
  }, [savePositions, updateDecor, queryClient]);
  React.useEffect(() => () => clearTimeout(flushTimer.current), []);

  return { drafts, queueDraft };
}
