import { Suspense } from "react";
import Contact from "@/views/Contact";

export const metadata = {
  title: "Contact VGIL | Get in Touch With Our Team",
  description:
    "Contact Virtual Galaxy Infotech to discuss IT services, digital solutions, technology consulting, business enquiries, and potential collaboration opportunities.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <Suspense fallback={<div>Loading contact form...</div>}>
      <Contact />
    </Suspense>
  );
}
