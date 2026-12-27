import type { ReactNode } from "react";
import { Check, MessageCircle, Megaphone, PhoneCall, Search } from "lucide-react";
import type { ScreenKey } from "@/content/en";

/**
 * Product screens drawn in code with sample data, until real screenshots exist.
 * To use a real screenshot instead, replace the body of a screen with an <Image>.
 * The screens show the app as it is (in English) in both site languages.
 */

function Frame({ title, sampleLabel, children }: { title: string; sampleLabel: string; children: ReactNode }) {
  return (
    <figure className="overflow-hidden rounded border-2 border-ink bg-white text-ink">
      <div className="flex items-center gap-3 border-b-2 border-ink bg-pink px-4 py-2.5">
        <span className="truncate text-base font-bold">{title}</span>
        <span className="ml-auto shrink-0 text-[13px]">{sampleLabel}</span>
      </div>
      <div className="p-4 text-[15px] leading-5 text-slate-700 sm:p-5">{children}</div>
    </figure>
  );
}

function Stat({ label, value, tone = "slate" }: { label: string; value: string; tone?: "slate" | "blue" | "green" }) {
  const color = tone === "blue" ? "text-brand-700" : tone === "green" ? "text-wa-700" : "text-slate-900";
  return (
    <div className="rounded-xl border border-slate-200 px-3 py-2.5">
      <p className="text-[13px] text-slate-500">{label}</p>
      <p className={`mt-0.5 text-base font-semibold tabular-nums ${color}`}>{value}</p>
    </div>
  );
}

function Pill({ children, tone = "slate" }: { children: ReactNode; tone?: "slate" | "blue" | "green" | "amber" | "red" }) {
  const tones = {
    slate: "bg-slate-100 text-slate-700",
    blue: "bg-brand-50 text-brand-700",
    green: "bg-wa-50 text-wa-700",
    amber: "bg-amber-50 text-amber-800",
    red: "bg-red-50 text-red-700",
  };
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[13px] font-medium ${tones[tone]}`}>{children}</span>;
}

function CampaignsScreen() {
  const rows = [
    ["Hair patch offer", "96", "31", "₹1,84,500", "₹22,000"],
    ["Wig servicing", "42", "19", "₹38,000", "₹6,500"],
    ["Bridal makeup", "35", "9", "₹54,000", "₹9,000"],
    ["WhatsApp (no ad)", "27", "11", "₹21,400", "–"],
    ["Walk-in", "–", "23", "₹46,200", "–"],
  ];
  return (
    <>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Leads this month" value="200" />
        <Stat label="Visited and billed" value="93" tone="blue" />
        <Stat label="Billed amount" value="₹3,44,100" tone="green" />
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[26rem] text-left">
          <thead className="text-[13px] text-slate-500">
            <tr>
              <th className="pb-2 font-medium">Campaign / source</th>
              <th className="pb-2 text-right font-medium">Leads</th>
              <th className="pb-2 text-right font-medium">Visited</th>
              <th className="pb-2 text-right font-medium">Billed</th>
              <th className="pb-2 text-right font-medium">Ad spend</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 tabular-nums">
            {rows.map((r, i) => (
              <tr key={r[0]}>
                <td className="py-2 font-medium text-slate-900">
                  <span className="inline-flex items-center gap-1.5">
                    {i < 3 ? <Megaphone className="h-3.5 w-3.5 text-brand-600" aria-hidden /> : null}
                    {r[0]}
                  </span>
                </td>
                <td className="py-2 text-right">{r[1]}</td>
                <td className="py-2 text-right">{r[2]}</td>
                <td className="py-2 text-right font-semibold text-wa-700">{r[3]}</td>
                <td className="py-2 text-right text-slate-500">{r[4]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function InboxScreen() {
  const chats = [
    ["Rahul S.", "What is the price?", "2m", true],
    ["Priya M.", "Can I come at 5?", "18m", false],
    ["Amit K.", "Thank you", "1h", false],
    ["Neha V.", "Is servicing included?", "3h", false],
  ] as const;
  return (
    <div className="grid gap-4 sm:grid-cols-[11rem_1fr]">
      <ul className="hidden space-y-1 sm:block">
        {chats.map(([name, last, time, active]) => (
          <li key={name} className={`rounded-lg px-2.5 py-2 ${active ? "bg-brand-50" : ""}`}>
            <p className="flex justify-between gap-2">
              <span className="font-medium text-slate-900">{name}</span>
              <span className="text-[13px] text-slate-400">{time}</span>
            </p>
            <p className="truncate text-[14px] text-slate-500">{last}</p>
          </li>
        ))}
      </ul>
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
          <p className="font-semibold text-slate-900">Rahul S. · 98••• ••210</p>
          <Pill tone="blue">
            <Megaphone className="h-3 w-3" aria-hidden /> From ad: Hair patch offer
          </Pill>
        </div>
        <div className="mt-3 space-y-2">
          <p className="max-w-[85%] rounded-xl rounded-tl-sm bg-slate-100 px-3 py-2">Hi, I saw your hair patch ad. What is the price?</p>
          <p className="ml-auto max-w-[85%] rounded-xl rounded-tr-sm bg-wa-100 px-3 py-2 text-slate-800">
            Hello Rahul. It starts at ₹6,500 with fitting. Would you like to visit for a free trial?
          </p>
          <p className="max-w-[85%] rounded-xl rounded-tl-sm bg-slate-100 px-3 py-2">Yes, Saturday evening.</p>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-slate-400">Type a message</span>
          <span className="rounded-lg bg-wa-600 px-3 py-2 font-medium text-white">Send</span>
        </div>
      </div>
    </div>
  );
}

function CallsScreen() {
  const tabs = [
    ["To call today", "8", true],
    ["Coming", "5", false],
    ["Call later", "12", false],
    ["Servicing due", "6", false],
  ] as const;
  const rows = [
    ["Rahul S.", "Ad: Hair patch offer", "Coming Sat 6 PM", "green"],
    ["Sunita D.", "JustDial", "Call back today", "amber"],
    ["Vikram P.", "Ad: Wig servicing", "No answer · 2nd try", "slate"],
    ["Anjali R.", "Servicing due · bought 26 days ago", "Send reminder", "blue"],
  ] as const;
  return (
    <>
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {tabs.map(([label, n, active]) => (
          <span
            key={label}
            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[14px] font-medium ${active ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600"}`}
          >
            {label} · {n}
          </span>
        ))}
      </div>
      <ul className="mt-3 divide-y divide-slate-100">
        {rows.map(([name, source, status, tone]) => (
          <li key={name} className="flex items-center gap-3 py-2.5">
            <div className="min-w-0 flex-1">
              <p className="font-medium text-slate-900">{name}</p>
              <p className="truncate text-[14px] text-slate-500">{source}</p>
            </div>
            <Pill tone={tone}>{status}</Pill>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700" aria-hidden>
              <PhoneCall className="h-3.5 w-3.5" />
            </span>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-wa-50 text-wa-700" aria-hidden>
              <MessageCircle className="h-3.5 w-3.5" />
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

function BillScreen() {
  const items = [
    ["Hair patch (French lace)", "1", "₹8,500"],
    ["Fitting and styling", "1", "₹1,200"],
    ["Patch shampoo 200 ml", "2", "₹700"],
  ];
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-semibold text-slate-900">Rahul S. · 98••• ••210</p>
        <Pill tone="green">
          <Check className="h-3 w-3" aria-hidden /> Came from ad: Hair patch offer
        </Pill>
      </div>
      <table className="mt-3 w-full text-left">
        <thead className="text-[13px] text-slate-500">
          <tr>
            <th className="pb-2 font-medium">Item</th>
            <th className="pb-2 text-right font-medium">Qty</th>
            <th className="pb-2 text-right font-medium">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 tabular-nums">
          {items.map((r) => (
            <tr key={r[0]}>
              <td className="py-2 text-slate-900">{r[0]}</td>
              <td className="py-2 text-right">{r[1]}</td>
              <td className="py-2 text-right">{r[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <dl className="mt-2 space-y-1 border-t border-slate-200 pt-3 tabular-nums">
        <div className="flex justify-between"><dt>Discount</dt><dd>− ₹400</dd></div>
        <div className="flex justify-between text-base font-semibold text-slate-900"><dt>Total</dt><dd>₹10,000</dd></div>
      </dl>
      <div className="mt-3 grid grid-cols-3 gap-2 tabular-nums">
        <Stat label="UPI" value="₹6,000" />
        <Stat label="Cash" value="₹2,000" />
        <Stat label="Pay later" value="₹2,000" tone="blue" />
      </div>
      <div className="mt-3 flex gap-2">
        <span className="flex-1 rounded-lg bg-brand-600 px-3 py-2 text-center font-medium text-white">Save bill</span>
        <span className="flex-1 rounded-lg bg-wa-600 px-3 py-2 text-center font-medium text-white">Send on WhatsApp</span>
      </div>
    </>
  );
}

function StockScreen() {
  const rows = [
    ["Hair patch (French lace)", "HP-014", "2", "5", "Low"],
    ["Patch glue 30 ml", "GL-003", "0", "10", "Out"],
    ["Keratin shampoo 250 ml", "SH-021", "3", "6", "Low"],
    ["Hair colour, natural black", "HC-008", "4", "8", "Low"],
  ];
  return (
    <>
      <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-slate-400">
        <Search className="h-4 w-4" aria-hidden /> Search or scan a barcode
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        <Stat label="Products" value="186" />
        <Stat label="Low stock" value="9" tone="blue" />
        <Stat label="Out of stock" value="2" />
      </div>
      <table className="mt-4 w-full text-left">
        <thead className="text-[13px] text-slate-500">
          <tr>
            <th className="pb-2 font-medium">Product</th>
            <th className="pb-2 text-right font-medium">In stock</th>
            <th className="pb-2 text-right font-medium">Limit</th>
            <th className="pb-2 text-right font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 tabular-nums">
          {rows.map((r) => (
            <tr key={r[1]}>
              <td className="py-2">
                <span className="font-medium text-slate-900">{r[0]}</span>
                <span className="block text-[13px] text-slate-400">{r[1]}</span>
              </td>
              <td className="py-2 text-right font-semibold text-slate-900">{r[2]}</td>
              <td className="py-2 text-right text-slate-500">{r[3]}</td>
              <td className="py-2 text-right">
                <Pill tone={r[4] === "Out" ? "red" : "amber"}>{r[4] === "Out" ? "Out of stock" : "Low"}</Pill>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function AttendanceScreen() {
  const staff: [string, string, string][] = [
    ["Sunil", "PPPPPPHPPPPPAP", "₹14,200"],
    ["Meena", "PPPHPPPPPPDPPP", "₹11,750"],
    ["Arjun", "PPPPPAHPPPPPPP", "₹12,400"],
    ["Kavita", "PHPPPPPPPPPPPD", "₹10,900"],
  ];
  const style: Record<string, string> = {
    P: "bg-wa-50 text-wa-700",
    H: "bg-brand-50 text-brand-700",
    A: "bg-red-50 text-red-700",
    D: "bg-amber-50 text-amber-800",
  };
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-semibold text-slate-900">December · first 14 days</p>
        <span className="rounded-lg bg-brand-600 px-3 py-1.5 text-[14px] font-medium text-white">All present</span>
      </div>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[27rem] text-left">
          <tbody className="divide-y divide-slate-100">
            {staff.map(([name, days, pay]) => (
              <tr key={name}>
                <td className="py-2 pr-3 font-medium text-slate-900">{name}</td>
                <td className="py-2">
                  <span className="flex gap-1">
                    {days.split("").map((d, i) => (
                      <i key={i} className={`grid h-5 w-5 place-items-center rounded text-[10px] font-semibold not-italic ${style[d]}`}>
                        {d === "D" ? "½" : d}
                      </i>
                    ))}
                  </span>
                </td>
                <td className="py-2 pl-3 text-right font-semibold tabular-nums text-slate-900">{pay}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 flex flex-wrap gap-2">
        <Pill tone="green">P Present</Pill>
        <Pill tone="blue">H Holiday</Pill>
        <Pill tone="red">A Absent</Pill>
        <Pill tone="amber">½ Half day</Pill>
        <span className="ml-auto text-[13px] text-slate-500">Salary so far →</span>
      </p>
    </>
  );
}

function ProfitScreen() {
  const bars = [
    ["Sales", "₹4,12,600", "w-full", "bg-brand-600"],
    ["Stock cost", "₹1,58,300", "w-[38%]", "bg-slate-300"],
    ["Shop expenses", "₹46,900", "w-[11%]", "bg-slate-300"],
    ["Staff pay", "₹72,000", "w-[17%]", "bg-slate-300"],
  ];
  return (
    <>
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {["Today", "7 days", "30 days", "This month"].map((t, i) => (
          <span key={t} className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[14px] font-medium ${i === 3 ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600"}`}>
            {t}
          </span>
        ))}
      </div>
      <ul className="mt-4 space-y-2.5">
        {bars.map(([label, value, width, color]) => (
          <li key={label}>
            <p className="flex justify-between">
              <span>{label}</span>
              <span className="font-medium tabular-nums text-slate-900">{value}</span>
            </p>
            <span className="mt-1 block h-2 rounded-full bg-slate-100">
              <span className={`block h-2 rounded-full ${width} ${color}`} />
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-4 grid grid-cols-3 gap-2">
        <Stat label="Profit" value="₹1,35,400" tone="green" />
        <Stat label="In Cash" value="₹38,200" />
        <Stat label="In Bank" value="₹2,14,650" />
      </div>
    </>
  );
}

const screens: Record<ScreenKey, { title: string; body: () => ReactNode }> = {
  campaigns: { title: "SiyaConnect · Campaigns", body: CampaignsScreen },
  inbox: { title: "SiyaConnect · Inbox", body: InboxScreen },
  calls: { title: "SiyaConnect · Calls", body: CallsScreen },
  bill: { title: "SiyaConnect · New bill", body: BillScreen },
  stock: { title: "SiyaConnect · Stock", body: StockScreen },
  attendance: { title: "SiyaConnect · Attendance", body: AttendanceScreen },
  profit: { title: "SiyaConnect · Reports", body: ProfitScreen },
};

export const screenKeys = Object.keys(screens) as ScreenKey[];

export function ProductScreen({ name, sampleLabel }: { name: ScreenKey; sampleLabel: string }) {
  const s = screens[name];
  const Body = s.body;
  return (
    <Frame title={s.title} sampleLabel={sampleLabel}>
      <Body />
    </Frame>
  );
}
