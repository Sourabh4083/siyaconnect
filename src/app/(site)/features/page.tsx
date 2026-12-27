import { meta } from "@/views/meta";
import { FeaturesView } from "@/views/pages";

export const metadata = meta.features("en");

export default function Page() {
  return <FeaturesView lang="en" />;
}
