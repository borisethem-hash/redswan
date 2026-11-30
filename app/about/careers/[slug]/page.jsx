import { notFound } from "next/navigation";
import { JobPostingPage } from "@/components/pages/JobPostingPage";
import { departmentLabel, getJob, listJobSlugs } from "@/lib/careers";
import { buildMetadata, NOT_FOUND_SEO } from "@/lib/seo";

export function generateStaticParams() {
  return listJobSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) return buildMetadata(NOT_FOUND_SEO);
  return buildMetadata({
    title: `${job.title} | Careers | RedSwan Digital Real Estate`,
    description: job.summary,
    path: `/about/careers/${job.id}`,
    type: "article",
  });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) notFound();
  return <JobPostingPage job={job} />;
}
