"use client";

import { Fragment, useRef } from "react";
import styles from "./WhoWeAre.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Content: yahin se edit karo ---------- */
const EYEBROW = "01 / Who we are";

const titleLines = ["An evolving business.", "A continuing journey."];

const badgeLines = ["Established in 1987.", "Listed on the BSE."];
const badgeNote = "Formerly Aashee Infotech Limited";

const paraLeft =
  "Jatalia Global Ventures Limited was incorporated in 1987 as S.R. Oils and Fats Limited, with the main object of manufacturing edible oil. The company issued shares to the public in 1994; its shares are listed on the Bombay Stock Exchange.";

const paraRight =
  "In 2007, the company became Aashee Infotech Limited, with activities in computer hardware and software. Following the merger approved by the NCLT on 8 June 2018, it became Jatalia Global Ventures Limited. Its objects now include trading in polymers, glass, metals, bitumen and dry fruits.";

const paragraphs = [paraLeft, paraRight];

const milestones = [
  { id: 1, year: "1987", text: "Incorporated as S.R. Oils and Fats Limited" },
  { id: 2, year: "1994", text: "Shares issued to the public" },
  { id: 3, year: "2018", text: "Merger approved by the NCLT" },
];

const CLIP_HIDDEN = "inset(100% 0% 0% 0% round 2rem)";
const CLIP_FULL = "inset(0% 0% 0% 0% round 2rem)";

/* ---------- Sab kuch JSX ke andar: koi CSS file change nahi ---------- */

// Mask (overflow hidden) wrapper: text line neeche se upar slide hoti hai
const MASK = {
  display: "block",
  overflow: "hidden",
  padding: "0.05em 0 0.16em",
  margin: "-0.05em 0 -0.16em",
};
const MASK_INNER = { display: "block", transformOrigin: "left bottom" };

// Milestone card hover fill (lime) ke liye
const CARD_STYLE = { position: "relative", overflow: "hidden" };
const FILL_STYLE = {
  position: "absolute",
  inset: 0,
  background: "rgba(219, 239, 156, 1)",
  transformOrigin: "bottom",
  pointerEvents: "none",
};
const ABOVE_FILL = { position: "relative" };

/* Initial hidden states: SIRF jab motion allowed ho (reduced-motion wale users ko sab seedha dikhta hai).
   Ye <style> tag isi component ke andar render hota hai, taaki pehle paint pe flash na aaye. */
const PRE_CSS =
  "@media (prefers-reduced-motion: no-preference){" +
  "[data-wwa=hide]{opacity:0}" +
  "[data-wwa=dim]{opacity:.2}" +
  "}";

const WhoWeAre = function () {
  const root = useRef(null);

  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);
      const pick = function (sel) {
        return root.current.querySelector(sel);
      };

      // Milestone cards ka lime fill shuru mein band (neeche collapsed)
      gsap.set(q('[data-anim="mfill"]'), { scaleY: 0 });

      /* =====================================================
         A. Header: eyebrow + title (mask lines)
         ===================================================== */
      mm.add("(prefers-reduced-motion: no-preference)", function () {
        gsap.set(q('[data-anim="eyebrow"]'), { y: 12 });
        gsap.set(q('[data-anim="line"]'), { yPercent: 115, rotate: 3, opacity: 1 });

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
          );
      });

      /* =====================================================
         B. Paragraphs: scroll ke saath word-by-word "reading" reveal.
            Final look same rehta hai (dark green), sirf opacity 0.2 -> 1
         ===================================================== */
      mm.add("(prefers-reduced-motion: no-preference)", function () {
        gsap.fromTo(
          q('[data-anim="word"]'),
          { opacity: 0.2 },
          {
            opacity: 1,
            ease: "none",
            duration: 0.5,
            stagger: 0.06,
            scrollTrigger: {
              trigger: pick('[data-anim="paras"]'),
              start: "top 85%",
              end: "bottom 55%",
              scrub: true,
            },
          }
        );
      });

      /* =====================================================
         C. Badge card: clip reveal -> text lines mask -> label
         ===================================================== */
      function addBadge(tl, pos) {
        tl.to(
          q('[data-anim="badge"]'),
          { opacity: 1, clipPath: CLIP_FULL, duration: 1.2, ease: "power4.inOut", clearProps: "clipPath" },
          pos
        )
          .from(
            q('[data-anim="bline"]'),
            { yPercent: 110, duration: 0.9, stagger: 0.1, ease: "power4.out" },
            pos + 0.5
          )
          .from(
            q('[data-anim="blabel"]'),
            { opacity: 0, y: 12, duration: 0.8, ease: "power3.out" },
            pos + 0.85
          );
      }

      /* Desktop: header ke saath, side-by-side */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 1101px)",
        function () {
          gsap.set(q('[data-anim="badge"]'), { clipPath: CLIP_HIDDEN });
          const tl = gsap.timeline({
            scrollTrigger: { trigger: pick('[data-anim="top"]'), start: "top 80%", once: true },
          });
          addBadge(tl, 0.3);
        }
      );

      /* Tablet/Mobile: card neeche aa jaata hai, apne scroll pe */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (max-width: 1100px)",
        function () {
          gsap.set(q('[data-anim="badge"]'), { clipPath: CLIP_HIDDEN });
          const tl = gsap.timeline({
            scrollTrigger: { trigger: pick('[data-anim="badge"]'), start: "top 90%", once: true },
          });
          addBadge(tl, 0);
        }
      );

      /* =====================================================
         D. Milestone cards (clip reveal, year mask, text fade)
         ===================================================== */
      function addMilestone(tl, card, pos) {
        const cq = gsap.utils.selector(card);
        tl.to(
          card,
          { opacity: 1, clipPath: CLIP_FULL, duration: 1.1, ease: "power4.inOut", clearProps: "clipPath" },
          pos
        )
          .from(
            cq('[data-anim="myear"]'),
            { yPercent: 110, duration: 0.9, ease: "power4.out" },
            pos + 0.4
          )
          .from(
            cq('[data-anim="mtext"]'),
            { opacity: 0, y: 14, duration: 0.8, ease: "power3.out" },
            pos + 0.55
          );
      }

      /* Desktop/tablet: teeno cards ek trigger, stagger ke saath */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 769px)",
        function () {
          const cards = gsap.utils.toArray('[data-anim="milestone"]', root.current);
          gsap.set(cards, { clipPath: CLIP_HIDDEN });
          const tl = gsap.timeline({
            scrollTrigger: { trigger: pick('[data-anim="timeline"]'), start: "top 88%", once: true },
          });
          cards.forEach(function (card, i) {
            addMilestone(tl, card, i * 0.15);
          });
        }
      );

      /* Mobile: cards ek ke neeche ek, har card apne scroll pe */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (max-width: 768px)",
        function () {
          const cards = gsap.utils.toArray('[data-anim="milestone"]', root.current);
          gsap.set(cards, { clipPath: CLIP_HIDDEN });
          cards.forEach(function (card) {
            const tl = gsap.timeline({
              scrollTrigger: { trigger: card, start: "top 92%", once: true },
            });
            addMilestone(tl, card, 0);
          });
        }
      );

      /* =====================================================
         E. Hover (sirf mouse wale devices): milestone cards pe lime fill
         ===================================================== */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
        function () {
          const cleanups = [];

          gsap.utils.toArray('[data-anim="milestone"]', root.current).forEach(function (card) {
            const fill = card.querySelector('[data-anim="mfill"]');
            if (!fill) return;

            const fillIn = function () {
              gsap.to(fill, { scaleY: 1, duration: 0.6, ease: "power4.out", overwrite: "auto" });
            };
            const fillOut = function () {
              gsap.to(fill, { scaleY: 0, duration: 0.6, ease: "power4.out", overwrite: "auto" });
            };

            card.addEventListener("mouseenter", fillIn);
            card.addEventListener("mouseleave", fillOut);
            cleanups.push(function () {
              card.removeEventListener("mouseenter", fillIn);
              card.removeEventListener("mouseleave", fillOut);
            });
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
      id="who-we-are"
      aria-labelledby="who-we-are-heading"
    >
      <style dangerouslySetInnerHTML={{ __html: PRE_CSS }} />

      <div className={styles.inner}>
        <p className={styles.eyebrow} data-anim="eyebrow" data-wwa="hide">
          {EYEBROW}
        </p>

        {/* ---------- Title + lime badge ---------- */}
        <div className={styles.top} data-anim="top">
          <h2 id="who-we-are-heading" className={styles.title}>
            {titleLines.map(function (line) {
              return (
                <span key={line} style={MASK}>
                  <span style={MASK_INNER} data-anim="line" data-wwa="hide">
                    {line}
                  </span>
                </span>
              );
            })}
          </h2>

          <div className={styles.badge} data-anim="badge" data-wwa="hide">
            <p className={styles.badgeText}>
              {badgeLines.map(function (line) {
                return (
                  <span key={line} style={MASK}>
                    <span style={MASK_INNER} data-anim="bline">
                      {line}
                    </span>
                  </span>
                );
              })}
            </p>
            <span className={styles.badgeLabel} data-anim="blabel">
              {badgeNote}
            </span>
          </div>
        </div>

        {/* ---------- Two paragraphs (word-by-word reveal) ---------- */}
        <div className={styles.paras} data-anim="paras">
          {paragraphs.map(function (text, pi) {
            return (
              <p key={pi} className={styles.para}>
                {text.split(" ").map(function (word, index) {
                  return (
                    <Fragment key={index}>
                      <span data-anim="word" data-wwa="dim">
                        {word}
                      </span>{" "}
                    </Fragment>
                  );
                })}
              </p>
            );
          })}
        </div>

        {/* ---------- Milestone cards ---------- */}
        <ul className={styles.timeline} data-anim="timeline">
          {milestones.map(function (item) {
            return (
              <li
                key={item.id}
                className={styles.milestone}
                style={CARD_STYLE}
                data-anim="milestone"
                data-wwa="hide"
              >
                <span data-anim="mfill" style={FILL_STYLE} aria-hidden="true" />
                <h3 className={styles.year} style={ABOVE_FILL}>
                  <span style={MASK}>
                    <span style={MASK_INNER} data-anim="myear">
                      {item.year}
                    </span>
                  </span>
                </h3>
                <p className={styles.milestoneText} style={ABOVE_FILL} data-anim="mtext">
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

export default WhoWeAre;