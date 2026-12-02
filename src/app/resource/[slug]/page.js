
import { notFound } from "next/navigation";
import ResourceSingle from "@/views/ResourceSingle";
import { RESOURCE_DATA } from "@/data/resourceData";

export const dynamicParams = false;

export function generateStaticParams() {
  return RESOURCE_DATA.map((resource) => ({
    slug: resource.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const resource = RESOURCE_DATA.find(
    (item) => item.slug === slug
  );

  if (!resource) notFound();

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

  const resource = RESOURCE_DATA.find(
    (item) => item.slug === slug
  );

  if (!resource) notFound();

  return <ResourceSingle slug={slug} />;
}
