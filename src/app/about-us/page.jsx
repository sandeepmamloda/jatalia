import Hero from "@/components/common/hero/Hero";
import SectorTicker from "@/components/common/sector-ticker/SectorTicker";
import OurCompany from "@/components/about-us/our-company/OurCompany";
import JataliaJourney from "@/components/about-us/jatalia-journey/JataliaJourney";
import OurFramework from "@/components/about-us/our-framework/OurFramework";
import NewBeginning from "@/components/about-us/new-beginning/NewBeginning";
import CorporateInfo from "@/components/about-us/corporate-info/CorporateInfo";
import BoardOfDirectors from "@/components/teams/board-of-directors/BoardOfDirectores";
import KeyManagerialPersonnel from "@/components/teams/key-managerial-personnel/KeyManagerialPersonnel";

export default function Home() {
  return (
    <>
      <main>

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
        <KeyManagerialPersonnel/>
        <OurFramework/>
        <NewBeginning/>
        <CorporateInfo/>
      </main>
    </>
  );
}
