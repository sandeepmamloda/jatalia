import HeroSection from "@/components/home/hero/Hero";
import WhoWeAre from "@/components/home/who-we-are/WhoWeAre";
import OurFocus from "@/components/home/our-focus/OurFocus";
import OurApproach from "@/components/home/our-approach/OurApproach";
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
        {/* <Milestones/> */}
        {/* <Perspectives/> */}
      </main>
    </>
  );
}
