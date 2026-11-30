import { InvestmentsPage } from "@/components/pages/InvestmentsPage";
import { getOfferingPhotos, getOfferings } from "@/lib/api";
import { MAX_PREVIEW_PHOTOS } from "@/lib/offerings";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/investments");

export default function Page() {
  const offerings = getOfferings();
  return <InvestmentsPage offerings={offerings} offeringPhotos={getOfferingPhotos(offerings, MAX_PREVIEW_PHOTOS)} />;
}
