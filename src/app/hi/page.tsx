import { meta } from "@/views/meta";
import { HomeView } from "@/views/home";

export const metadata = meta.home("hi");

export default function Page() {
  return <HomeView lang="hi" />;
}
