import type { Metadata } from "next";
import LeafPage from "@/src/components/LeafPage";
import ScrollReveal from "@/src/components/ScrollReveal";
import Contact from "@/src/components/Contact";

export const metadata: Metadata = {
  title: "Contact · Muamar Khadafi Arsyad",
  description:
    "Email, WhatsApp, and Instagram. Open to full-time, freelance, or internship roles in graphic design and social media content.",
};

export default function ContactPage() {
  return (
    <LeafPage
      title="Contact"
      current="/contact"
      lede="The fastest ways to reach me are email or WhatsApp."
    >
      <ScrollReveal />
      <Contact />
    </LeafPage>
  );
}
