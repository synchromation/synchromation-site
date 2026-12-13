import type { Metadata, ResolvingMetadata } from 'next';
import { getAllPosts } from '@/lib/blog';
import BlogPageClient from './BlogPageClient';

const BLOG_PATH = '/blog';
const BLOG_SHARE_TITLE = 'Blog | Synchromation';
const BLOG_DESCRIPTION =
  'Insights, tutorials, and thoughts on mobile development from the Synchromation team.';

export async function generateMetadata(
  _props: unknown,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  // A page that sets openGraph or twitter replaces the site-wide values, so the
  // share image, site name and locale are carried over from the root layout.
  const siteMetadata = await parent;

  return {
    title: 'Blog',
    description: BLOG_DESCRIPTION,
    alternates: {
      canonical: BLOG_PATH,
    },
    openGraph: {
      type: 'website',
      url: BLOG_PATH,
      title: BLOG_SHARE_TITLE,
      description: BLOG_DESCRIPTION,
      siteName: siteMetadata.openGraph?.siteName,
      locale: siteMetadata.openGraph?.locale,
      images: siteMetadata.openGraph?.images,
    },
    twitter: {
      card: 'summary_large_image',
      title: BLOG_SHARE_TITLE,
      description: BLOG_DESCRIPTION,
      images: siteMetadata.twitter?.images,
    },
  };
}

export default function BlogPage() {
  const posts = getAllPosts();

  return <BlogPageClient initialPosts={posts} />;
}
