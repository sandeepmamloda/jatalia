"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import styles from "./Hero.module.css";

gsap.registerPlugin(useGSAP);

/* ---------- Content: yahin se edit karo ---------- */
// Background image: apni image ka path yahan daalo (public/ folder ke andar)
const BG_IMAGE = "/images/hero.jpg";

const EYEBROW = "Governance";

const TITLE_LINES = [
  { text: "Governance", tone: "white" },
  { text: "you can rely on.", tone: "accent" },
];

// Is section ka subtitle yahan daalo. Khaali ("") chhodoge to subtitle render nahi hoga.
const SUBTITLE = "How we intend to build value for shareholders after the resolution.";

// Hero ke bottom ki glass strip. sectors khaali ([]) chhodoge to strip render nahi hogi.
const TICKER = {
  tagline: "Patient capital. Enduring partnerships.",
  sectors: ["Deep Tech", "Global Trading", "Exhibitions & Promotions", "Distribution & Logistics"],
};

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

// Image load na ho to bhi itne seconds baad animation chal jaye
const FALLBACK_START = 1.2;

const HeroSection = function () {
  const root = useRef(null);
  const tlRef = useRef(null);
  const imgLoaded = useRef(false);

  const showTicker = TICKER.sectors.length > 0;

  useGSAP(
    function () {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, function () {
        const lines = q('[data-anim="line"]');
        const sub = q('[data-anim="sub"]');
        const ticker = q('[data-anim="ticker"]');

        // Media ka scale(1.12) CSS me hai (first paint se hi), isliye yahan set nahi.
        // Lines CSS se opacity 0 hain; ab unhe mask ke neeche bhej ke visible karo.
        gsap.set(lines, { opacity: 1, yPercent: 115, rotate: 3, transformOrigin: "0% 100%" });

        const tl = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } });

        // 1. media zoom-out settle (clearProps nahi: warna CSS wala 1.12 wapas aa jayega)
        tl.to(q('[data-anim="media"]'), { scale: 1, duration: 1.6, ease: "power3.out" }, 0);

        // 2. eyebrow
        tl.fromTo(
          q('[data-anim="eyebrow"]'),
          { y: 12 },
          { opacity: 1, y: 0, duration: 0.8, clearProps: "transform" },
          0.4
        );

        // 3. headline lines: mask se neeche se upar
        tl.to(
          lines,
          { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.12, clearProps: "transform" },
          0.5
        );

        // 4. description
        if (sub.length) {
          tl.fromTo(
            sub,
            { y: 24 },
            { opacity: 1, y: 0, duration: 1, clearProps: "transform" },
            0.85
          );
        }

        // 5. ticker strip: neeche se fade-up
        if (ticker.length) {
          tl.fromTo(
            ticker,
            { y: 30 },
            { opacity: 1, y: 0, duration: 1, ease: "power3.out", clearProps: "transform" },
            1.1
          );
        }

        tlRef.current = tl;

        // Image pehle hi load ho chuki ho (cache) to turant chalao,
        // warna onLoad chalayega; dono na ho to fallback
        if (imgLoaded.current) tl.play();
        gsap.delayedCall(FALLBACK_START, function () {
          tl.play();
        });

        return function () {
          tlRef.current = null;
        };
      });
    },
    { scope: root }
  );

  const onImageLoad = function () {
    imgLoaded.current = true;
    if (tlRef.current) tlRef.current.play();
  };

  return (
    <section ref={root} className={styles.hero} aria-labelledby="hero-heading">
      {/* ---------- Background ---------- */}
      <div className={styles.bgWrap} aria-hidden="true">
        <div className={styles.media} data-anim="media">
          {/* Next 16 me `priority` ki jagah `preload` prop hai; Next 15 tak `priority` hi rakho */}
          <Image
            className={styles.bg}
            src={BG_IMAGE}
            alt=""
            fill
            priority
            sizes="100vw"
            onLoad={onImageLoad}
          />
        </div>
        <div className={styles.overlay} />
      </div>

      <div className={styles.inner}>
        <div className={styles.content}>
          <p className={styles.eyebrow} data-anim="eyebrow">
            {EYEBROW}
          </p>

          <h1 id="hero-heading" className={styles.title}>
            {TITLE_LINES.map(function (line, i) {
              return (
                <span key={line.text}>
                  <span className={styles.line}>
                    <span
                      className={`${styles.lineInner} ${styles[line.tone]}`}
                      data-anim="line"
                    >
                      {line.text}
                    </span>
                  </span>
                  {/* space: screen reader / copy me "Governance you can rely on." padhe */}
                  {i < TITLE_LINES.length - 1 ? " " : null}
                </span>
              );
            })}
          </h1>
        </div>

        {SUBTITLE ? (
          <div className={styles.bottom}>
            <p className={styles.subtitle} data-anim="sub">
              {SUBTITLE}
            </p>
          </div>
        ) : null}
      </div>

      {/* ---------- Sector ticker (glass strip, hero ke bottom mein, full width) ---------- */}
      {showTicker ? (
        <div className={styles.ticker} data-anim="ticker">
          <div className={styles.tickerInner}>
            {TICKER.tagline ? <p className={styles.tickerTagline}>{TICKER.tagline}</p> : null}

            <ul className={styles.tickerList} aria-label="Our sectors">
              {TICKER.sectors.map(function (name) {
                return (
                  <li key={name} className={styles.tickerItem}>
                    {name}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      ) : null}
    </section>
  );
};

export default HeroSection;