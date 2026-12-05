export function VerifyIconCircle({ icon: Icon, className = "" }) {
  return (
    <div
      className={`mx-auto h-16 w-16 rounded-[9999px] flex items-center justify-center ${className}`.trim()}
    >
      <Icon className="h-9 w-9" />
    </div>
  );
}
