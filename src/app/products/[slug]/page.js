
import ProductSingle from "@/views/ProductSingle";
import { PRODUCTS_DATA } from "@/data/productsData";

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const product = PRODUCTS_DATA.find(
    (item) => item.slug === slug
  );

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The requested product could not be found.",
    };
  }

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

  return <ProductSingle slug={slug} />;
}
