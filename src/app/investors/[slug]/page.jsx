
import InvestorSingle from "@/views/InvestorSingle";
import { INVESTORS_DATA } from "@/data/investorsData";

export async function generateMetadata({ params }) {
    const { slug } = await params;

    const investor = INVESTORS_DATA.find(
        (item) => item.slug === slug
    );

    if (!investor) {
        return {
            title: "Investor Information",
        };
    }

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

    return <InvestorSingle slug={slug} />;
}
