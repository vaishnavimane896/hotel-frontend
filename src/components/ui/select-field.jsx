import { Children, Fragment, isValidElement } from "react";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/**
 * shadcn Select with a flat, option-style API.
 * <SelectField value onChange={(e) => e.target.value}>
 *   <SelectFieldOption value="a">A</SelectFieldOption>
 * </SelectField>
 * onChange receives a native-like event ({ target: { value, name } }) so existing
 * handlers keep working. Plain <option> children are supported too.
 */
function SelectFieldOption() {
  return null; // descriptor only — rendered by SelectField
}

function collect(children, out = []) {
  Children.forEach(children, (child) => {
    if (!isValidElement(child)) return;
    if (child.type === Fragment) return collect(child.props.children, out);
    const { value, children: label, disabled } = child.props;
    const text = Children.toArray(label).join("");
    out.push({
      value: String(value ?? text),
      label: label ?? text,
      disabled: !!disabled,
    });
  });
  return out;
}

/** shadcn size variants win by specificity, so map plain `h-*` onto the size slot. */
const fixHeight = (cls = "") => cls.replace(/(^|\s)h-(\S+)/g, "$1data-[size=default]:h-$2");

function SelectField({
  value,
  defaultValue,
  onChange,
  onBlur,
  name,
  id,
  disabled,
  required,
  placeholder,
  className,
  wrapperClassName,
  children,
  size = "default",
  "aria-label": ariaLabel,
  "aria-invalid": ariaInvalid,
}) {
  const items = collect(children);
  const controlled = value !== undefined;

  const handle = (v) => {
    if (v == null) return;
    onChange?.({ target: { value: v, name }, currentTarget: { value: v, name } });
  };

  return (
    <div className={cn("relative w-full", wrapperClassName)} data-slot="select-field">
      <Select
        items={items}
        {...(controlled
          ? { value: value === null || value === "" ? null : String(value) }
          : { defaultValue: defaultValue !== undefined ? String(defaultValue) : undefined })}
        onValueChange={handle}
        name={name}
        disabled={disabled}
        required={required}
      >
        <SelectTrigger
          id={id}
          size={size}
          aria-label={ariaLabel}
          aria-invalid={ariaInvalid}
          onBlur={onBlur}
          className={cn("w-full", fixHeight(className))}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {items.map((o) => (
            <SelectItem key={o.value} value={o.value} disabled={o.disabled}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export { SelectField, SelectFieldOption };
