import { meta } from "@/views/meta";
import { HowItWorksView } from "@/views/pages";

export const metadata = meta.howItWorks("en");

export default function Page() {
  return <HowItWorksView lang="en" />;
}
