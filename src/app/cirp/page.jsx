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
          image={{
             src: "/images/hero.jpg",
             alt: "Jatalia Global Ventures Limited",
           }}
          eyebrow="Corporate Insolvency Resolution Process"
          title={{
            white: "CIRP.",
            lime: "Historical Archive.",
          }}
          description={[
            "Historical orders, announcements and EOI documents from the Company’s",
            "insolvency resolution process.",
          ]}
          cta={{
            label: "Browse archive ↓",
            // href: "/browse-documents",
          }}
          explore={{
            label: "EXPLORE CIRP",
            // href: "#share",
          }}
          stat={{
            number: "11",
            label: "Archived Documents",
            heading: ["Historical orders,", "notices and EOI."],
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

        
        <Orders/>
        <PublicAnnouncements/>
        <EoiDocuments/>
      </main>
    </>
  );
}
