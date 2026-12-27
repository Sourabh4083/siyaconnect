"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { business } from "@/config/business";
import type { Dict } from "@/content/en";

const waNumber = business.phone.replace(/\D/g, "");

/** Short home-page enquiry: the visitor sees the WhatsApp message being written as they type. Nothing is stored. */
export function HelloForm({ title, labels, text }: { title: string; labels: Dict["form"]; text: Dict["home"]["hello"] }) {
  const [v, setV] = useState({ name: "", shop: "", city: "" });
  const message = text.message
    .replace("{name}", () => v.name.trim() || text.blankName)
    .replace("{shop}", () => v.shop.trim() || text.blankShop)
    .replace("{city}", () => v.city.trim() || text.blankCity);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  const field = (key: keyof typeof v, label: string, autoComplete: string) => (
    <label className="flex flex-[1_1_9.5rem] flex-col gap-1.5 font-semibold">
      {label}
      <input
        required
        pattern=".*\S.*"
        autoComplete={autoComplete}
        value={v[key]}
        onChange={(e) => setV({ ...v, [key]: e.target.value })}
        className="input min-h-13 border-white font-normal text-ink"
      />
    </label>
  );

  return (
    <form onSubmit={onSubmit} className="shell grid items-end gap-x-16 gap-y-12 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <h2 className="h-section">{title}</h2>
        <div className="mt-8 flex flex-wrap gap-4">
          {field("name", labels.name, "name")}
          {field("shop", labels.shopName, "organization")}
          {field("city", labels.city, "address-level2")}
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <p className="break-words rounded-[20px] rounded-br-[4px] bg-wa-200 px-6 py-5 text-xl leading-snug text-ink">{message}</p>
        <button type="submit" className="btn-ink btn-lg">
          <MessageCircle className="h-5 w-5" aria-hidden /> {labels.submit}
        </button>
        <p className="text-sm text-white">{labels.note}</p>
      </div>
    </form>
  );
}
