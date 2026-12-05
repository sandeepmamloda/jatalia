import styles from "./Perspective.module.css";
import Image from "next/image";
import Link from "next/link";

const ArrowUpRight = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path
      d="M2.5 9.5L9.5 2.5M9.5 2.5H3.5M9.5 2.5V8.5"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* Agar kisi card mein linkLabel nahi diya, toh ye default label dikhega */
const DEFAULT_LINK_LABEL = "Read perspective";

const CARDS = [
  {
    id: 1,
    badge: "Financial Reporting",
    title: ["Financial Results"],
    linkLabel: "View results", // <- har card ka apna label
    image: "/images/home/Financial-Results.png",
    href: "/investor-relations",
  },
  {
    id: 2,
    badge: "Ownership",
    title: ["Shareholding Pattern"],
    linkLabel: "View filings",
    image: "/images/home/Shareholding-Pattern.png",
    href: "/investor-relations",
  },
  {
    id: 3,
    badge: "Disclosures",
    title: ["Stock Exchange Disclosures"],
    linkLabel: "View disclosures",
    image: "/images/home/Stock-Exchange-Disclosures.png",
    href: "/investor-relations",
  },
  {
    id: 4,
    badge: "Disclosures",
    title: ["Investor Grievances"],
    linkLabel: "View disclosures",
    image: "/images/home/Investor-Grievances.png", // design me card 3 wali image hai; apni image ho toh path badal do
    href: "/investor-relations",
  },
];

const Perspectives = function () {
  return (
    <section className={styles.section} aria-labelledby="perspectives-heading">
      <div className={styles.container}>
        <p className={styles.eyebrow}>05 / Investor Quick Links</p>

        <h2 id="perspectives-heading" className={styles.title}>
          Information for shareholders.
        </h2>

        <div className={styles.grid}>
          {CARDS.map((card) => (
            <article key={card.id} className={styles.card}>
              <div className={styles.imageWrap}>
                <Image
                  src={card.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 25vw"
                  className={styles.image}
                />
              </div>

              <div className={styles.content}>
                <span className={styles.badge}>{card.badge}</span>

                <h3 className={styles.cardTitle}>
                  {card.title.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </h3>

                <Link href={card.href} className={styles.link}>
                  <span>{card.linkLabel || DEFAULT_LINK_LABEL}</span>
                  <ArrowUpRight />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Perspectives;