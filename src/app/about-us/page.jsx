import Hero from "@/components/common/hero/Hero";
import SectorTicker from "@/components/common/sector-ticker/SectorTicker";
import WhoWeAre from "@/components/about-us/who-we-are/WhoWeAre";
import JataliaJourney from "@/components/about-us/jatalia-journey/JataliaJourney";
import BusinessActivities from "@/components/about-us/business-activities/BusinessActivities";

export default function Home() {
  return (
    <>
      <main>

        <Hero
          video={{
            src: "/videos/hero.mp4",
            poster: "/images/home/hero-poster.jpg",
          }}
          eyebrow="About Jatalia Global Ventures Limited"
          title={{ white: "Our story.", lime: "New possibilities." }}
          description={[
            "From our beginnings in 1987 to a diversified trading business.",
            "Explore the journey of Jatalia Global Ventures Limited.",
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
        />
        
        <WhoWeAre/>
        <JataliaJourney/>
        <BusinessActivities/>
      </main>
    </>
  );
}
