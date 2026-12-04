import Hero from "@/components/common/hero/Hero";
import HeroSection from "@/components/home/hero/Hero";
import SectorTicker from "@/components/common/sector-ticker/SectorTicker";
import WhoWeAre from "@/components/home/who-we-are/WhoWeAre";
import OurFocus from "@/components/home/our-focus/OurFocus";
import OurApproach from "@/components/home/our-approach/OurApproach";
import Stewardship from "@/components/home/stewardship/Stewardship";
import Perspectives from "@/components/home/perspective/Perspective";

export default function Home() {
  return (
    <>
      <main>

        {/* <Hero
          video={{
            src: "/videos/home.mp4",
            poster: "/images/home/hero-poster.jpg",
          }}
          eyebrow="The Future Starts Here"
          title={{ white: "A new vision.", lime: "Lasting value." }}
          description={[
            "Restructured under an NCLT-approved Resolution Plan, Jatalia Global",
            "Ventures Limited is building a disciplined holding platform under new management.",
          ]}
          cta={{ label: "Discover our journey ↗", href: "/about-us" }}
          explore={{ label: "Explore Share" }}
          stat={{
            number: "04",
            label: "Complementary sectors",
            heading: ["Different sectors.", "One vision."],
          }}
          ticker={{
            tagline: "PATIENT CAPITAL. ENDURING PARTNERSHIPS.",
            sectors: ["Investing", "Industrials", "Securities", "Real assets"],
          }}
        /> */}
        <HeroSection/>
        <WhoWeAre/>
        <OurFocus/>
        <OurApproach/>
        <Stewardship/>
        <Perspectives/>
      </main>
    </>
  );
}
