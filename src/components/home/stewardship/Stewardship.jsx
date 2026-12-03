import styles from "./Stewardship.module.css";
import Link from "next/link";
import Image from "next/image";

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

const Stewardship = function () {
  return (
    <section className={styles.section} aria-labelledby="stewardship-heading">
      <div className={styles.banner}>
        {/* background image + dark overlay */}
        <Image
          className={styles.image}
          src="/images/home/stewardship.jpg"
          alt=""
          fill
          sizes="100vw"
          aria-hidden="true"
        />
        <span className={styles.overlay} aria-hidden="true" />

        <div className={styles.left}>
          <p className={styles.eyebrow}>04 / Stewardship</p>

          <h2 id="stewardship-heading" className={styles.title}>
            <span>A better future</span>
            <span>is everyone’s business.</span>
          </h2>

          <p className={styles.description}>
            Responsible ownership, transparent disclosure and fair treatment of every shareholder
            <br className={styles.br} /> guide how we think, partner and grow.
          </p>

          <Link href="/commitment" className={styles.cta}>
            <span>Our commitment</span>
            <ArrowUpRight />
          </Link>
        </div>

        <div className={styles.card}>
          <p className={styles.cardText}>
            Long-term thinking. Real-world responsibility.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Stewardship;