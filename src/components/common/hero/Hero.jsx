"use client";

import { Fragment, useRef } from "react";
import styles from "./Hero.module.css";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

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

const ArrowDown = () => (
  <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path
      d="M6 1.5V10.5M6 10.5L2.5 7M6 10.5L9.5 7"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* "text" ya ["line 1", "line 2"] dono chalega. Array ho toh har line ke beech <br /> lagta hai */
const Lines = function ({ text }) {
  const lines = Array.isArray(text) ? text : [text];
  return lines.map(function (line, index) {
    return (
      <Fragment key={index}>
        {index > 0 && <br />}
        {line}
      </Fragment>
    );
  });
};

/* =========================================================
   Sab kuch JSX ke andar: koi CSS file change nahi
   ========================================================= */

// Mask wrapper (stat heading lines ke liye)
const MASK = {
  display: "block",
  overflow: "hidden",
  paddingBottom: "0.12em",
  marginBottom: "-0.12em",
};
const MASK_INNER = { display: "block" };

const DARK_GREEN = "rgba(10, 30, 26, 1)";

const CARD_HIDDEN = "inset(100% 0% 0% 0% round 1rem)";
const CARD_SHOWN = "inset(0% 0% 0% 0% round 1rem)";

/*
  Props:
  video        : { src, poster }                      (optional, home page ke liye)
  image        : { src, alt }                         (optional, baaki pages ke liye)
                 NOTE: video ya image mein se kam se kam ek do.
                 Dono diye toh video chalega.
  eyebrow      : string                               (optional)
  title        : { white, lime }                      (required)
  description  : string | string[]                    (optional)
  cta          : { label, href }                      (optional)
                 href diya toh redirect, href nahi diya toh page thoda niche scroll hoga
  explore      : { label, href }                      (optional)
  stat         : { number, label, heading }           (optional, heading string | string[])
  ticker       : { tagline, sectors }                 (optional)
                 tagline : string     left side ka chhota text
                 sectors : string[]   right side ke naam (jitne doge utne columns)
*/
const HeroSection = function ({
  video,
  image,
  eyebrow,
  title,
  description,
  cta,
  explore,
  stat,
  ticker,
}) {
  const root = useRef(null);

  /* video hai toh video, warna image */
  const hasVideo = Boolean(video && video.src);
  const hasImage = !hasVideo && Boolean(image && image.src);

  /* href na ho toh CTA click par page thoda sa niche scroll hoga (hero ke bottom tak) */
  const handleCtaScroll = function () {
    const hero = root.current;
    if (!hero) return;

    const target = hero.getBoundingClientRect().bottom + window.scrollY;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  const headingLines = stat
    ? Array.isArray(stat.heading)
      ? stat.heading
      : [stat.heading]
    : [];

  const sectors = ticker && ticker.sectors ? ticker.sectors : [];
  const showTicker = sectors.length > 0;

  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);
      const has = function (sel) {
        return q(sel).length > 0;
      };

      /* =====================================================
         A. INTRO (normal appearance animation)
            video/image zoom-out settle
            eyebrow fade-up
            headline lines mask se neeche se upar
            subtitle fade-up, CTA pop, explore fade-up
            ticker strip neeche se fade-up
         ===================================================== */
      mm.add("(prefers-reduced-motion: no-preference)", function () {
        const lines = q('[data-anim="line"], [data-anim="linelime"]');

        gsap.set(q('[data-anim="media"]'), { scale: 1.12 });
        gsap.set(lines, { opacity: 1, yPercent: 115, rotate: 3, transformOrigin: "0% 100%" });

        if (has('[data-anim="eyebrow"]')) gsap.set(q('[data-anim="eyebrow"]'), { y: 12 });
        if (has('[data-anim="sub"]')) gsap.set(q('[data-anim="sub"]'), { y: 24 });
        if (has('[data-anim="cta"]')) gsap.set(q('[data-anim="cta"]'), { y: 20, scale: 0.92 });
        if (has('[data-anim="explore"]')) gsap.set(q('[data-anim="explore"]'), { y: 10 });
        if (has('[data-anim="ticker"]')) gsap.set(q('[data-anim="ticker"]'), { y: 30 });

        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        // 1. video/image halka zoom-out settle
        tl.to(q('[data-anim="media"]'), { scale: 1, duration: 1.6, ease: "power3.out" }, 0);

        // 2. eyebrow
        if (has('[data-anim="eyebrow"]')) {
          tl.to(
            q('[data-anim="eyebrow"]'),
            { opacity: 1, y: 0, duration: 0.8, clearProps: "transform" },
            0.4
          );
        }

        // 3. headline lines: mask se neeche se upar
        tl.to(
          lines,
          {
            yPercent: 0,
            rotate: 0,
            duration: 1.3,
            stagger: 0.12,
            clearProps: "transform",
          },
          0.5
        );

        // 4. subtitle
        if (has('[data-anim="sub"]')) {
          tl.to(
            q('[data-anim="sub"]'),
            { opacity: 1, y: 0, duration: 1, clearProps: "transform" },
            0.85
          );
        }

        // 5. CTA
        if (has('[data-anim="cta"]')) {
          tl.to(
            q('[data-anim="cta"]'),
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.9,
              ease: "back.out(1.5)",
              clearProps: "transform",
            },
            1.1
          );
        }

        // 6. explore + arrow bob
        if (has('[data-anim="explore"]')) {
          tl.to(
            q('[data-anim="explore"]'),
            { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", clearProps: "transform" },
            1.3
          );

          gsap.to(q('[data-anim="exploreArrow"]'), {
            y: 4,
            duration: 0.9,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: 2,
          });
        }

        // 7. ticker strip (glass bar)
        if (has('[data-anim="ticker"]')) {
          tl.to(
            q('[data-anim="ticker"]'),
            { opacity: 1, y: 0, duration: 1, ease: "power3.out", clearProps: "transform" },
            1.4
          );
        }
      });

      /* =====================================================
         B. STAT CARD: clip reveal -> number -> label -> heading lines
         ===================================================== */
      function addStat(tl, statEl, pos) {
        const sq = gsap.utils.selector(statEl);

        tl.to(
          statEl,
          { opacity: 1, clipPath: CARD_SHOWN, duration: 1.2, ease: "power4.inOut" },
          pos
        )
          .from(
            sq('[data-anim="snum"]'),
            { opacity: 0, y: 20, duration: 0.9, ease: "power3.out" },
            pos + 0.45
          )
          .from(
            sq('[data-anim="slabel"]'),
            { opacity: 0, y: 12, duration: 0.8, ease: "power3.out" },
            pos + 0.62
          )
          .from(
            sq('[data-anim="sline"]'),
            { yPercent: 110, duration: 0.9, stagger: 0.08, ease: "power4.out" },
            pos + 0.75
          );
      }

      /* Desktop: intro ke saath */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 1101px)",
        function () {
          const statEl = root.current.querySelector('[data-anim="stat"]');
          if (!statEl) return;
          gsap.set(statEl, { clipPath: CARD_HIDDEN });
          const tl = gsap.timeline({ delay: 1.2 });
          addStat(tl, statEl, 0);
        }
      );

      /* Tablet/Mobile: card neeche aa jaata hai, isliye apne scroll pe reveal */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (max-width: 1100px)",
        function () {
          const statEl = root.current.querySelector('[data-anim="stat"]');
          if (!statEl) return;
          gsap.set(statEl, { clipPath: CARD_HIDDEN });

          const inView = statEl.getBoundingClientRect().top < window.innerHeight * 0.9;
          const tl = gsap.timeline({
            scrollTrigger: { trigger: statEl, start: "top 90%", once: true },
          });
          addStat(tl, statEl, inView ? 1.2 : 0.2);
        }
      );

      return function () {
        mm.revert();
      };
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.hero} style={{ background: DARK_GREEN }}>
      {/* background: video (home) ya image (baaki pages) */}
      <div style={{ position: "absolute", inset: 0, zIndex: -2 }}>
        <div className={styles.media} data-anim="media">
          {hasVideo && (
            <video
              className={styles.bg}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={video.poster}
              aria-hidden="true"
              disablePictureInPicture
            >
              <source src={video.src} type="video/mp4" />
            </video>
          )}

          {hasImage && (
            <Image
              className={styles.bg}
              src={image.src}
              alt={image.alt || ""}
              aria-hidden={image.alt ? undefined : "true"}
              fill
              priority
              sizes="100vw"
              quality={85}
            />
          )}
        </div>
        <div className={styles.overlay} />
      </div>

      <div className={styles.inner}>
        <div className={styles.content}>
          {eyebrow && (
            <p className={styles.eyebrow} data-anim="eyebrow">
              {eyebrow}
            </p>
          )}

          <h1 className={styles.title}>
            <span className={styles.line}>
              <span className={`${styles.lineInner} ${styles.white}`} data-anim="line">
                {title.white}
              </span>
            </span>
            {title.lime && (
              <span className={styles.line}>
                <span className={`${styles.lineInner} ${styles.lime}`} data-anim="linelime">
                  {title.lime}
                </span>
              </span>
            )}
          </h1>
        </div>

        <div className={styles.bottom}>
          <div className={styles.left}>
            {description && (
              <p className={styles.subtitle} data-anim="sub">
                <Lines text={description} />
              </p>
            )}

            {cta && (
              <div className={styles.ctaWrap} data-anim="cta">
                {cta.href ? (
                  <Link href={cta.href} className={styles.cta}>
                    <span>{cta.label}</span>
                    {/* <ArrowUpRight /> */}
                  </Link>
                ) : (
                  <button
                    type="button"
                    className={styles.cta}
                    onClick={handleCtaScroll}
                  >
                    <span>{cta.label}</span>
                  </button>
                )}
              </div>
            )}

            {explore && (
              <a href={explore.href} className={styles.explore} data-anim="explore">
                <span>{explore.label}</span>
                <span className={styles.exploreArrow} data-anim="exploreArrow">
                  <ArrowDown />
                </span>
              </a>
            )}
          </div>

          {stat && (
            <div className={styles.stat} data-anim="stat">
              <span className={styles.statNumber} data-anim="snum">
                {String(stat.number)}
              </span>
              <div className={styles.statText}>
                <span className={styles.statLabel} data-anim="slabel">
                  {stat.label}
                </span>
                <p className={styles.statHeading}>
                  {headingLines.map(function (line, index) {
                    return (
                      <span key={index} style={MASK}>
                        <span style={MASK_INNER} data-anim="sline">
                          {line}
                        </span>
                      </span>
                    );
                  })}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ---------- Sector ticker (glass strip, hero ke bottom mein) ---------- */}
      {showTicker && (
        <div className={styles.ticker} data-anim="ticker">
          <div className={styles.tickerInner}>
            {ticker.tagline && <p className={styles.tickerTagline}>{ticker.tagline}</p>}

            <ul
              className={styles.tickerList}
              style={{ "--cols": sectors.length }}
            >
              {sectors.map(function (name) {
                return (
                  <li key={name} className={styles.tickerItem}>
                    {name}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
};

export default HeroSection;