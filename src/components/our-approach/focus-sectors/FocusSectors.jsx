"use client";

import { Fragment, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./FocusSectors.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Content: yahin se edit karo ---------- */
const EYEBROW = "4.1 Our Focus Sectors";

// Title ke do hisse: desktop pe ek line, mobile pe naturally wrap
const TITLE_PARTS = ["Different sectors.", "One vision."];

const SUBTITLE =
  "The Company intends to grow as an operating holding company that acquires, builds and partners with businesses in four sectors:";

const sectors = [
  {
    id: "deep-tech",
    num: "01",
    title: "Deep tech",
    tagline: "Building the platforms of tomorrow.",
    text: "Software, data, AI, and engineering infrastructure designed for long-term scalability.",
  },
  {
    id: "fintech",
    num: "02",
    title: "Global Trading",
    tagline: "Making capital move smarter.",
    text: "International sourcing, commodity exchange, and cross-border commercial operations",
  },
  {
    id: "defence-tech",
    num: "03",
    title: "Exhibitions & Promotions",
    tagline: "Securing what matters.",
    text: "Trade shows, corporate showcases, and structured market outreach programs.",
  },
  {
    id: "manufacturing",
    num: "04",
    title: "Distribution & Logistics",
    tagline: "Making in India, for the world.",
    text: "Warehousing, freight management, and end-to-end supply chain networks.",
  },
];

const NOTE =
  "Future activities are subject to the approval of shareholders and applicable regulators.";

/* ---------- Media queries (CSS breakpoints ke saath match) ---------- */
const MOTION_OK = "(prefers-reduced-motion: no-preference)";
const DESKTOP = "(min-width: 1201px)"; // 4 cards ek row me
const TABLET_DOWN = "(max-width: 1200px)"; // 2 ya 1 column

// Clip-path ka radius card ke actual CSS radius se aata hai (breakpoint pe jump nahi)
const clip = function (topPct, radius) {
  return "inset(" + topPct + "% 0% 0% 0% round " + radius + ")";
};

const FocusSectors = function () {
  const root = useRef(null);

  useGSAP(
    function () {
      const el = root.current;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      /* =====================================================
         A. Header: eyebrow -> title (mask) -> subtitle
         ===================================================== */
      mm.add(MOTION_OK, function () {
        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: q('[data-anim="head"]')[0], start: "top 85%", once: true },
          })
          .fromTo(
            q('[data-anim="eyebrow"]'),
            { y: 12 },
            { opacity: 1, y: 0, duration: 0.8, clearProps: "transform" },
            0
          )
          .fromTo(
            q('[data-anim="tpart"]'),
            { yPercent: 110, rotate: 2 },
            { opacity: 1, yPercent: 0, rotate: 0, duration: 1.2, stagger: 0.12, clearProps: "transform" },
            0.1
          )
          .fromTo(
            q('[data-anim="sub"]'),
            { y: 16 },
            { opacity: 1, y: 0, duration: 1, clearProps: "transform" },
            0.45
          );
      });

      /* =====================================================
         B. Cards: clip reveal -> number mask -> text fade
         ===================================================== */
      function revealCard(tl, card, at) {
        const cq = gsap.utils.selector(card);
        const radius = getComputedStyle(card).borderRadius;

        tl.fromTo(
          card,
          { clipPath: clip(100, radius) },
          {
            opacity: 1,
            clipPath: clip(0, radius),
            duration: 1.1,
            ease: "power4.inOut",
            clearProps: "clipPath",
          },
          at
        )
          .from(cq('[data-anim="num"]'), { yPercent: 110, duration: 0.9, ease: "power4.out" }, at + 0.4)
          .from(
            cq('[data-anim="reveal"]'),
            { opacity: 0, y: 14, duration: 0.8, ease: "power3.out", stagger: 0.1, clearProps: "transform" },
            at + 0.5
          );
      }

      // Desktop: chaaron cards ek row me, ek trigger + stagger
      mm.add(MOTION_OK + " and " + DESKTOP, function () {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: q('[data-anim="cards"]')[0], start: "top 85%", once: true },
        });
        q('[data-anim="card"]').forEach(function (card, i) {
          revealCard(tl, card, i * 0.13);
        });
      });

      // Tablet/mobile: har card apne scroll pe (neeche wale cards off-screen animate nahi honge)
      mm.add(MOTION_OK + " and " + TABLET_DOWN, function () {
        q('[data-anim="card"]').forEach(function (card) {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: card, start: "top 90%", once: true },
          });
          revealCard(tl, card, 0);
        });
      });

      /* =====================================================
         C. Footnote: text fade + red bar grow
         ===================================================== */
      mm.add(MOTION_OK, function () {
        gsap
          .timeline({
            scrollTrigger: { trigger: q('[data-anim="note"]')[0], start: "top 95%", once: true },
          })
          .fromTo(
            q('[data-anim="note"]'),
            { y: 12 },
            { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", clearProps: "transform" }
          )
          .fromTo(
            q('[data-anim="bar"]'),
            { scaleY: 0 },
            { scaleY: 1, duration: 0.6, ease: "power3.out", clearProps: "transform" },
            0.15
          );
      });

      /* =====================================================
         D. Hover (sirf mouse wale devices):
            jis card pe hover, usme pink fill; mouse bahar to wapas card 01.
            Reduced motion me bhi chalta hai, bas bina animation ke.
         ===================================================== */
      mm.add(
        {
          fine: "(hover: hover) and (pointer: fine)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        function (ctx) {
          const { fine, reduce } = ctx.conditions;
          if (!fine) return;

          const list = q('[data-anim="cards"]')[0];
          const cards = q('[data-anim="card"]');
          const fills = q('[data-anim="fill"]');
          const duration = reduce ? 0 : 0.6;

          // ctx.add: baad me (event se) bane tweens bhi isi context me record hote hain,
          // isliye revert pe sab saaf ho jata hai
          ctx.add("setActive", function (active) {
            fills.forEach(function (fill, j) {
              gsap.to(fill, {
                scaleY: j === active ? 1 : 0,
                duration: duration,
                ease: "power4.out",
                overwrite: "auto",
              });
            });
          });

          const offs = cards.map(function (card, i) {
            const onEnter = function () {
              ctx.setActive(i);
            };
            card.addEventListener("mouseenter", onEnter);
            return function () {
              card.removeEventListener("mouseenter", onEnter);
            };
          });

          const onLeave = function () {
            ctx.setActive(0);
          };
          list.addEventListener("mouseleave", onLeave);

          return function () {
            offs.forEach(function (off) {
              off();
            });
            list.removeEventListener("mouseleave", onLeave);
          };
        }
      );

      // Fonts load hone ke baad layout badalta hai -> trigger positions dobara naapo
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
          ScrollTrigger.refresh();
        });
      }
      // mm.revert() ki zarurat nahi: useGSAP unmount pe poora context revert karta hai
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className={styles.section}
      id="focus-sectors"
      aria-labelledby="focus-sectors-heading"
    >
      <div className={styles.inner}>
        {/* ---------- Header ---------- */}
        <header className={styles.head} data-anim="head">
          <p className={styles.eyebrow} data-anim="eyebrow" data-hide>
            {EYEBROW}
          </p>

          <h2 id="focus-sectors-heading" className={styles.title}>
            {TITLE_PARTS.map(function (part, i) {
              return (
                <Fragment key={part}>
                  <span className={styles.mask}>
                    <span className={styles.maskInner} data-anim="tpart" data-hide>
                      {part}
                    </span>
                  </span>
                  {i < TITLE_PARTS.length - 1 ? " " : null}
                </Fragment>
              );
            })}
          </h2>

          <p className={styles.subtitle} data-anim="sub" data-hide>
            {SUBTITLE}
          </p>
        </header>

        {/* ---------- Sector cards ---------- */}
        <ol className={styles.cards} data-anim="cards">
          {sectors.map(function (item) {
            return (
              <li key={item.id} className={styles.card} data-anim="card" data-hide>
                <span className={styles.fill} data-anim="fill" aria-hidden="true" />

                {/* number sirf visual hai; <ol> khud order batata hai */}
                <span className={styles.numMask} aria-hidden="true">
                  <span className={styles.num} data-anim="num">
                    {item.num}
                  </span>
                </span>

                <div className={styles.body}>
                  <h3 className={styles.cardTitle} data-anim="reveal">
                    {item.title}
                  </h3>
                  <p className={styles.tagline} data-anim="reveal">
                    {item.tagline}
                  </p>
                  <p className={styles.cardText} data-anim="reveal">
                    {item.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        {/* ---------- Footnote ---------- */}
        <p className={styles.note} data-anim="note" data-hide>
          <span className={styles.bar} data-anim="bar" aria-hidden="true" />
          <span>{NOTE}</span>
        </p>
      </div>
    </section>
  );
};

export default FocusSectors;