import VConnect from "@/views/VConnect";

export const metadata = {
    title: "V-Connect | Secure VPN & Network Connectivity",
    description:
        "Connect business locations securely with VGIL V-Connect, a scalable VPN solution featuring reliable connectivity, intelligent failover, and secure communication.",
    alternates: { canonical: "/products/v-connect" },
};

export default function VConnectPage() {
    return <VConnect />;
}