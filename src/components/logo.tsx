import Image from "next/image";
import Link from "next/link";
import { business } from "@/config/business";
import logoMark from "../../public/logo-mark.png";

/** logo-mark.png is the symbol cropped from public/logo.png, with the name as text below it, aligned left. */
export function Logo({ light = false, href = "/" }: { light?: boolean; href?: string }) {
  return (
    <Link href={href} className="inline-block shrink-0" aria-label={`${business.brandName} home`}>
      <Image src={logoMark} alt="" loading="eager" className="block h-[42px] w-auto" />
      {/* Siya in brand blue, Connect in WhatsApp green (a deeper shade on white so it stays readable). */}
      <span className={`mt-0.5 block text-[17px] font-bold leading-[18px] ${light ? "text-white" : "text-brand-600"}`}>
        Siya<span className={light ? "text-wa-400" : "text-wa-700"}>Connect</span>
      </span>
    </Link>
  );
}
