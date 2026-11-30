import { CareersPage } from "@/components/pages/CareersPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/about/careers");

export default function Page() {
  return <CareersPage />;
}
