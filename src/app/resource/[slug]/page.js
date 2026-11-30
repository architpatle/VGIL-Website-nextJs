import ResourceSingle from "@/views/ResourceSingle";
import { RESOURCE_DATA } from "@/data/resourceData";

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const resource = RESOURCE_DATA.find(
    (item) => item.slug === slug
  );

  if (!resource) {
    return {
      title: "Resource Not Found",
      description: "The requested resource could not be found.",
    };
  }

  return {
    title: `${resource.title} | VGIL Resources`,
    description: resource.desc,
    alternates: {
      canonical: `/resource/${slug}`,
    },
  };
}

export default async function ResourceSinglePage({ params }) {
  const { slug } = await params;

  return <ResourceSingle slug={slug} />;
}