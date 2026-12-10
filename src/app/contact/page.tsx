import React from "react";
import ContactPanel from "@/components/sections/contact-panel";

export const metadata = {
  title: "Contact | Abhishek Kumar",
  description:
    "Get in touch with Abhishek Kumar for internships, full-stack & AI engineering roles, or collaborations.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-20">
      <ContactPanel />
    </main>
  );
}
