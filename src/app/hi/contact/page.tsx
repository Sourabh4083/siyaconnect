import { meta } from "@/views/meta";
import { ContactView } from "@/views/pages";

export const metadata = meta.contact("hi");

export default function Page() {
  return <ContactView lang="hi" />;
}
