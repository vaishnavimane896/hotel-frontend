/** Title with the orange underline accent used on every Services section. */
export default function ServiceHeading({ title, sub, children }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight text-foreground">{title}</h2>
        <div className="mb-1.5 mt-1 h-0.5 w-10 rounded-full bg-primary" />
        {sub && <p className="max-w-xl text-xs text-muted-foreground">{sub}</p>}
      </div>
      {children}
    </div>
  );
}
