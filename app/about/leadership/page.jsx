import { LeadershipPage } from "@/components/pages/LeadershipPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/about/leadership");

export default function Page() {
  return <LeadershipPage />;
}
