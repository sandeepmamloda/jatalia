import Hero from "@/components/common/hero/Hero";
import SectorTicker from "@/components/common/sector-ticker/SectorTicker";
import BoardOfDirectors from "@/components/about-us/board-of-directors/BoardOfDirectors";
import CommitteeMembers from "@/components/teams/committee-members/CommitteeMembers";

export default function Home() {
  return (
    <>
      <main>

        <Hero
          video={{
            src: "/videos/hero.mp4",
            poster: "/images/home/hero-poster.jpg",
          }}
          eyebrow="Board of Directors & Committees"
          title={{ white: "Our people.", lime: "Shared direction." }}
          description={[
            "Meet the Board of Directors and the committees of",
            "Jatalia Global Ventures Limited.",
          ]}
          cta={{ label: "Meet the board  ↓", href: "/approach" }}
          explore={{ label: "EXPLORE TEAMS     ", href: "#share" }}
          stat={{
            number: "05",
            label: "Board of Directors",
            heading: ["People behind", "the business."],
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
        />

        <BoardOfDirectors/>
        <CommitteeMembers/>
      </main>
    </>
  );
}
