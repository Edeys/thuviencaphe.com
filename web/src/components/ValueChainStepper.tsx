import Link from "next/link";
import { PILLARS } from "@/data/pillars";

export default function ValueChainStepper({
  activeSlug,
}: {
  activeSlug?: string;
}) {
  return (
    <div className="border-b" style={{ borderColor: "var(--line)" }}>
      <nav
        aria-label="6 chặng chuỗi giá trị"
        className="tvcp-stepper-scroll mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none]"
      >
        {PILLARS.map((pillar, idx) => {
          const isActive = pillar.slug === activeSlug;
          return (
            <div
              key={pillar.slug}
              className="flex shrink-0 snap-start items-center gap-2"
            >
              <Link
                href={`/chuyen-muc/${pillar.slug}/`}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[13.5px] font-semibold transition-colors"
                    : "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[13.5px] font-medium transition-colors hover:bg-[var(--surface)] hover:text-[var(--accent)]"
                }
                style={
                  isActive
                    ? { background: "var(--forest)", color: "#ffffff" }
                    : { color: "var(--fg)" }
                }
              >
                <span
                  className="text-[12px] font-bold tabular-nums"
                  style={{
                    color: isActive ? "var(--on-forest-muted)" : "var(--accent)",
                  }}
                >
                  {pillar.stage}
                </span>
                <span>{pillar.shortName}</span>
              </Link>
              {idx < PILLARS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="text-[12px]"
                  style={{ color: "var(--line)" }}
                >
                  →
                </span>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
}
