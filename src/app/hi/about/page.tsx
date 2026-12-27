import { meta } from "@/views/meta";
import { AboutView } from "@/views/pages";

export const metadata = meta.about("hi");

export default function Page() {
  return <AboutView lang="hi" />;
}
