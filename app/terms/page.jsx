import { TermsPage } from "@/components/pages/TermsPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/terms");

export default function Page() {
  return <TermsPage />;
}
