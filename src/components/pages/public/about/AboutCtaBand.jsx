import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import PageContainer from "@/components/common/PageContainer";
import { usePublicUi } from "@/context/public/publicUiStore";
import { PUBLIC_MENU } from "@/data/public/publicNav";

export default function AboutCtaBand() {
  const { openPanel } = usePublicUi();
  return (
    <section className="py-10 sm:py-14" aria-labelledby="cta-title">
      <PageContainer>
        <div className="flex flex-col items-start justify-between gap-5 rounded-3xl bg-primary p-7 text-primary-foreground shadow-lg shadow-primary-900/15 sm:p-10 md:flex-row md:items-center">
          <div className="max-w-md space-y-1.5">
            <h2 id="cta-title" className="text-2xl font-extrabold tracking-tight sm:text-3xl">Table for tonight?</h2>
            <p className="text-sm text-primary-foreground/85">Reserve in a few taps, or order online and we&apos;ll have it ready.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => openPanel("table-booking")} className="h-11 rounded-full bg-card px-6 text-sm font-semibold text-primary hover:bg-white/90">Reserve a table</Button>
            <Button nativeButton={false} render={<Link to={PUBLIC_MENU} />} variant="outline" className="h-11 rounded-full border-white/50 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white/10 hover:text-white">Order online</Button>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
