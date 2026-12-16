import Link from "next/link";
import { business } from "@/config/business";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label={`${business.brandName} home`}>
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-sm font-bold text-white">S</span>
      <span className={`text-lg font-semibold tracking-tight ${light ? "text-white" : "text-slate-900"}`}>
        Siya<span className="text-brand-600">Connect</span>
      </span>
    </Link>
  );
}
