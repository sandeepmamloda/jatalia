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

const CARDS = [
  {
    id: 1,
    badge: "Ownership",
    title: ["Why the long view", "changes everything"],
    image: "/images/home/ownership.jpg",
    href: "/perspectives/why-the-long-view-changes-everything",
  },
  {
    id: 2,
    badge: "Partnership",
    title: ["Building stronger businesses,", "together"],
    image: "/images/home/partnership.jpg",
    href: "/perspectives/building-stronger-businesses-together",
  },
  {
    id: 3,
    badge: "Opportunity",
    title: ["Finding potential in", "a connected world"],
    image: "/images/home/opportunity.jpg",
    href: "/perspectives/finding-potential-in-a-connected-world",
  },
];

const Perspectives = function () {
  return (
    <section className={styles.section} aria-labelledby="perspectives-heading">
      <div className={styles.container}>
        <p className={styles.eyebrow}>05 / Perspectives</p>

        <h2 id="perspectives-heading" className={styles.title}>
          Ideas for the long view.
        </h2>

        <div className={styles.grid}>
          {CARDS.map((card) => (
            <article key={card.id} className={styles.card}>
              <div className={styles.imageWrap}>
                <Image
                  src={card.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 33vw"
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
                  <span>Read perspective</span>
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