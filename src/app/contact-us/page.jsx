import Hero from "@/components/common/hero/Hero";
import SectorTicker from "@/components/common/sector-ticker/SectorTicker";
import GetInTouch from "@/components/contact-us/get-in-touch/GetInTouch";

export default function Home() {
  return (
    <>
      <main>

        
        <Hero
          video={{
            src: "/videos/hero.mp4",
            poster: "/images/home/hero-poster.jpg",
          }}
          eyebrow="Contact Jatalia"
          title={{
            white: "The next chapter starts",
            lime: "with a conversation.",
          }}
          description={[
            "Reach Jatalia Global Ventures Limited for company and shareholder enquiries.",
          ]}
          cta={{
            label: "Get in touch",
            href: "/approach",
          }}
          explore={{
            label: "Explore Contact Us",
            href: "#share",
          }}
          stat={{
            number: "Delhi",
            label: "Company & Investor Enquiries",
            heading: ["Find our contact details below."],
          }}
          ticker={{
            tagline: "Patient Capital. Enduring Partnerships.",
            sectors: [
              "Logistics & trade",
              "Industrials",
              "Infrastructure",
              "Real assets",
            ],
            speed: 40,
          }}
        />

        
        <GetInTouch/>
      </main>
    </>
  );
}
