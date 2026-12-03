import Hero from "@/components/common/hero/Hero";
import SectorTicker from "@/components/common/sector-ticker/SectorTicker";
import OurCompany from "@/components/about-us/our-company/OurCompany";
import JataliaJourney from "@/components/about-us/jatalia-journey/JataliaJourney";
import OurPromoter from "@/components/about-us/our-promoter/OurPromoter";

export default function Home() {
  return (
    <>
      <main>

        {/* <Hero
          video={{
            src: "/videos/hero.mp4",
            poster: "/images/home/hero-poster.jpg",
          }}
          eyebrow="About Jatalia Global Ventures Limited"
          title={{ white: "Connecting capital", lime: "with opportunity." }}
          description={[
            "Jatalia Global Ventures Limited begins its next chapter under an NCLT",
            "approved Resolution Plan and a new Board.",
          ]}
          cta={{ label: "Explore our story", href: "/approach" }}
          explore={{ label: "Explore About Us", href: "#share" }}
          stat={{
            number: "1987",
            label: "Where It Began",
            heading: ["A business shaped", "by change."],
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
           eyebrow="About Jatalia Global Ventures Limited"
           title={{ white: "Connecting capital", lime: "with opportunity." }}
           description={[
             "Jatalia Global Ventures Limited begins its next chapter under an NCLT",
             "approved Resolution Plan and a new Board.",
           ]}
           cta={{ label: "Discover our journey", href: "/approach" }}
           explore={{ label: "Explore About Us", href: "#share" }}
           stat={{
             number: "1987",
             label: "Where It Began",
             heading: ["A business shaped", "by change."],
           }}
           ticker={{
             tagline: "PATIENT CAPITAL. ENDURING PARTNERSHIPS.",
             sectors: ["Logistics & trade", "Industrials", "Infrastructure", "Real assets"],
             speed: 40,
           }}
         />
        
        <OurCompany/>
        <JataliaJourney/>
        <OurPromoter/>
      </main>
    </>
  );
}
