import { ValuePropositionPage } from "@/components/pages/ValuePropositionPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/about/value-proposition");

export default function Page() {
  return <ValuePropositionPage />;
}
