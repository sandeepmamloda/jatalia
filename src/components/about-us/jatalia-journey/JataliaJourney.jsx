"use client";

import { useRef } from "react";
import styles from "./JataliaJourney.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Content: yahin se edit karo ---------- */
const EYEBROW = "02 / Jatalia Journey";

// har item ek line (mask animation ke liye)
const titleLines = ["From resolution", "to renewal."];

// ek hi line: subtitle column me apne aap wrap hogi (design jaisa)
const subtitleLines = ["Upcoming steps and milestones under the Resolution Plan."];

// year: card ke upar wali date
const milestones = [
  {
    id: 1,
    year: "29.10.2026",
    title: "Working capital",
    text: "INR 3,00,00,000 working capital contribution received from Norfolk Technology Services Limited",
  },
  {
    id: 2,
    year: "06.10.2026",
    title: "Bank Account",
    text: "New bank account opened, operated by the new Board",
  },
  {
    id: 3,
    year: "24.09.2026",
    title: "Appointment and Cessation",
    text: "Ms. Manshi Gandhi appointed Company Secretary and Compliance Officer Cessation of erstwhile directors recorded with MCA.",
  },
  {
    id: 4,
    year: "08.09.2026",
    title: "Appointment",
    text: "Appointment of the new directors intimated to BSE under Regulation 30",
  },
  {
    id: 5,
    year: "July 2026",
    title: "Settlement",
    text: "All payments to financial and operational creditors and CIRP costs under the plan completed",
  },
  {
    id: 6,
    year: "09.07.2026",
    title: "Order Received",
    text: "Resolution Plan approved by the Hon'ble NCLT; nominees of Norfolk appointed directors",
  },
];

// Cards ke neeche chhote notes. Khaali ([]) chhodoge to render nahi honge.
const footnotes = [];

const CLIP_HIDDEN = "inset(100% 0% 0% 0% round 2rem)";
const CLIP_FULL = "inset(0% 0% 0% 0% round 2rem)";

// hover pe text colors (active = red card -> white text, baaki = pink card -> black text)
const ACTIVE_TEXT = "rgba(255, 255, 255, 1)";
const IDLE_TEXT = "rgba(0, 0, 0, 1)";

/* ---------- Sab kuch JSX ke andar: koi CSS file change nahi ---------- */

// Mask (overflow hidden) wrapper: text line neeche se upar slide hoti hai
const MASK = {
  display: "block",
  overflow: "hidden",
  padding: "0.05em 0 0.16em",
  margin: "-0.05em 0 -0.16em",
};
const MASK_INNER = { display: "block", transformOrigin: "left bottom" };

// Card hover fill (red) ke liye
const CARD_STYLE = { position: "relative", overflow: "hidden" };
const FILL_STYLE = {
  position: "absolute",
  inset: 0,
  background: "rgba(237, 56, 56, 1)",
  transformOrigin: "bottom",
  pointerEvents: "none",
};
const ABOVE_FILL = { position: "relative" };

/* Initial hidden states: SIRF jab motion allowed ho.
   Ye <style> tag isi component ke andar render hota hai, taaki pehle paint pe flash na aaye. */
const PRE_CSS =
  "@media (prefers-reduced-motion: no-preference){" +
  "[data-jj=hide]{opacity:0}" +
  "}";

const JataliaJourney = function () {
  const root = useRef(null);

  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);
      const pick = function (sel) {
        return root.current.querySelector(sel);
      };

      // Fill ki starting state: pehla card red, baaki band
      q('[data-anim="card"]').forEach(function (card, i) {
        gsap.set(card.querySelector('[data-anim="cfill"]'), { scaleY: i === 0 ? 1 : 0 });
      });

      /* =====================================================
         A. Header: eyebrow + title + subtitle (mask lines)
         ===================================================== */
      mm.add("(prefers-reduced-motion: no-preference)", function () {
        gsap.set(q('[data-anim="eyebrow"]'), { y: 12 });
        gsap.set(q('[data-anim="line"]'), { yPercent: 115, rotate: 3, opacity: 1 });
        gsap.set(q('[data-anim="sline"]'), { yPercent: 115, opacity: 1 });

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
            q('[data-anim="sline"]'),
            { yPercent: 0, duration: 1, stagger: 0.1, clearProps: "transform" },
            0.55
          );
      });

      /* =====================================================
         B. Cards: clip reveal -> year mask -> title/text fade
         ===================================================== */
      function addCard(tl, card, pos) {
        const cq = gsap.utils.selector(card);
        tl.to(
          card,
          { opacity: 1, clipPath: CLIP_FULL, duration: 1.1, ease: "power4.inOut", clearProps: "clipPath" },
          pos
        )
          .from(
            cq('[data-anim="cyear"]'),
            { yPercent: 110, duration: 0.9, ease: "power4.out" },
            pos + 0.4
          )
          .from(
            cq('[data-anim="ctitle"]'),
            { opacity: 0, y: 14, duration: 0.8, ease: "power3.out" },
            pos + 0.55
          )
          .from(
            cq('[data-anim="cdesc"]'),
            { opacity: 0, y: 14, duration: 0.8, ease: "power3.out" },
            pos + 0.68
          );
      }

      /* Desktop/tablet: saare cards ek trigger, stagger ke saath */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 769px)",
        function () {
          const cards = gsap.utils.toArray('[data-anim="card"]', root.current);
          gsap.set(cards, { clipPath: CLIP_HIDDEN });
          const tl = gsap.timeline({
            scrollTrigger: { trigger: pick('[data-anim="cards"]'), start: "top 88%", once: true },
          });
          cards.forEach(function (card, i) {
            addCard(tl, card, i * 0.13);
          });
          if (q('[data-anim="notes"]').length) {
            tl.to(
              q('[data-anim="notes"]'),
              { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
              0.9
            );
          }
        }
      );

      /* Mobile: cards ek ke neeche ek, har card apne scroll pe */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (max-width: 768px)",
        function () {
          const cards = gsap.utils.toArray('[data-anim="card"]', root.current);
          gsap.set(cards, { clipPath: CLIP_HIDDEN });
          cards.forEach(function (card) {
            const tl = gsap.timeline({
              scrollTrigger: { trigger: card, start: "top 92%", once: true },
            });
            addCard(tl, card, 0);
          });
          if (pick('[data-anim="notes"]')) {
            gsap.to(q('[data-anim="notes"]'), {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: { trigger: pick('[data-anim="notes"]'), start: "top 95%", once: true },
            });
          }
        }
      );

      // notes ki starting state (motion allowed hone par)
      mm.add("(prefers-reduced-motion: no-preference)", function () {
        if (q('[data-anim="notes"]').length) gsap.set(q('[data-anim="notes"]'), { y: 12 });
      });

      /* =====================================================
         C. Hover (sirf mouse wale devices):
            jis card pe hover, wahan red fill; mouse bahar to wapas 1987
         ===================================================== */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
        function () {
          const cleanups = [];
          const list = pick('[data-anim="cards"]');
          const cards = gsap.utils.toArray('[data-anim="card"]', root.current);

          const setActive = function (active) {
            cards.forEach(function (card, j) {
              const on = j === active;
              const cq = gsap.utils.selector(card);
              gsap.to(card.querySelector('[data-anim="cfill"]'), {
                scaleY: on ? 1 : 0,
                duration: 0.6,
                ease: "power4.out",
                overwrite: "auto",
              });
              gsap.to(cq('[data-anim="cyear"], [data-anim="ctitle"]'), {
                color: on ? ACTIVE_TEXT : IDLE_TEXT,
                duration: 0.4,
                overwrite: "auto",
              });
              gsap.to(cq('[data-anim="cdesc"]'), {
                color: on ? ACTIVE_TEXT : IDLE_TEXT,
                duration: 0.4,
                overwrite: "auto",
              });
            });
          };

          cards.forEach(function (card, i) {
            const onEnter = function () {
              setActive(i);
            };
            card.addEventListener("mouseenter", onEnter);
            cleanups.push(function () {
              card.removeEventListener("mouseenter", onEnter);
            });
          });

          const onLeave = function () {
            setActive(0);
          };
          list.addEventListener("mouseleave", onLeave);
          cleanups.push(function () {
            list.removeEventListener("mouseleave", onLeave);
          });

          return function () {
            cleanups.forEach(function (fn) {
              fn();
            });
          };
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
      id="journey"
      aria-labelledby="jatalia-journey-heading"
    >
      <style dangerouslySetInnerHTML={{ __html: PRE_CSS }} />

      <div className={styles.inner}>
        <p className={styles.eyebrow} data-anim="eyebrow" data-jj="hide">
          {EYEBROW}
        </p>

        {/* ---------- Title + subtitle ---------- */}
        <div className={styles.top}>
          <h2 id="jatalia-journey-heading" className={styles.title}>
            {titleLines.map(function (line) {
              return (
                <span key={line} style={MASK}>
                  <span style={MASK_INNER} data-anim="line" data-jj="hide">
                    {line}
                  </span>
                </span>
              );
            })}
          </h2>

          <p className={styles.subtitle}>
            {subtitleLines.map(function (line) {
              return (
                <span key={line} style={MASK}>
                  <span style={MASK_INNER} data-anim="sline" data-jj="hide">
                    {line}
                  </span>
                </span>
              );
            })}
          </p>
        </div>

        {/* ---------- Milestone cards ---------- */}
        <ul className={styles.cards} data-anim="cards">
          {milestones.map(function (item, i) {
            return (
              <li
                key={item.id}
                className={`${styles.card} ${i === 0 ? styles.first : ""}`}
                style={CARD_STYLE}
                data-anim="card"
                data-jj="hide"
              >
                <span
                  className={styles.fill}
                  data-anim="cfill"
                  style={FILL_STYLE}
                  aria-hidden="true"
                />
                <h3 className={styles.year} style={ABOVE_FILL}>
                  <span style={MASK}>
                    <span style={MASK_INNER} data-anim="cyear">
                      {item.year}
                    </span>
                  </span>
                </h3>
                <p className={styles.cardTitle} style={ABOVE_FILL} data-anim="ctitle">
                  {item.title}
                </p>
                <p className={styles.cardText} style={ABOVE_FILL} data-anim="cdesc">
                  {item.text}
                </p>
              </li>
            );
          })}
        </ul>

        {/* ---------- Footnotes (khaali ho toh render nahi) ---------- */}
        {footnotes.length > 0 ? (
          <ul className={styles.notes} data-anim="notes" data-jj="hide">
            {footnotes.map(function (note) {
              return (
                <li key={note} className={styles.note}>
                  {note}
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>
    </section>
  );
};

export default JataliaJourney;