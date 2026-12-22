import Image from "next/image";
import Link from "next/link";
import { business } from "@/config/business";
import logoMark from "../../public/logo-mark.png";

/** logo-mark.png is the symbol cropped from public/logo.png; the name stays as text so it is sharp at small sizes. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label={`${business.brandName} home`}>
      <Image src={logoMark} alt="" loading="eager" className="h-9 w-auto" />
      <span className={`text-lg font-semibold tracking-tight ${light ? "text-white" : "text-[#2060ec]"}`}>
        Siya<span className="text-[#0ea2e9]">Connect</span>
      </span>
    </Link>
  );
}
