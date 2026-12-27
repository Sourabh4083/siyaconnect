import { meta } from "@/views/meta";
import { ContactView } from "@/views/pages";

export const metadata = meta.contact("en");

export default function Page() {
  return <ContactView lang="en" />;
}
