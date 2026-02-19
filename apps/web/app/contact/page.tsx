import type { Metadata } from "next";
import ContactContent from "@/components/contact-us/contact-content";

export const metadata: Metadata = {
  title: "Contact Us | Skillboost Academy",
  description: "Get in touch with our team for support, inquiries, or feedback.",
};

export default function ContactPage() {
  return <ContactContent />;
}
