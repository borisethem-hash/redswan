import { HomePage } from "@/components/pages/HomePage";
import { getOfferingPhotos, getOfferings, listPosts } from "@/lib/api";
import { MAX_PREVIEW_PHOTOS } from "@/lib/offerings";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/");

export default function Page() {
  const offerings = getOfferings();
  const announcements = listPosts({ kind: "announcement", limit: 3 }).items;
  const news = listPosts({ category: "news", limit: 3 }).items.filter((post) => post.kind !== "announcement");
  return (
    <HomePage
      offerings={offerings}
      offeringPhotos={getOfferingPhotos(offerings, MAX_PREVIEW_PHOTOS)}
      announcements={announcements}
      news={news}
    />
  );
}
