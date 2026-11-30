import { NotFoundPage } from "@/components/pages/NotFoundPage";
import { buildMetadata, NOT_FOUND_SEO } from "@/lib/seo";

export const metadata = buildMetadata(NOT_FOUND_SEO);

export default function NotFound() {
  return <NotFoundPage />;
}
