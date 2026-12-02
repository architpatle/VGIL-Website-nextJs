
import { notFound } from "next/navigation";
import ServiceSingle from "@/views/ServiceSingle";
import { SERVICES_DATA } from "@/data/servicesData";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const service = SERVICES_DATA.find(
    (item) => item.slug === slug
  );

  if (!service) notFound();

  return {
    title: `${service.title} | IT Services`,
    description: service.description,
    alternates: {
      canonical: `/services/${slug}`,
    },
  };
}

export default async function ServiceSinglePage({ params }) {
  const { slug } = await params;

  const service = SERVICES_DATA.find(
    (item) => item.slug === slug
  );

  if (!service) notFound();

  return <ServiceSingle slug={slug} />;
}
