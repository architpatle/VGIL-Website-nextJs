
import ServiceSingle from "@/views/ServiceSingle";
import { SERVICES_DATA } from "@/data/servicesData";

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const service = SERVICES_DATA.find(
    (item) => item.slug === slug
  );

  if (!service) {
    return {
      title: "Service Not Found",
      description: "The requested service could not be found.",
    };
  }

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

  return <ServiceSingle slug={slug} />;
}
