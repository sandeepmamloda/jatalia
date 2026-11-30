import Hero from "@/components/common/hero/Hero";
import SectorTicker from "@/components/common/sector-ticker/SectorTicker";
import Orders from "@/components/cirp/orders/Orders";
import PublicAnnouncements from "@/components/cirp/public-announcement/PublicAnnouncement";
import EoiDocuments from "@/components/cirp/eoi-documents/EoiDocuments";
export default function Home() {
  return (
    <>
      <main>

        <Hero
          video={{
            src: "/videos/hero.mp4",
            poster: "/images/home/hero-poster.jpg",
          }}
          eyebrow="Corporate Insolvency Resolution Process"
          title={{ white: "CIRP.", lime: "Information hub." }}
          description={[
            "Access orders, public announcements and expression of",
            "interest documents published by the company.",
          ]}
          cta={{ label: "Browse documents", href: "/browse-documents" }}
          explore={{ label: "EXPLORE CIRP ", href: "#share" }}
          stat={{
            number: "11",
            label: "Published Documents",
            heading: ["Orders. Notices.", "EOI documents."],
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
        />
        
        <Orders/>
        <PublicAnnouncements/>
        <EoiDocuments/>
      </main>
    </>
  );
}
