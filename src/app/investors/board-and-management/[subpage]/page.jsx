
import BoardManagement from "@/views/BoardManagement";

const SUBPAGE_METADATA = {
    directors: {
        title: "Board of Directors | VGIL Leadership",
        description:
            "Explore the board of directors at Virtual Galaxy Infotech, including leadership profiles, executive responsibilities, and governance expertise.",
    },
    committees: {
        title: "Board Committees | VGIL Corporate Governance",
        description:
            "Discover the board committees at Virtual Galaxy Infotech, their responsibilities, oversight functions, and role in transparent corporate governance.",
    },
    "key-personnel": {
        title: "Key Managerial Personnel | VGIL Leadership",
        description:
            "Meet the key managerial personnel at Virtual Galaxy Infotech and learn about their executive roles, responsibilities, and leadership experience.",
    },
    advisors: {
        title: "Advisors & Domain Specialists | VGIL",
        description:
            "Learn about Virtual Galaxy Infotech's advisors and domain specialists providing strategic guidance on emerging technologies, business growth, and compliance.",
    },
};

export async function generateMetadata({ params }) {
    const { subpage } = await params;
    const page = SUBPAGE_METADATA[subpage];

    if (!page) {
        return {
            title: "Board & Management | Investor Relations",
        };
    }

    return {
        title: page.title,
        description: page.description,
        alternates: {
            canonical: `/investors/board-and-management/${subpage}`,
        },
    };
}

export default async function BoardManagementSubpage({ params }) {
    const { subpage } = await params;

    return <BoardManagement subpage={subpage} />;
}
