import Hero from "@/components/common/hero/Hero";
import SectorTicker from "@/components/common/sector-ticker/SectorTicker";
import PolicyOverview from "@/components/privacy-policy/privacy-overview/PolicyOverview";
import PolicyDetails from "@/components/privacy-policy/privacy-details/PrivacyDetails";
import ContentCompany from "@/components/privacy-policy/content-company/ContentCompany";

export default function Home() {
  return (
    <>
      <main>
        {/* <Hero
          video={{
            src: "/videos/hero.mp4",
            poster: "/images/home/hero-poster.jpg",
          }}
          eyebrow="Jatalia Global Ventures Limited / Privacy"
          title={{ white: "Privacy policy.", lime: "Clarity. Care. Trust." }}
          description={[
            "How personal information is handled when you visit our website",
            "or contact Jatalia Global Ventures Limited.",
          ]}
          cta={{ label: "Read the policy", href: "/approach" }}
          explore={{ label: "Explore the Policy", href: "#share" }}
          stat={{
            number: "Your",
            label: "Privacy",
            heading: ["Information.", "Choices. Contact."],
          }}
        />

        <SectorTicker
          tagline="Jatalia Global Ventures Limited"
          sectors={[
            "Company",
            "People",
            "CIRP",
            "Annual reports",
          ]}
          speed={40}
        /> */}
        <Hero
          video={{
            src: "/videos/hero.mp4",
            poster: "/images/home/hero-poster.jpg",
          }}
          eyebrow="Jatalia Global Ventures Limited / Privacy"
          title={{
            white: "Privacy Policy.",
            lime: "Clarity. Care. Trust.",
          }}
          description={[
            "How personal information is handled when you visit our website",
            "or contact Jatalia Global Ventures Limited.",
          ]}
          cta={{
            label: "Read the policy  ↓",
            // href: "/approach",
          }}
          explore={{
            label: "Explore the Policy",
            // href: "#share",
          }}
          stat={{
            number: "Your",
            label: "Privacy",
            heading: ["Information.", "Choices. Contact."],
          }}
          ticker={{
            tagline: "PATIENT CAPITAL. ENDURING PARTNERSHIPS.",
            sectors: [
              "Deep Tech",
              "Global Trading",
              "Exhibitions & Promotions",
              "Distribution & Logistics",
            ],
            speed: 40,
          }}
        />
        <PolicyOverview/>
        <PolicyDetails/>
        <ContentCompany/>
      </main>
    </>
  );
}
