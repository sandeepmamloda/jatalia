import styles from "./Stewardship.module.css";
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

const Stewardship = function () {
  return (
    <section className={styles.section} aria-labelledby="stewardship-heading">
      <div className={styles.banner}>
        {/* background video + dark overlay */}
        <video
          className={styles.video}
          src="/videos/stewardship.mp4"
          poster="/videos/home/stewardship.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <span className={styles.overlay} aria-hidden="true" />

        {/* baaki sab same */}
        <div className={styles.left}>
          <p className={styles.eyebrow}>04 / Stewardship</p>

          <h2 id="stewardship-heading" className={styles.title}>
            <span>A better future</span>
            <span>is everyone’s business.</span>
          </h2>

          <p className={styles.description}>
            Lasting value means looking beyond today. We put responsible
            <br className={styles.br} /> ownership at the heart of how we think,
            partner and grow.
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