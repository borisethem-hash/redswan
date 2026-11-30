import { SubmitPropertyPage } from "@/components/pages/SubmitPropertyPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/submit-property");

export default function Page() {
  return <SubmitPropertyPage />;
}
