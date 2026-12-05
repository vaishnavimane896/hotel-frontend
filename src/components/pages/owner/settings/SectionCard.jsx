import DesignCard from "@/components/common/DesignCard";

/**
 * SectionCard — numbered settings section (01, 02 …) with a soft peach wash and
 * a small decorative art badge on the right. Thin wrapper over the shared
 * <DesignCard> (shadcn Card + framer-motion) so every page looks identical.
 */
export default function SectionCard({ index, title, desc, art, right, children, className = "", delay = 0 }) {
  return (
    <DesignCard
      index={index || undefined}
      title={title}
      desc={desc}
      art={art}
      right={right}
      minimal
      className={className}
      delay={delay}
    >
      {children}
    </DesignCard>
  );
}
