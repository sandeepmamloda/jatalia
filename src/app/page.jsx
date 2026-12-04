import Hero from "@/components/common/hero/Hero";
import HeroSection from "@/components/home/hero/Hero";
import SectorTicker from "@/components/common/sector-ticker/SectorTicker";
import WhoWeAre from "@/components/home/who-we-are/WhoWeAre";
import OurFocus from "@/components/home/our-focus/OurFocus";
import OurApproach from "@/components/home/our-approach/OurApproach";
import Stewardship from "@/components/our-approach/stewardship/Stewardship";
import Perspectives from "@/components/home/perspective/Perspective";
import Milestones from "@/components/home/milestones/Milestones";

export default function Home() {
  return (
    <>
      <main>
        <HeroSection/>
        <WhoWeAre/>
        <OurFocus/>
        <OurApproach/>
        {/* <Stewardship/> */}
        <Milestones/>
        <Perspectives/>
      </main>
    </>
  );
}
