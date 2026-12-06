"use client";

import { Fragment, useRef } from "react";
import styles from "./OurCompany.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Content: yahin se edit karo ---------- */
const EYEBROW = "01 / Our Company";

const titleLines = ["A new chapter.", "A clear direction."];

const badgeLines = ["Listed on BSE.", "Scrip Code 519319."];
const badgeNote = "Under New Management";

const paraLeft =
  "Jatalia Global Ventures Limited is a BSE-listed public company. It entered the Corporate Insolvency Resolution Process under the Insolvency and Bankruptcy Code, 2016, in March 2024 vide C.P.(IB) 263/ND/2023/RA-06/2024 before the Hon’ble NCLT, New Delhi Bench.";

const paraRight =
  "On 09.07.2026, the Hon’ble NCLT approved the Resolution Plan submitted by Norfolk Technology Services Limited, formerly Vadodara Stock Exchange Limited. The approved plan provided a fresh start and transferred control to new management.";

const paragraphs = [paraLeft,paraRight];

const milestones = [
  { id: 1, year: "09.07.2026", text: "Resolution Plan approved by Hon’ble NCLT." },
  // { id: 2, year: "July 2026", text: "Creditor payments under the plan completed." },
  { id: 3, year: "29.10.2026", text: "Acquisition Date under the Approved Resolution Plan: 29.10.2026." },
];

const CLIP_HIDDEN = "inset(100% 0% 0% 0% round 2rem)";
const CLIP_FULL = "inset(0% 0% 0% 0% round 2rem)";

// milestone card ke text colours (normal / hover)
const YEAR_IDLE = "rgba(0, 0, 0, 1)";
const TEXT_IDLE = "rgba(107, 114, 128, 1)";
const ON_RED = "rgba(255, 255, 255, 1)";

/* ---------- Sab kuch JSX ke andar: koi CSS file change nahi ---------- */

// Mask (overflow hidden) wrapper: text line neeche se upar slide hoti hai
const MASK = {
  display: "block",
  overflow: "hidden",
  padding: "0.05em 0 0.16em",
  margin: "-0.05em 0 -0.16em",
};
const MASK_INNER = { display: "block", transformOrigin: "left bottom" };

// Milestone card hover fill (red) ke liye
const CARD_STYLE = { position: "relative", overflow: "hidden" };
const FILL_STYLE = {
  position: "absolute",
  inset: 0,
  background: "rgba(237, 56, 56, 1)",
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

      // Milestone cards ka red fill shuru mein band (neeche collapsed)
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
            Final look same rehta hai (grey), sirf opacity 0.2 -> 1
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
         E. Hover (sirf mouse wale devices):
            milestone cards pe red fill + saare text white
         ===================================================== */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
        function () {
          const cleanups = [];

          gsap.utils.toArray('[data-anim="milestone"]', root.current).forEach(function (card) {
            const fill = card.querySelector('[data-anim="mfill"]');
            const year = card.querySelector('[data-anim="myear"]');
            const text = card.querySelector('[data-anim="mtext"]');
            if (!fill) return;

            const fillIn = function () {
              gsap.to(fill, { scaleY: 1, duration: 0.6, ease: "power4.out", overwrite: "auto" });
              gsap.to([year, text], { color: ON_RED, duration: 0.4, overwrite: "auto" });
            };
            const fillOut = function () {
              gsap.to(fill, { scaleY: 0, duration: 0.6, ease: "power4.out", overwrite: "auto" });
              gsap.to(year, { color: YEAR_IDLE, duration: 0.4, overwrite: "auto" });
              gsap.to(text, { color: TEXT_IDLE, duration: 0.4, overwrite: "auto" });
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

        {/* ---------- Title + red badge ---------- */}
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
          {/* {paragraphs.map(function (text, pi) {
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
          })} */}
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