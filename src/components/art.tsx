import type { ReactNode } from "react";

/** Zigzag edge under a paper bill. `id` must be unique on the page (it names the SVG pattern). */
export function TornEdge({ id }: { id: string }) {
  return (
    <svg aria-hidden="true" width="100%" height="10" className="block text-pink">
      <defs>
        <pattern id={id} width="16" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 0H16L8 10Z" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="10" fill={`url(#${id})`} />
    </svg>
  );
}

/** Strands of hair behind a blue hero. The parent must be `relative`. */
export function HairStrands() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <svg width="100%" height="100%" viewBox="0 0 1280 860" preserveAspectRatio="xMidYMid slice" fill="none" strokeWidth="3" strokeLinecap="round" className="stroke-ink">
        {[0, 9, 18, 27, 36, 45].map((o) => (
          <path
            key={o}
            pathLength="1"
            className="hair-strand"
            d={`M-40 ${760 + o} C 180 ${Math.round(620 + o * 1.6)}, 330 ${930 - o}, 560 ${790 + o} S 760 ${330 + o * 2}, 960 ${Math.round(250 + o * 1.4)} S 1200 ${190 - o}, 1330 ${40 + o * 2}`}
          />
        ))}
      </svg>
    </div>
  );
}

/** A WhatsApp-style message. `mine` is the shop's side. */
export function Bubble({ mine = false, children }: { mine?: boolean; children: ReactNode }) {
  return (
    <p className={`max-w-[88%] rounded-2xl px-4 py-2.5 leading-snug ${mine ? "self-end rounded-br-[3px] bg-wa-200" : "self-start rounded-bl-[3px] bg-slate-100"}`}>
      {children}
    </p>
  );
}

/** The comb drawn on the sample ad. */
export function Comb() {
  return (
    <svg aria-hidden="true" viewBox="0 0 228 116" className="block h-auto w-full stroke-pink" fill="none" strokeWidth="6" strokeLinecap="round">
      <rect x="12" y="14" width="204" height="36" rx="8" className="fill-pink" />
      {Array.from({ length: 15 }, (_, i) => (
        <path key={i} d={`M${22 + i * 13} 52V${104 - (i % 2) * 5}`} />
      ))}
    </svg>
  );
}
