import Hero from "@/components/common/hero/Hero";
import SectorTicker from "@/components/common/sector-ticker/SectorTicker";
import BoardOfDirectors from "@/components/about-us/board-of-directors/BoardOfDirectors";
import CommitteeMembers from "@/components/teams/committee-members/CommitteeMembers";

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
          number: "05",
          label: "Board of Directors",
          heading: [
            "People behind",
            "the business.",
          ],
        }}
        ticker={{
          tagline: "PATIENT CAPITAL. ENDURING PARTNERSHIPS.",
          sectors: [
            "Logistics & trade",
            "Industrials",
            "Infrastructure",
            "Real assets",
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
      </main>
    </>
  );
}
