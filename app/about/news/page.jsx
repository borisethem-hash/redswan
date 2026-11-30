import { NewsPage } from "@/components/pages/NewsPage";
import { listCategories, listPosts } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/about/news");

export default function Page() {
  return <NewsPage posts={listPosts({ category: "news", limit: 50 }).items} categories={listCategories()} />;
}
