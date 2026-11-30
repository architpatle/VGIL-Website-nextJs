
import BlogSingle from "@/components/blog/BlogSingle";
import { RESOURCE_DATA } from "@/data/resourceData";

export async function generateMetadata({ params }) {
    const { blogSlug } = await params;

    const blogResource = RESOURCE_DATA.find(
        (item) => item.slug === "blog"
    );

    const blog = blogResource?.gridItems?.find(
        (item) => item.slug === blogSlug
    );

    if (!blog) {
        return {
            title: "Blog Article Not Found",
            description: "The requested blog article could not be found.",
        };
    }

    return {
        title: blog.title,
        description: blog.desc,
        alternates: {
            canonical: `/blog/${blogSlug}`,
        },
    };
}

export default function BlogSlugPage() {
    return <BlogSingle />;
}
