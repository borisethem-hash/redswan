import { NewsPostPage } from "@/components/pages/NewsPostPage";
import { getPostBySlug, listPostSlugs } from "@/lib/api";
import { NOT_FOUND_SEO, SEO, buildMetadata } from "@/lib/seo";

function findPost(slug) {
  try {
    return getPostBySlug(slug);
  } catch {
    return null;
  }
}

export function generateStaticParams() {
  return listPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) return buildMetadata(NOT_FOUND_SEO);
  return buildMetadata({
    title: post.meta_title || `${post.title} | RedSwan`,
    description: post.meta_description || post.excerpt || SEO.pages[0].description,
    path: `/about/news/${post.slug}`,
    image: post.og_image_url || post.featured_image_url,
    type: "article",
  });
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <NewsPostPage post={findPost(slug)} />;
}
