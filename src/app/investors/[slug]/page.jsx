
import { notFound } from "next/navigation";
import InvestorSingle from "@/views/InvestorSingle";
import { INVESTORS_DATA } from "@/data/investorsData";

export const dynamicParams = false;

export function generateStaticParams() {
    return INVESTORS_DATA.map((investor) => ({
        slug: investor.slug,
    }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;

    const investor = INVESTORS_DATA.find(
        (item) => item.slug === slug
    );

    if (!investor) notFound();

    return {
        title: `${investor.title} | Investor Relations`,
        description: investor.desc,
        alternates: {
            canonical: `/investors/${slug}`,
        },
    };
}

export default async function InvestorSinglePage({ params }) {
    const { slug } = await params;

    const investor = INVESTORS_DATA.find(
        (item) => item.slug === slug
    );

    if (!investor) notFound();

    return <InvestorSingle slug={slug} />;
}
