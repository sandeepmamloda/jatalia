import styles from "./SectorTicker.module.css";

/*
  Props:
  tagline : string      (required) left side ka chhota text
  sectors : string[]    (required) right side ke naam (4 columns mein barabar failte hain)
*/
const SectorTicker = function ({ tagline, sectors }) {
  if (!sectors || sectors.length === 0) return null;

  return (
    <section className={styles.ticker} aria-labelledby="sector-ticker-heading">
      <div className={styles.inner}>
        <h2 id="sector-ticker-heading" className={styles.tagline}>
          {tagline}
        </h2>

        <ul className={styles.list}>
          {sectors.map(function (name) {
            return (
              <li key={name} className={styles.item}>
                {name}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default SectorTicker;