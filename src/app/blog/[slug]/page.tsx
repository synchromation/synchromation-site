import type { Metadata, ResolvingMetadata } from 'next';
import { notFound } from 'next/navigation';
import { getPostBySlug, getSerializedPost } from '@/lib/blog';
import BlogPostClient from './BlogPostClient';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

// Disable static generation for blog posts to avoid MDX SSG issues
export const dynamic = 'force-dynamic';

export async function generateMetadata(
  { params }: BlogPostPageProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    // The page calls notFound(), and the not-found page supplies its own metadata.
    return {};
  }

  // A page that sets openGraph or twitter replaces the site-wide values, so the
  // share image, site name and locale are carried over from the root layout.
  const siteMetadata = await parent;
  const path = `/blog/${post.slug}`;
  const description = post.excerpt || undefined;

  return {
    title: post.title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: 'article',
      url: path,
      title: post.title,
      description,
      siteName: siteMetadata.openGraph?.siteName,
      locale: siteMetadata.openGraph?.locale,
      images: siteMetadata.openGraph?.images,
      publishedTime: post.date || undefined,
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description,
      images: siteMetadata.twitter?.images,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getSerializedPost(slug);

  if (!post) {
    notFound();
  }

  return <BlogPostClient post={post} />;
}
