/** Section title with the orange accent bar used at the top of every profile tab. */
export default function TabHeading({ title, subtitle, action }) {
  return (
    <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
      <div className="border-l-[3px] border-primary pl-3">
        <h2 className="text-xl font-extrabold leading-tight tracking-tight text-foreground">{title}</h2>
        {subtitle ? <p className="text-sm text-muted-foreground">{subtitle}</p> : null}
      </div>
      {action}
    </div>
  );
}
