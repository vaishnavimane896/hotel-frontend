import DesignCard from "@/components/common/DesignCard";

/** Compact sidebar card — same design, no numbered chip / art. */
export default function SideCard({ title, children }) {
  return (
    <DesignCard title={title} art={null} bodyClassName="!p-5" className="!rounded-3xl">
      <div className="-mt-2">{children}</div>
    </DesignCard>
  );
}
