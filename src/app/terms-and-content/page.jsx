import Hero from "@/components/common/hero/Hero";
import TermsAndContent from "@/components/tearms-and-conditions/content-company/content-company";

export default function TermsPage() {
  return (
    <>
      <main>
        <Hero
          image={{
            src: "/images/hero.jpg",
            alt: "Jatalia Global Ventures Limited",
          }}
          eyebrow="Jatalia Global Ventures Limited / Terms"
          title={{
            white: "Terms & Conditions.",
            lime: "Clear use. Fair terms.",
          }}
          description={[
            "The terms that apply when you visit or use the website",
            "of Jatalia Global Ventures Limited.",
          ]}
          cta={{
            label: "Read the terms  ↓",
            // href: "#terms",
          }}
          explore={{
            label: "Explore the Terms",
            // href: "#acceptance",
          }}
          stat={{
            number: "8",
            label: "Clauses",
            heading: ["Use. Rights.", "Limits. Contact."],
          }}
          ticker={{
            tagline: "PATIENT CAPITAL. ENDURING PARTNERSHIPS.",
            sectors: [
              "Logistics & Trade",
              "Industrials",
              "Infrastructure",
              "Real assets",
            ],
            speed: 40,
          }}
        />

        <TermsAndContent id="terms" />
      </main>
    </>
  );
}