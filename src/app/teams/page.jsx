import Hero from "@/components/common/hero/Hero";
import SectorTicker from "@/components/common/sector-ticker/SectorTicker";
import BoardOfDirectors from "@/components/teams/board-of-directors/BoardOfDirectores";
import CommitteeMembers from "@/components/teams/committee-members/CommitteeMembers";
import KeyManagerialPersonnel from "@/components/teams/key-managerial-personnel/KeyManagerialPersonnel";

export default function Home() {
  return (
    <>
      <main>

        
      <Hero
        image={{
             src: "/images/hero.jpg",
             alt: "Jatalia Global Ventures Limited",
           }}
        eyebrow="Board of Directors & Committees"
        title={{
          white: "Experienced hands.",
          lime: "Independent minds.",
        }}
        description={[
          "A reconstituted Board and management team following the NCLT order dated",
          "09.07.2026.",
        ]}
        cta={{
          label: "Meet the Board ↓",
          // href: "/approach",
        }}
        explore={{
          label: "Explore Teams",
          // href: "#share",
        }}
        stat={{
          number: "03",
          label: "Board of Directors",
          heading: [
            "People behind",
            "the business.",
          ],
        }}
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


        {/* <SectorTicker
          tagline="Jatalia Global Ventures Limited"
          sectors={[
            "Company",
            "People",
            "CIRP",
            "Annual reports",
          ]}
          speed={40}
        /> */}

        <BoardOfDirectors/>
        {/* <CommitteeMembers/> */}
        <KeyManagerialPersonnel/>
      </main>
    </>
  );
}
