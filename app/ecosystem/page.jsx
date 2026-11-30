import { EcosystemPage } from "@/components/pages/EcosystemPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/ecosystem");

export default function Page() {
  return <EcosystemPage />;
}
