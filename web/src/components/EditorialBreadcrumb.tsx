import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export default function EditorialBreadcrumb({
  items,
  currentIsLast = true,
}: {
  items: BreadcrumbItem[];
  currentIsLast?: boolean;
}) {
  return (
    <nav
      aria-label="Đường dẫn trang"
      className="tvcp-breadcrumb text-[14px] text-[var(--muted)]"
    >
      <ol>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          const isCurrent = currentIsLast && isLast;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                className={
                  isLast
                    ? "font-medium text-[var(--fg)] hover:underline"
                    : "hover:text-[var(--accent)] hover:underline"
                }
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
