"use client";

import { useRef, useState } from "react";
import styles from "./BusinessActivities.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Content: yahin se edit karo ---------- */
const EYEBROW = "03 / Business Activities";

const titleLines = ["A diversified", "trading outlook."];

const intro =
  "The company’s objects include buying, selling, importing, exporting, marketing and supplying goods in India and elsewhere in the world.";

const activities = [
  {
    id: 1,
    title: "Materials & commodities",
    text: "Polymers, glass, metals, bitumen, chemicals, iron and steel, cement, aluminium and petroleum products.",
  },
  {
    id: 2,
    title: "Technology & equipment",
    text: "Electrical and electronic goods, computer hardware, machinery, tools, laboratory equipment and scientific instruments.",
  },
  {
    id: 3,
    title: "Consumer & agriculture",
    text: "Dry fruits, food provisions, tea, coffee, beverages, textiles, leather, pharmaceuticals and agricultural implements.",
  },
];

const CLIP_HIDDEN = "inset(100% 0% 0% 0% round 2rem)";
const CLIP_FULL = "inset(0% 0% 0% 0% round 2rem)";

/* ---------- Sab kuch JSX ke andar: koi CSS file change nahi ---------- */

// Mask (overflow hidden) wrapper: text neeche se upar slide hota hai
const MASK = {
  display: "block",
  overflow: "hidden",
  padding: "0.05em 0 0.16em",
  margin: "-0.05em 0 -0.16em",
};
const MASK_INNER = { display: "block", transformOrigin: "left bottom" };

/* Initial hidden states: SIRF jab motion allowed ho.
   Ye <style> tag isi component ke andar render hota hai, taaki pehle paint pe flash na aaye. */
const PRE_CSS =
  "@media (prefers-reduced-motion: no-preference){" +
  "[data-ba=hide]{opacity:0}" +
  "}";

const BusinessActivities = function () {
  const root = useRef(null);
  const [active, setActive] = useState(0);

  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);
      const pick = function (sel) {
        return root.current.querySelector(sel);
      };

      /* =====================================================
         A. Header: eyebrow + title (mask lines) + side paragraph
         ===================================================== */
      mm.add("(prefers-reduced-motion: no-preference)", function () {
        gsap.set(q('[data-anim="eyebrow"]'), { y: 12 });
        gsap.set(q('[data-anim="line"]'), { yPercent: 115, rotate: 3, opacity: 1 });
        gsap.set(q('[data-anim="intro"]'), { y: 24 });

        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: pick('[data-anim="eyebrow"]'), start: "top 90%", once: true },
          })
          .to(q('[data-anim="eyebrow"]'), { opacity: 1, y: 0, duration: 0.8, clearProps: "transform" }, 0)
          .to(
            q('[data-anim="line"]'),
            { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.12, clearProps: "transform" },
            0.15
          )
          .to(
            q('[data-anim="intro"]'),
            { opacity: 1, y: 0, duration: 1.1, clearProps: "transform" },
            0.5
          );
      });

      /* =====================================================
         B. Cards: clip reveal -> number mask -> title/text fade
         ===================================================== */
      function addCard(tl, card, pos) {
        const cq = gsap.utils.selector(card);
        tl.to(
          card,
          { opacity: 1, clipPath: CLIP_FULL, duration: 1.2, ease: "power4.inOut", clearProps: "clipPath" },
          pos
        )
          .from(
            cq('[data-anim="cnum"]'),
            { yPercent: 110, duration: 0.9, ease: "power4.out" },
            pos + 0.45
          )
          .from(
            cq('[data-anim="ctitle"]'),
            { opacity: 0, y: 14, duration: 0.8, ease: "power3.out" },
            pos + 0.6
          )
          .from(
            cq('[data-anim="ctext"]'),
            { opacity: 0, y: 14, duration: 0.8, ease: "power3.out" },
            pos + 0.72
          );
      }

      /* Desktop/tablet: teeno cards ek trigger, stagger ke saath */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 901px)",
        function () {
          const cards = gsap.utils.toArray('[data-anim="card"]', root.current);
          gsap.set(cards, { clipPath: CLIP_HIDDEN });
          const tl = gsap.timeline({
            scrollTrigger: { trigger: pick('[data-anim="list"]'), start: "top 88%", once: true },
          });
          cards.forEach(function (card, i) {
            addCard(tl, card, i * 0.15);
          });
        }
      );

      /* Mobile/tablet portrait: cards ek ke neeche ek, har card apne scroll pe */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (max-width: 900px)",
        function () {
          const cards = gsap.utils.toArray('[data-anim="card"]', root.current);
          gsap.set(cards, { clipPath: CLIP_HIDDEN });
          cards.forEach(function (card) {
            const tl = gsap.timeline({
              scrollTrigger: { trigger: card, start: "top 92%", once: true },
            });
            addCard(tl, card, 0);
          });
        }
      );

      return function () {
        mm.revert();
      };
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className={styles.section}
      id="business-activities"
      aria-labelledby="business-activities-heading"
    >
      <style dangerouslySetInnerHTML={{ __html: PRE_CSS }} />

      <div className={styles.inner}>
        <p className={styles.eyebrow} data-anim="eyebrow" data-ba="hide">
          {EYEBROW}
        </p>

        {/* ---------- Title + side paragraph ---------- */}
        <div className={styles.top}>
          <h2 id="business-activities-heading" className={styles.title}>
            {titleLines.map(function (line) {
              return (
                <span key={line} style={MASK}>
                  <span style={MASK_INNER} data-anim="line" data-ba="hide">
                    {line}
                  </span>
                </span>
              );
            })}
          </h2>

          <p className={styles.intro} data-anim="intro" data-ba="hide">
            {intro}
          </p>
        </div>

        {/* ---------- Activity cards ---------- */}
        <ul
          className={styles.list}
          data-anim="list"
          onMouseLeave={function () {
            setActive(0);
          }}
        >
          {activities.map(function (item, index) {
            return (
              <li
                key={item.id}
                className={`${styles.card} ${
                  active === index ? styles.cardActive : ""
                }`}
                tabIndex={0}
                data-anim="card"
                data-ba="hide"
                onMouseEnter={function () {
                  setActive(index);
                }}
                onFocus={function () {
                  setActive(index);
                }}
              >
                <span className={styles.fill} aria-hidden="true" />

                <span className={styles.number}>
                  <span className={styles.mask}>
                    <span className={styles.maskInner} data-anim="cnum">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                </span>

                <h3 className={styles.cardTitle} data-anim="ctitle">
                  {item.title}
                </h3>

                <p className={styles.cardText} data-anim="ctext">
                  {item.text}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default BusinessActivities;