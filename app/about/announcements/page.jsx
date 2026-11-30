import { AnnouncementsPage } from "@/components/pages/AnnouncementsPage";
import { listPosts } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/about/announcements");

export default function Page() {
  return <AnnouncementsPage posts={listPosts({ kind: "announcement", limit: 50 }).items} />;
}
