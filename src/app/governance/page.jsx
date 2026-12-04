// app/governance/page.jsx
// Server component: sections khud "use client" hain, page ko client banane ki zarurat nahi.

import HeroSection from "@/components/governance/hero/Hero";
import ConstitutionalDocuments from "@/components/governance/constitutional-documents/ConstitutionalDocuments";

/* ---------- SEO: browser tab + search results ---------- */
export const metadata = {
  title: "Governance",
  description:
    "Governance you can rely on: our focus sectors and how we work to build enduring value for shareholders, employees and communities.",
};

export default function GovernancePage() {
  return (
    <main>
      <HeroSection />
      <ConstitutionalDocuments/>
    </main>
  );
}