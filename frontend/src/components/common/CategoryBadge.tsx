import { NoticeCategory } from "@/types";

interface CategoryBadgeProps {
  category: NoticeCategory;
}

export default function CategoryBadge({ category }: CategoryBadgeProps) {
  const styles = {
    comunicado: "bg-[#1B2A4A]/10 text-[#1B2A4A]",
    urgente: "bg-[#C0281C]/10 text-[#C0281C]",
    informativo: "bg-[#C9A227]/10 text-[#8B6E0B]",
  };
  const labels = {
    comunicado: "Comunicado",
    urgente: "Urgente",
    informativo: "Informativo",
  };

  return (
    <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-sm font-mono ${styles[category]}`}>
      {labels[category]}
    </span>
  );
}
