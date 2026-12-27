import { meta } from "@/views/meta";
import { CompareView } from "@/views/pages";

export const metadata = meta.compare("en");

export default function Page() {
  return <CompareView lang="en" />;
}
