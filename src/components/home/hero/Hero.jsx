"use client";

import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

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

/* ---------- Ticker: yahin se edit karo ----------
   tagline : left side ka chhota text (khaali "" chhodoge to render nahi hoga)
   sectors : right side ke naam (phone pe 2 x 2 grid, isliye even number best) */
const TICKER = {
  tagline: "Patient capital. Enduring partnerships.",
  sectors: ["Deep Tech", "Global Trading", "Exhibitions & Promotions", "Distribution & Logistics"],
};

const CARD_HIDDEN = "inset(100% 0% 0% 0% round 1rem)";
const CARD_SHOWN = "inset(0% 0% 0% 0% round 1rem)";

/* Breakpoints (CSS ke saath match):
   - >= 769px : 2 column layout (liquid panel + stat card RIGHT me) -> intro ke saath animate
   - <= 768px : single column (mobile) -> apne scroll pe animate */
const MQ_WIDE = "(prefers-reduced-motion: no-preference) and (min-width: 769px)";
const MQ_NARROW = "(prefers-reduced-motion: no-preference) and (max-width: 768px)";

const Hero = function () {
  const root = useRef(null);
  const sideRef = useRef(null);

  /* Liquid glass (SVG filter in backdrop-filter) sirf Chromium (Chrome/Edge/Brave)
     me chalta hai. Baaki browsers me fallback glass dikhega. */
  useEffect(function () {
    const ua = navigator.userAgent;
    const isChromium = /Chrome\//.test(ua) && !/OPR\//.test(ua);
    if (isChromium && sideRef.current) {
      sideRef.current.classList.add(styles.liquid);
    }
  }, []);

  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);

      /* =====================================================
         A. INTRO (side panel + stat ko chhod ke, wo neeche alag hain)
         ===================================================== */
      mm.add("(prefers-reduced-motion: no-preference)", function () {
        const lines = q('[data-anim="line"], [data-anim="linelime"]');

        gsap.set(q('[data-anim="media"]'), { scale: 1.12 });
        gsap.set(lines, { opacity: 1, yPercent: 115, rotate: 3, transformOrigin: "0% 100%" });
        gsap.set(q('[data-anim="eyebrow"]'), { y: 12 });
        gsap.set(q('[data-anim="sub"]'), { y: 24 });
        gsap.set(q('[data-anim="cta"]'), { y: 20, scale: 0.92 });
        gsap.set(q('[data-anim="explore"]'), { y: 10 });
        gsap.set(q('[data-anim="ticker"]'), { y: 30 });

        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        // 1. video zoom-out settle
        tl.to(q('[data-anim="media"]'), { scale: 1, duration: 1.6, ease: "power3.out" }, 0);

        // 2. eyebrow
        tl.to(
          q('[data-anim="eyebrow"]'),
          { opacity: 1, y: 0, duration: 0.8, clearProps: "transform" },
          0.4
        );

        // 3. headline lines
        tl.to(
          lines,
          { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.12, clearProps: "transform" },
          0.5
        );

        // 4. subtitle
        tl.to(
          q('[data-anim="sub"]'),
          { opacity: 1, y: 0, duration: 1, clearProps: "transform" },
          0.85
        );

        // 5. CTA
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

        // 6. explore + arrow bob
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

        // 7. ticker strip
        tl.to(
          q('[data-anim="ticker"]'),
          { opacity: 1, y: 0, duration: 1, ease: "power3.out", clearProps: "transform" },
          1.4
        );
      });

      /* =====================================================
         B. SIDE PANEL
         ===================================================== */

      /* Desktop + Tablet (>= 769px): right se slide-in (intro ke saath) */
      mm.add(MQ_WIDE, function () {
        const sideEl = q('[data-anim="side"]');
        gsap.set(sideEl, { x: 40 });
        gsap.to(sideEl, {
          opacity: 1,
          x: 0,
          duration: 1.1,
          delay: 1.0,
          ease: "power3.out",
          clearProps: "transform",
        });
      });

      /* Mobile (<= 768px): neeche se fade-up, apne scroll pe */
      mm.add(MQ_NARROW, function () {
        const sideEl = root.current.querySelector('[data-anim="side"]');
        gsap.set(sideEl, { y: 30 });

        gsap.to(sideEl, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: sideEl, start: "top 92%", once: true },
        });
      });

      /* =====================================================
         C. STAT CARD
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

      /* Desktop + Tablet: intro ke saath */
      mm.add(MQ_WIDE, function () {
        const statEl = root.current.querySelector('[data-anim="stat"]');
        gsap.set(statEl, { clipPath: CARD_HIDDEN });
        const tl = gsap.timeline({ delay: 1.2 });
        addStat(tl, statEl, 0);
      });

      /* Mobile: apne scroll pe reveal */
      mm.add(MQ_NARROW, function () {
        const statEl = root.current.querySelector('[data-anim="stat"]');
        gsap.set(statEl, { clipPath: CARD_HIDDEN });

        const inView = statEl.getBoundingClientRect().top < window.innerHeight * 0.9;
        const tl = gsap.timeline({
          scrollTrigger: { trigger: statEl, start: "top 90%", once: true },
        });
        addStat(tl, statEl, inView ? 1.2 : 0.2);
      });

      return function () {
        mm.revert();
      };
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.hero}>
      {/* Liquid glass filter: chromatic displacement (R/G/B alag-alag shift) */}
      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <filter
            id="liquidGlass"
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.010 0.016"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="3" result="map" />

            <feDisplacementMap in="SourceGraphic" in2="map" scale="64" xChannelSelector="R" yChannelSelector="G" result="dispR" />
            <feColorMatrix in="dispR" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="chanR" />

            <feDisplacementMap in="SourceGraphic" in2="map" scale="56" xChannelSelector="R" yChannelSelector="G" result="dispG" />
            <feColorMatrix in="dispG" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="chanG" />

            <feDisplacementMap in="SourceGraphic" in2="map" scale="48" xChannelSelector="R" yChannelSelector="G" result="dispB" />
            <feColorMatrix in="dispB" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="chanB" />

            <feBlend in="chanR" in2="chanG" mode="screen" result="rg" />
            <feBlend in="rg" in2="chanB" mode="screen" />
          </filter>
        </defs>
      </svg>

      {/* Background video */}
      <div className={styles.mediaWrap}>
        <div className={styles.media} data-anim="media">
          <video
            className={styles.bg}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/images/home/hero-poster.jpg"
            aria-hidden="true"
            disablePictureInPicture
          >
            <source src="/videos/home.mp4" type="video/mp4" />
          </video>
        </div>
        <div className={styles.overlay} />
      </div>

      {/* Layout:
          - >= 769px : 2 columns -> .main (LEFT: heading + subtitle/CTA/explore)
                                    .rightCol (RIGHT: liquid panel upar, stat card neeche)
          - <= 768px : wrappers "display: contents" ho jate hain, aur order se
                       subtitle -> CTA -> stat -> explore -> panel ban jata hai */}
      <div className={styles.inner}>
        <div className={styles.main}>
          <div className={styles.content}>
            <p className={styles.eyebrow} data-anim="eyebrow">
              The Future Starts Here
            </p>

            <h1 className={styles.title}>
              <span className={styles.line}>
                <span className={`${styles.lineInner} ${styles.white}`} data-anim="line">
                  A new vision.
                </span>
              </span>
              <span className={styles.line}>
                <span className={`${styles.lineInner} ${styles.lime}`} data-anim="linelime">
                  Lasting value.
                </span>
              </span>
            </h1>
          </div>

          <div className={styles.left}>
            <p className={styles.subtitle} data-anim="sub">
              Restructured under an NCLT-approved Resolution Plan, Jatalia Global{" "}
              <br />
              Ventures Limited is building a disciplined holding platform under new
              management.
            </p>

            <div className={styles.ctaWrap} data-anim="cta">
              <Link href="/about-us" className={styles.cta}>
                <span>Discover our journey ↗</span>
              </Link>
            </div>

            {/* href ko apne target section ki id se match karo */}
            <a href="#share" className={styles.explore} data-anim="explore">
              <span>Explore Share</span>
              <span className={styles.exploreArrow} data-anim="exploreArrow">
                <ArrowDown />
              </span>
            </a>
          </div>
        </div>

        <div className={styles.rightCol}>
          {/* Side panel / disclaimer (liquid glass) */}
          <aside className={styles.sideWrap}>
            <div ref={sideRef} className={styles.side} data-anim="side">
              <p className={styles.sideTitle}>Jatalia Global Ventures Limited</p>
              <p className={styles.sideStatus}>(Under Plan Implementation)</p>
              <p className={styles.sideCin}>CIN: L74110DL1987PLC350280</p>

              <p className={styles.sideText}>
                Resolution Plan approved vide order dated 09.07.2026 passed by NCLT New
                Delhi Bench (Court-II) in CP No. IB-263/ND/2023.
              </p>
              <p className={styles.sideText}>
                Acquisition Date under the Approved Resolution Plan: 29.10.2026.
              </p>
              <p className={styles.sideText}>
                The Company is under the control and management of its new Board of
                Directors. Implementation of the Approved Resolution Plan is in progress.
              </p>
            </div>
          </aside>

          <div className={styles.stat} data-anim="stat">
            <span className={styles.statNumber} data-anim="snum">
              04
            </span>
            <div className={styles.statText}>
              <span className={styles.statLabel} data-anim="slabel">
                Complementary sectors
              </span>
              <p className={styles.statHeading}>
                <span className={styles.maskLine}>
                  <span className={styles.maskInner} data-anim="sline">
                    Different sectors.
                  </span>
                </span>
                <span className={styles.maskLine}>
                  <span className={styles.maskInner} data-anim="sline">
                    One vision.
                  </span>
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sector ticker (glass strip) */}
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
    </section>
  );
};

export default Hero;