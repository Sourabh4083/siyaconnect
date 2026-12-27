import { BarChart3, BellRing, Boxes, CalendarCheck, HandCoins, Megaphone, MessageCircle, ReceiptIndianRupee, Scissors, ShieldCheck, Sparkles, TrendingUp, Users, type LucideIcon } from "lucide-react";

/** Icons are chosen by slug/key so the text files (en.ts, hi.ts) stay plain text. */
export const solutionIcons: Record<string, LucideIcon> = {
  "which-ad-brings-customers": Megaphone,
  "leads-forgotten": MessageCircle,
  "customers-not-returning": BellRing,
  "stock-control": Boxes,
  "staff-attendance-salary": CalendarCheck,
  "pay-later-dues": HandCoins,
  "real-profit": TrendingUp,
};

export const audienceIcons: Record<string, LucideIcon> = {
  salons: Scissors,
  "wig-hair-patch-studios": Sparkles,
};

export const featureIcons: Record<string, LucideIcon> = {
  whatsapp: MessageCircle,
  leads: Users,
  reminders: BellRing,
  billing: ReceiptIndianRupee,
  stock: Boxes,
  staff: CalendarCheck,
  reports: BarChart3,
  security: ShieldCheck,
};
