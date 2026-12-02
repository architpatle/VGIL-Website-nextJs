
import { notFound } from "next/navigation";
import BlogSingle from "@/components/blog/BlogSingle";
import { RESOURCE_DATA } from "@/data/resourceData";

const blogResource = RESOURCE_DATA.find(
    (item) => item.slug === "blog"
);

const BLOG_ARTICLES = blogResource?.gridItems ?? [];

export const dynamicParams = false;

export function generateStaticParams() {
    return BLOG_ARTICLES.map((article) => ({
        blogSlug: article.slug,
    }));
}

export async function generateMetadata({ params }) {
    const { blogSlug } = await params;

    const blog = BLOG_ARTICLES.find(
        (item) => item.slug === blogSlug
    );

    if (!blog) notFound();

    return {
        title: blog.title,
        description: blog.desc,
        alternates: {
            canonical: `/blog/${blogSlug}`,
        },
    };
}

export default async function BlogSlugPage({ params }) {
    const { blogSlug } = await params;

    const blog = BLOG_ARTICLES.find(
        (item) => item.slug === blogSlug
    );

    if (!blog) notFound();

    return <BlogSingle />;
}
