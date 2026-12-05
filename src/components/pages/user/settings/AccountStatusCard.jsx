import { CircleCheck, CircleDashed, ClipboardList } from "lucide-react";
import SectionCard from "@/components/pages/user/shared/SectionCard";
import { useAccountStore } from "@/context/user/userAccountStore";

function Status({ ok, yes, no }) {
  const Icon = ok ? CircleCheck : CircleDashed;
  return <span className={`flex items-center gap-1.5 font-semibold ${ok ? "text-emerald-600" : "text-amber-600"}`}><Icon className="size-4" />{ok ? yes : no}</span>;
}

export default function AccountStatusCard() {
  const p = useAccountStore((s) => s.profile);
  const rows = [
    ["Account Type", <span key="t" className="font-bold text-foreground">{p.accountType}</span>],
    ["Member Since", <span key="m" className="font-bold text-foreground">{p.memberSince}</span>],
    ["Email Verification", <Status key="e" ok={p.emailVerified} yes="Verified" no="Not verified" />],
    ["Phone Verification", <Status key="p" ok={p.phoneVerified} yes="Verified" no="Pending" />],
    ["Account Status", <Status key="a" ok yes="Active" />],
  ];
  const allGood = p.emailVerified && p.phoneVerified;
  return (
    <SectionCard icon={ClipboardList} title="Account Status" description={allGood ? "Your account is active and verified." : "Your account is active. Finish verification to unlock all alerts."}>
      <dl className="space-y-3 text-[13px]">
        {rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-2 items-center gap-3"><dt className="text-slate-600">{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
    </SectionCard>
  );
}
