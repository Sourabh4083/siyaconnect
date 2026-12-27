"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { business } from "@/config/business";
import type { Dict } from "@/content/en";

const waNumber = business.phone.replace(/\D/g, "");

/**
 * Enquiry form with no server: submitting opens WhatsApp to the business number with the details
 * already typed. Nothing is stored or sent anywhere else. The field names in the message are always
 * English; the chosen shop type and problem appear in the language the visitor was reading.
 */
export function EnquiryForm({ labels, problems, defaultProblem = "" }: { labels: Dict["form"]; problems: string[]; defaultProblem?: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const v = { name: get("name"), shopName: get("shopName"), city: get("city"), phone: get("phone"), shopType: get("shopType"), problem: get("problem"), message: get("message") };

    const next: Record<string, string> = {};
    for (const k of ["name", "shopName", "city", "shopType", "problem"] as const) if (!v[k]) next[k] = labels.required;
    const digits = v.phone.replace(/\D/g, "").slice(-10);
    if (digits.length !== 10) next.phone = labels.phoneInvalid;
    setErrors(next);
    if (Object.keys(next).length) {
      const first = e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`);
      first?.focus();
      return;
    }

    const text = [
      "Hi SiyaConnect, I would like a demo.",
      "",
      `Name: ${v.name}`,
      `Shop: ${v.shopName}`,
      `City: ${v.city}`,
      `Shop type: ${v.shopType}`,
      `Phone: ${digits}`,
      `Main problem: ${v.problem}`,
      v.message ? `Note: ${v.message}` : "",
    ]
      .filter((line, i) => i < 2 || line)
      .join("\n");
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  const field = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`enq-${name}`} className="label">{label}</label>
      <input id={`enq-${name}`} name={name} className="input" aria-invalid={errors[name] ? true : undefined} aria-describedby={errors[name] ? `enq-${name}-err` : undefined} {...props} />
      {errors[name] ? <p id={`enq-${name}-err`} className="mt-1 text-sm text-red-700">{errors[name]}</p> : null}
    </div>
  );

  const select = (name: string, label: string, options: { value: string; text: string }[], defaultValue = "") => (
    <div>
      <label htmlFor={`enq-${name}`} className="label">{label}</label>
      <select id={`enq-${name}`} name={name} defaultValue={defaultValue} className="input" aria-invalid={errors[name] ? true : undefined} aria-describedby={errors[name] ? `enq-${name}-err` : undefined}>
        <option value="">{labels.choose}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.text}</option>
        ))}
      </select>
      {errors[name] ? <p id={`enq-${name}-err`} className="mt-1 text-sm text-red-700">{errors[name]}</p> : null}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      {field("name", labels.name, { autoComplete: "name" })}
      {field("shopName", labels.shopName, { autoComplete: "organization" })}
      {field("city", labels.city, { autoComplete: "address-level2" })}
      {field("phone", labels.phone, { type: "tel", inputMode: "tel", autoComplete: "tel" })}
      {select("shopType", labels.shopType, labels.shopTypes.map((s) => ({ value: s, text: s })))}
      {select("problem", labels.problem, [...problems, labels.problemOther].map((p) => ({ value: p, text: p })), defaultProblem)}
      <div className="sm:col-span-2">
        <label htmlFor="enq-message" className="label">{labels.message}</label>
        <textarea id="enq-message" name="message" rows={3} className="input" />
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className="btn-whatsapp btn-lg w-full sm:w-auto">
          <MessageCircle className="h-5 w-5" aria-hidden /> {labels.submit}
        </button>
        <p className="mt-3 text-sm text-slate-500">{labels.note}</p>
      </div>
    </form>
  );
}
