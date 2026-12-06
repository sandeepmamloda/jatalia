import Hero from "@/components/common/hero/Hero";
import SectorTicker from "@/components/common/sector-ticker/SectorTicker";
import OurCompany from "@/components/about-us/our-company/OurCompany";
import JataliaJourney from "@/components/about-us/jatalia-journey/JataliaJourney";
import OurFramework from "@/components/about-us/our-framework/OurFramework";
import NewBeginning from "@/components/about-us/new-beginning/NewBeginning";
import CorporateInfo from "@/components/about-us/corporate-info/CorporateInfo";
import BoardOfDirectors from "@/components/teams/board-of-directors/BoardOfDirectores";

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
           image={{
             src: "/images/hero.jpg",
             alt: "Jatalia Global Ventures Limited",
           }}
           eyebrow="About Jatalia Global Ventures Limited"
           title={{ white: "Connecting capital", lime: "with opportunity." }}
           description={[
             "Jatalia Global Ventures Limited begins its next chapter under an NCLT-",
             "approved Resolution Plan and a new Board.",
           ]}
           cta={{ label: "Discover our journey ↓"}}
           explore={{ label: "Explore About Us" }}
          //  stat={{
          //    number: "1987",
          //    label: "Where It Began",
          //    heading: ["A business shaped", "by change."],
          //  }}
           ticker={{
             tagline: "PATIENT CAPITAL. ENDURING PARTNERSHIPS.",
             sectors: ["Deep Tech", "Global Trading", "Exhibitions & Promotions", "Distribution & Logistics"],
             speed: 40,
           }}
         />
        
        <OurCompany/>
        <BoardOfDirectors/>
        {/* <JataliaJourney/> */}
        <OurFramework/>
        <NewBeginning/>
        <CorporateInfo/>
      </main>
    </>
  );
}
