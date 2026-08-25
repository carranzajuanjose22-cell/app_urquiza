import { useState } from "react";
import { User } from "@/types";
import { NOTICES } from "@/data/mockData";
import CategoryBadge from "@/components/common/CategoryBadge";

interface BulletinBoardProps {
  user: User;
}

export default function BulletinBoard({ user }: BulletinBoardProps) {
  const [expanded, setExpanded] = useState<number | null>(1);

  return (
    <div className="px-4 py-5 space-y-0">
      {/* Greeting */}
      <div className="mb-5">
        <p className="text-[11px] font-mono text-[#9CA3AF] uppercase tracking-wider">Bienvenido/a,</p>
        <h2 className="text-[20px] font-bold text-[#1B2A4A]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          {user.name}
        </h2>
      </div>

      {/* Gold divider */}
      <div className="h-px bg-[#C9A227]/30 mb-5" />

      <p className="text-[11px] font-mono text-[#9CA3AF] uppercase tracking-wider mb-3">
        {NOTICES.length} comunicaciones recientes
      </p>

      <div className="space-y-3">
        {NOTICES.map((notice) => (
          <div
            key={notice.id}
            className={`bg-white border rounded-sm overflow-hidden transition-shadow ${
              notice.category === "urgente"
                ? "border-l-4 border-l-[#C0281C] border-[#E2E6EC]"
                : notice.category === "informativo"
                ? "border-l-4 border-l-[#C9A227] border-[#E2E6EC]"
                : "border-l-4 border-l-[#1B2A4A] border-[#E2E6EC]"
            } ${expanded === notice.id ? "shadow-sm" : ""}`}
          >
            <button
              className="w-full text-left px-4 py-3.5"
              onClick={() => setExpanded(expanded === notice.id ? null : notice.id)}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <CategoryBadge category={notice.category} />
                    <span className="text-[10px] font-mono text-[#9CA3AF]">{notice.date}</span>
                  </div>
                  <h3
                    className="text-[14px] font-semibold text-[#1B2A4A] leading-snug"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {notice.title}
                  </h3>
                  <p className="text-[11px] text-[#6B7280] mt-0.5 font-mono">
                    {notice.author} · {notice.authorRole}
                  </p>
                </div>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#9CA3AF"
                  strokeWidth="2"
                  className={`shrink-0 mt-1 transition-transform ${
                    expanded === notice.id ? "rotate-180" : ""
                  }`}
                >
                  <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </button>

            {expanded === notice.id && (
              <div className="px-4 pb-4 border-t border-[#E2E6EC]">
                <p className="text-[13px] text-[#374151] leading-relaxed mt-3 font-body">
                  {notice.body}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="pb-6" />
    </div>
  );
}
