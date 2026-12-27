import { meta } from "@/views/meta";
import { PricingView } from "@/views/pages";

export const metadata = meta.pricing("hi");

export default function Page() {
  return <PricingView lang="hi" />;
}
