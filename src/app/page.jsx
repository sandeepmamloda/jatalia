import Hero from "@/components/common/hero/Hero";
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
            src: "/videos/hero.mp4",
            poster: "/images/home/hero-poster.jpg",
          }}
          eyebrow="The Future Starts Here"
          title={{ white: "A new vision.", lime: "Lasting value." }}
          description={[
            "Restructured under an NCLT-approved Resolution Plan, Jatalia Global",
            "Ventures Limited is building a disciplined holding platform under new management.",
          ]}
          cta={{ label: "Discover our journey", href: "/approach" }}
          explore={{ label: "Explore Share", href: "#share" }}
          stat={{
            number: "04",
            label: "Complementary sectors",
            heading: ["Different sectors.", "One vision."],
          }}
        /> */}

        <Hero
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
          cta={{ label: "Discover our journey", href: "/about-us" }}
          explore={{ label: "Explore Share", href: "https://www.bseindia.com/" }}
          stat={{
            number: "04",
            label: "Complementary sectors",
            heading: ["Different sectors.", "One vision."],
          }}
          ticker={{
            tagline: "PATIENT CAPITAL. ENDURING PARTNERSHIPS.",
            sectors: ["Investing", "Industrials", "Securities", "Real assets"],
          }}
        />

        {/* <SectorTicker
          tagline="Listed on BSE · Scrip Code 519319"
          sectors={[
            "Deep tech",
            "Fintech",
            "Defence tech",
            "Manufacturing",
          ]}
          speed={40}
        /> */}

        <WhoWeAre/>
        <OurFocus/>
        <OurApproach/>
        <Stewardship/>
        <Perspectives/>
      </main>
    </>
  );
}
