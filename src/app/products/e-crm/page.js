import ECRM from "@/views/ECRM";

export const metadata = {
    title: "e-CRM | Customer Relationship Management Platform",
    description:
        "Strengthen customer relationships with VGIL e-CRM, a centralized platform for managing leads, tracking opportunities, and streamlining customer interactions.",
    alternates: { canonical: "/products/e-crm" },
};

export default function ECRMPage() {
    return <ECRM />;
}