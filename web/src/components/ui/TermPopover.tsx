"use client";

import Link from "next/link";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { GLOSSARY_MAP } from "@/data/glossary";

export default function TermPopover({
  id,
  children,
}: {
  id: string;
  children?: React.ReactNode;
}) {
  const panelId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLSpanElement>(null);
  const term = Object.hasOwn(GLOSSARY_MAP, id) ? GLOSSARY_MAP[id] : undefined;
  const [open, setOpen] = useState(false);

  useLayoutEffect(() => {
    if (!open || !term) return;
    if (typeof window !== "undefined" && window.CSS?.supports?.("position-area", "block-end")) {
      return;
    }
    place();
    const events = new AbortController();
    const options = { passive: true, signal: events.signal };
    window.addEventListener("resize", place, options);
    window.addEventListener("scroll", place, { ...options, capture: true });
    window.visualViewport?.addEventListener("resize", place, options);
    window.visualViewport?.addEventListener("scroll", place, options);
    return () => events.abort();
  }, [open, term]);

  if (!term) return <>{children ?? id}</>;

  function place() {
    const anchor = trigger.current?.getBoundingClientRect();
    const box = panel.current;
    if (!anchor || !box) return;
    const viewport = window.visualViewport;
    const left = (viewport?.offsetLeft ?? 0) + 12;
    const top = (viewport?.offsetTop ?? 0) + 12;
    const right =
      left + (viewport?.width ?? document.documentElement.clientWidth) - 24;
    const bottom = top + (viewport?.height ?? window.innerHeight) - 24;
    box.style.inset = "auto";
    box.style.margin = "0";
    box.style.maxWidth = `${right - left}px`;
    box.style.maxHeight = `${bottom - top}px`;
    const x = anchor.left + (anchor.width - box.offsetWidth) / 2;
    const below = anchor.bottom + 10;
    const y =
      below + box.offsetHeight <= bottom
        ? below
        : anchor.top - box.offsetHeight - 10;
    box.style.left = `${Math.max(left, Math.min(x, right - box.offsetWidth))}px`;
    box.style.top = `${Math.max(top, Math.min(y, bottom - box.offsetHeight))}px`;
  }

  return (
    <>
      <button
        ref={trigger}
        type="button"
        popoverTarget={panelId}
        aria-expanded={open}
        className="cursor-pointer text-left text-[var(--accent)] underline decoration-dotted decoration-1 underline-offset-4 [text-decoration-color:color-mix(in_srgb,var(--accent)_60%,transparent)] transition-colors hover:text-[var(--accent-hover)] hover:[text-decoration-color:var(--accent-hover)]"
      >
        {children ?? term.term}
      </button>
      <span
        id={panelId}
        popover="auto"
        role="dialog"
        data-no-prose=""
        aria-label={term.term}
        ref={panel}
        onToggle={(event) => setOpen(event.newState === "open")}
        style={{ borderColor: "var(--line)" }}
        className="tvcp-popover fixed w-88 overflow-y-auto overscroll-contain rounded-2xl border bg-[var(--card)] p-5 text-left font-sans text-[14px] leading-relaxed font-normal text-[var(--fg)] shadow-[var(--shadow-lg)] [overflow-wrap:anywhere]"
      >
        <button
          type="button"
          aria-label="Đóng giải thích"
          popoverTarget={panelId}
          popoverTargetAction="hide"
          className="float-right -mt-1 -mr-1 grid size-9 cursor-pointer place-items-center rounded-full hover:bg-[var(--surface)]"
        >
          <X size={16} />
        </button>
        <strong className="block font-display text-[17px] font-semibold leading-snug text-[var(--fg)]">
          {term.term}
        </strong>
        <span className="block text-[13px] text-[var(--muted)]" lang="en">
          {term.en}
        </span>
        {term.formula && (
          <span className="mt-3 block rounded-lg bg-[var(--surface)] px-3 py-2 font-mono text-[13px] text-[var(--fg)]">
            {term.formula}
          </span>
        )}
        <span className="mt-3 block text-[14.5px] leading-relaxed">{term.short}</span>
        <Link
          href={"/tu-dien/#" + id}
          onClick={() => panel.current?.hidePopover()}
          className="mt-4 flex items-center justify-between border-t pt-3 text-[14px] font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)]"
          style={{ borderColor: "var(--line)" }}
        >
          Xem trong từ điển →
        </Link>
      </span>
    </>
  );
}
