
import { notFound } from "next/navigation";
import ProductSingle from "@/views/ProductSingle";
import { PRODUCTS_DATA } from "@/data/productsData";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS_DATA.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const product = PRODUCTS_DATA.find(
    (item) => item.slug === slug
  );

  if (!product) notFound();

  return {
    title: `${product.title} | Product Solutions`,
    description: product.shortDescription,
    alternates: {
      canonical: `/products/${slug}`,
    },
  };
}

export default async function ProductSinglePage({ params }) {
  const { slug } = await params;

  const product = PRODUCTS_DATA.find(
    (item) => item.slug === slug
  );

  if (!product) notFound();

  return <ProductSingle slug={slug} />;
}
