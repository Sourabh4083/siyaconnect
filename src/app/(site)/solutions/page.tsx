import { meta } from "@/views/meta";
import { SolutionsIndexView } from "@/views/solutions";

export const metadata = meta.solutions("en");

export default function Page() {
  return <SolutionsIndexView lang="en" />;
}
