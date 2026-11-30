import Hero from "@/components/common/hero/Hero";
import SectorTicker from "@/components/common/sector-ticker/SectorTicker";
import WhoWeAre from "@/components/home/who-we-are/WhoWeAre";
import OurPortfolio from "@/components/home/our-portfolio/OurPortfolio";
import OurApproach from "@/components/home/our-approach/OurApproach";
import Stewardship from "@/components/home/stewardship/Stewardship";
import Perspectives from "@/components/home/perspective/Perspective";

export default function Home() {
  return (
    <>
      <main>


        <Hero
          video={{
            src: "/videos/hero.mp4",
            poster: "/images/home/hero-poster.jpg",
          }}
          eyebrow="Independent thinking. Shared ambition."
          title={{ white: "Shared vision.", lime: "Lasting value." }}
          description={[
            "We bring businesses, people and possibilities together.",
            "A holding company built for the next generation.",
          ]}
          cta={{ label: "Discover our approach", href: "/approach" }}
          explore={{ label: "Explore share", href: "#share" }}
          stat={{
            number: "04",
            label: "Complementary sectors",
            heading: ["Different sectors.", "One vision."],
          }}
        />


        <SectorTicker
          tagline="Patient capital. Enduring partnerships."
          sectors={[
            "Logistics & trade",
            "Industrials",
            "Infrastructure",
            "Real assets",
          ]}
          speed={40}
        />

        <WhoWeAre/>
        <OurPortfolio/>
        <OurApproach/>
        <Stewardship/>
        <Perspectives/>
      </main>
    </>
  );
}
