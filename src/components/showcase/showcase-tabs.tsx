"use client";

import { useId, useState, type ReactNode } from "react";

export type ShowcaseTab = { key: string; label: string; caption: string; screen: ReactNode };

/** "See it in action": a row of tabs that switches between product screens. */
export function ShowcaseTabs({ tabs }: { tabs: ShowcaseTab[] }) {
  const [active, setActive] = useState(0);
  const id = useId();

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-orientation="horizontal" onKeyDown={onKeyDown} className="flex gap-2 overflow-x-auto pb-2">
        {tabs.map((t, i) => (
          <button
            key={t.key}
            id={`${id}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`whitespace-nowrap rounded px-4 py-2.5 text-base font-bold transition-colors ${
              i === active ? "bg-brand-600 text-white" : "bg-white text-ink hover:text-brand-700"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.key} id={`${id}-panel-${i}`} role="tabpanel" aria-labelledby={`${id}-tab-${i}`} hidden={i !== active} className="mt-6 max-w-3xl">
          <p className="mb-4 text-lg">{t.caption}</p>
          {t.screen}
        </div>
      ))}
    </div>
  );
}
