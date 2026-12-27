import { meta } from "@/views/meta";
import { HowItWorksView } from "@/views/pages";

export const metadata = meta.howItWorks("hi");

export default function Page() {
  return <HowItWorksView lang="hi" />;
}
