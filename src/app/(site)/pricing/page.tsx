import { meta } from "@/views/meta";
import { PricingView } from "@/views/pages";

export const metadata = meta.pricing("en");

export default function Page() {
  return <PricingView lang="en" />;
}
