
import HomeV1 from "@/views/HomeV1";

export const metadata = {
  title: "IT Solutions & Digital Transformation Services",
  description:
    "Discover innovative IT solutions, digital transformation services, software development, and technology consulting from Virtual Galaxy Infotech.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return <HomeV1 />;
}
