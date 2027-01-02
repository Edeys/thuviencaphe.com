import Link from "next/link";
import { PILLARS } from "@/data/pillars";

export default function ValueChainStepper({
  activeSlug,
  totalArticles,
  hideIndexLink = false,
}: {
  activeSlug?: string;
  totalArticles?: number;
  hideIndexLink?: boolean;
}) {
  return (
    <div
      className="border-b bg-[var(--bg)]"
      style={{ borderColor: "var(--line)" }}
    >
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4">
        <span className="hidden shrink-0 font-heading text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)] lg:inline">
          Chuỗi 01–06
        </span>
        <span
          aria-hidden="true"
          className="hidden h-3.5 w-px shrink-0 lg:inline-block"
          style={{ background: "var(--line)" }}
        />

        <nav
          aria-label="6 chặng chuỗi giá trị"
          className="tvcp-stepper-scroll flex min-w-0 flex-1 items-center gap-1 overflow-x-auto py-2.5 [scrollbar-width:none]"
        >
          {PILLARS.map((pillar, idx) => {
            const isActive = pillar.slug === activeSlug;
            return (
              <div
                key={pillar.slug}
                className="flex shrink-0 snap-start items-center gap-1"
              >
                <Link
                  href={`/chuyen-muc/${pillar.slug}/`}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                      : "inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-[13px] font-medium transition-colors hover:bg-[var(--surface)] hover:text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  }
                  style={
                    isActive
                      ? { background: "var(--forest)", color: "#ffffff" }
                      : { color: "var(--muted)" }
                  }
                >
                  <span
                    className="text-[11.5px] font-semibold tabular-nums"
                    style={{
                      color: isActive
                        ? "var(--on-forest-muted)"
                        : "var(--forest-ink)",
                    }}
                  >
                    {pillar.stage}
                  </span>
                  <span style={{ color: isActive ? "#ffffff" : "var(--fg)" }}>
                    {pillar.shortName}
                  </span>
                </Link>
                {idx < PILLARS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="select-none px-0.5 text-[11px]"
                    style={{ color: "var(--line)" }}
                  >
                    /
                  </span>
                )}
              </div>
            );
          })}
        </nav>

        {!hideIndexLink && (
          <Link
            href="/kien-thuc/"
            className="ml-auto hidden shrink-0 items-center whitespace-nowrap font-heading text-[12.5px] font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:inline-flex"
          >
            {totalArticles ? `Mục lục ${totalArticles} bài →` : "Mục lục bài viết →"}
          </Link>
        )}
      </div>
    </div>
  );
}
