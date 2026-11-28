import ResourceSingle from "@/views/ResourceSingle";

export default async function ResourceSinglePage({ params }) {
  const { slug } = await params;

  return <ResourceSingle slug={slug} />;
}
