import { ScheduleCallPage } from "@/components/pages/ScheduleCallPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/schedule-call");

export default function Page() {
  return <ScheduleCallPage />;
}
