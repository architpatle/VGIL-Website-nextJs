import BoardManagement from "@/views/BoardManagement";

export const metadata = {
    title: "Board & Management | VGIL Leadership and Governance",
    description:
        "Meet the leadership team and board of Virtual Galaxy Infotech. Explore director profiles, management responsibilities, and corporate governance information.",
    alternates: {
        canonical: "/investors/board-and-management",
    },
};

export default function BoardManagementPage() {
    return <BoardManagement />;
}
