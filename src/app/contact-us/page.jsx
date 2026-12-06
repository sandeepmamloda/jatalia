import Hero from "@/components/common/hero/Hero";
import SectorTicker from "@/components/common/sector-ticker/SectorTicker";
import GetInTouch from "@/components/contact-us/get-in-touch/GetInTouch";
import InvestorServices from "@/components/contact-us/investor-services/InvestorServices";

export default function Home() {
  return (
    <>
      <main>

        
        <Hero
          image={{
             src: "/images/hero.jpg",
             alt: "Jatalia Global Ventures Limited",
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
            label: "Get in touch  ↓",
            // href: "/approach",
          }}
          explore={{
            label: "EXPLORE CONTACT US",
            // href: "#share",
          }}
          // stat={{
          //   number: "Delhi",
          //   label: "Company & Investor Enquiries",
          //   heading: ["Find our contact details below."],
          // }}
          ticker={{
            tagline: "PATIENT CAPITAL. ENDURING PARTNERSHIPS.",
            sectors: [
              "Deep Tech",
              "Global Trading",
              "Exhibitions & Promotions",
              "Distribution & Logistics",
            ],
            speed: 40,
          }}
        />

        
        <GetInTouch/>
        <InvestorServices/>
      </main>
    </>
  );
}
