import { useState } from "react";

/**
 * useEditableSection — saved data + a draft copy while editing.
 * Cancel throws the draft away, Save validates and commits it.
 */
export default function useEditableSection(initial, validate, source) {
  const [saved, setSaved] = useState(initial);
  const [syncedFrom, setSyncedFrom] = useState(source);
  // when the server copy changes (and nobody is mid-edit), show the fresh values
  if (source !== syncedFrom) {
    setSyncedFrom(source);
    setSaved(initial);
  }
  const [draft, setDraft] = useState(initial);
  const [editing, setEditing] = useState(false);
  const [errors, setErrors] = useState({});

  const data = editing ? draft : saved;

  return {
    saved,
    editing,
    errors,
    start: () => { setDraft(saved); setErrors({}); setEditing(true); },
    cancel: () => { setEditing(false); setErrors({}); },
    /** validates the draft and returns it (or null); call done() once it is stored */
    save: () => {
      const e = validate(draft);
      setErrors(e);
      return Object.keys(e).length ? null : draft;
    },
    done: (values) => { if (values) setSaved(values); setEditing(false); },
    commit: (values) => setSaved((prev) => ({ ...prev, ...values })),
    /** props for <FormField /> / <SelectField /> */
    bind: (name) => ({
      value: data[name] ?? "",
      onChange: (v) => {
        setDraft((d) => ({ ...d, [name]: v }));
        setErrors((er) => (er[name] ? { ...er, [name]: undefined } : er));
      },
      disabled: !editing,
      error: errors[name],
    }),
  };
}
