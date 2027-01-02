import Link from "next/link";
import { PILLARS } from "@/data/pillars";
import { getTopicNavLabel } from "@/lib/editorial";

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
          Chủ đề
        </span>
        <span
          aria-hidden="true"
          className="hidden h-3.5 w-px shrink-0 lg:inline-block"
          style={{ background: "var(--line)" }}
        />

        <nav
          aria-label="Chủ đề cà phê"
          className="tvcp-stepper-scroll flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto py-2.5 [scrollbar-width:none]"
        >
          {PILLARS.map((pillar) => {
            const isActive = pillar.slug === activeSlug;
            const label = getTopicNavLabel(pillar.slug, pillar.shortName);
            return (
              <Link
                key={pillar.slug}
                href={`/chuyen-muc/${pillar.slug}/`}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "inline-flex shrink-0 snap-start items-center whitespace-nowrap rounded-full px-3 py-1 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                    : "inline-flex shrink-0 snap-start items-center whitespace-nowrap rounded-full px-3 py-1 text-[13px] font-medium transition-colors hover:bg-[var(--surface)] hover:text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                }
                style={
                  isActive
                    ? { background: "var(--forest)", color: "#ffffff" }
                    : { color: "var(--fg)" }
                }
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {!hideIndexLink && (
          <Link
            href="/kien-thuc/"
            className="ml-auto hidden shrink-0 items-center whitespace-nowrap font-heading text-[12.5px] font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:inline-flex"
          >
            {totalArticles
              ? `Khám phá ${totalArticles} bài →`
              : "Khám phá bài viết →"}
          </Link>
        )}
      </div>
    </div>
  );
}
