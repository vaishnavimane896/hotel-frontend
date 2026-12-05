import { useRef, useState } from "react";
import PhotoEditorDialog from "@/components/common/PhotoEditorDialog";
import { Input } from "@/components/ui/input";

/**
 * useImagePicker — one reusable "upload -> edit -> apply" flow.
 *
 *   const logo = useImagePicker({ onApply: setLogo, title: "Edit Logo", keepTransparency: true });
 *   <Button onClick={logo.pick}>Change Logo</Button>
 *   {logo.input}      // hidden <input type="file"> (render once)
 *   {logo.dialog}     // crop / zoom / rotate / filter editor (render once)
 *   logo.error        // "Image must be 2MB or smaller." etc.
 *   logo.edit()       // re-open the editor on the last picked file
 *
 * options
 *  - onApply(dataUrl)      called with the edited 512x512 image
 *  - maxMB                 size limit in MB (default 2)
 *  - title / description / applyLabel / keepTransparency   passed to PhotoEditorDialog
 */
export function useImagePicker({ onApply, maxMB = 2, ...dialogProps } = {}) {
  const inputRef = useRef(null);
  const [pending, setPending] = useState(null); // file currently open in the editor
  const [source, setSource] = useState(null);   // last picked file (kept for re-editing)
  const [error, setError] = useState("");

  const pick = () => inputRef.current?.click();

  const onChange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // allow picking the same file again
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file (JPG, PNG, WebP or SVG).");
      return;
    }
    if (file.size > maxMB * 1024 * 1024) {
      setError(`Image must be ${maxMB}MB or smaller.`);
      return;
    }
    setError("");
    setSource(file);
    setPending(file);
  };

  const input = (
    <Input
      ref={inputRef}
      type="file"
      accept="image/png,image/jpeg,image/webp,image/svg+xml"
      onChange={onChange}
      className="hidden"
      tabIndex={-1}
      aria-hidden="true"
    />
  );

  const dialog = (
    <PhotoEditorDialog
      open={!!pending}
      file={pending}
      onClose={() => setPending(null)}
      onApply={(dataUrl) => {
        onApply?.(dataUrl);
        setPending(null);
      }}
      {...dialogProps}
    />
  );

  return { pick, input, dialog, error, edit: () => source && setPending(source), canEdit: !!source };
}

export default useImagePicker;