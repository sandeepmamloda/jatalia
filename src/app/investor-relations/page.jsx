import Hero from "@/components/common/hero/Hero";
import SectorTicker from "@/components/common/sector-ticker/SectorTicker";
import ReportLibrary from "@/components/annual-reports/ReportsLibrary/ReportsLibrary";
import ContactBanner from "@/components/common/contact-banner/ContactBanner";
import Tabs from "@/components/annual-reports/tabs/Tabs";
import GetInTouch from "@/components/annual-reports/get-in-touch/GetInTouch";

export default function Home() {
  return (
    <>
      <main>

        {/* <Hero
          video={{
            src: "/videos/hero.mp4",
            poster: "/images/home/hero-poster.jpg",
          }}
          eyebrow="Jatalia Global Ventures Limited"
          title={{ white: "Annual reports.", lime: "A clear perspective." }}
          description={[
            "Access the company’s published annual report.",
            "Company information, in one place.",
          ]}
          cta={{ label: "View annual report", href: "/approach" }}
          explore={{ label: "Explore Annual Reports", href: "#share" }}
          stat={{
            number: "2024",
            label: "Annual Report",
            heading: ["Explore the", "published report."],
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
        /> */}


         <Hero
           image={{
             src: "/images/hero.jpg",
             alt: "Jatalia Global Ventures Limited",
           }}
           eyebrow="Jatalia Global Ventures Limited"
           title={{
             white: "Investor relations.",
             lime: "A clear perspective.",
           }}
           description={[
             "Reports, disclosures and shareholder resources from Jatalia Global Ventures ",
             "Limited.",
           ]}
           cta={{
             label: "View annual report  ↓",
            //  href: "/approach",
           }}
           explore={{
             label: "Explore Investor Resources",
            //  href: "#share",
           }}
           stat={{
             number: "2024",
             label: "Annual Report",
             heading: ["Explore the", "published report."],
           }}
           ticker={{
             tagline: "PATIENT CAPITAL. ENDURING PARTNERSHIPS.",
             sectors: [
               "Logistics & Trade",
               "Industrials",
               "Infrastructure",
               "Real assets",
             ],
             speed: 40,
           }}
         />

        <ReportLibrary/>
        {/* <ContactBanner
          id="careers-contact"
          eyebrow="02 / Get in Touch"
          title={["Looking for", "more information?"]}
          description="Contact Jatalia Global Ventures Limited for company-related enquiries."
          items={[
            { label: "Email", value: "hr@jatalia.in", href: "mailto:hr@jatalia.in", arrow: true },
            { label: "Mobile", value: "9911149069", href: "tel:9911149069" },
          ]}
        /> */}
        <Tabs/>
        <GetInTouch/>
      </main>
    </>
  );
}
