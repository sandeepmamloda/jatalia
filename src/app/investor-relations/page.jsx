import Hero from "@/components/common/hero/Hero";
import SectorTicker from "@/components/common/sector-ticker/SectorTicker";
import ReportLibrary from "@/components/annual-reports/ReportsLibrary/ReportsLibrary";
import ContactBanner from "@/components/common/contact-banner/ContactBanner";
import Tabs from "@/components/annual-reports/tabs/Tabs";
import GetInTouch from "@/components/annual-reports/get-in-touch/GetInTouch";
import NoticeToShareholders from "@/components/annual-reports/notice-to-shareholders/NoticeToShareholders";
import ConstitutionalDocuments from "@/components/governance/constitutional-documents/ConstitutionalDocuments";

export default function Home() {
  return (
    <>
      <main>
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
          //  stat={{
          //    number: "2024",
          //    label: "Annual Report",
          //    heading: ["Explore the", "published report."],
          //  }}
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

        {/* <ReportLibrary/> */}
        <NoticeToShareholders/>
        <Tabs/>
        <GetInTouch/>
        <ConstitutionalDocuments/>
      </main>
    </>
  );
}
