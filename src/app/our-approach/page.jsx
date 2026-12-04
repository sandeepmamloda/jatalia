import Hero from "@/components/our-approach/hero/Hero";
import FocusSectors from "@/components/our-approach/focus-sectors/FocusSectors";
import HowWeWork from "@/components/our-approach/how-we-work/HowWeWork";
import Stewardship from "@/components/our-approach/stewardship/Stewardship";

export default function OurApproachPage() {
  return (
    <main>
      <Hero />
      <FocusSectors/>
      <HowWeWork/>
      <Stewardship/>
    </main>
  );
}