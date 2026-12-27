import { meta } from "@/views/meta";
import { CompareView } from "@/views/pages";

export const metadata = meta.compare("hi");

export default function Page() {
  return <CompareView lang="hi" />;
}
