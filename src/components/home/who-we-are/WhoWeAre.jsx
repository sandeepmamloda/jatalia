"use client";

import { Fragment, useRef } from "react";
import styles from "./WhoWeAre.module.css";
import Link from "next/link";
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

const values = [
  {
    id: 1,
    title: "Clean slate",
    text: "Past claims settled under an NCLT-approved plan.",
  },
  {
    id: 2,
    title: "Strong sponsor",
    text: "Backed by the Northvale group across India, Singapore and the UAE.",
  },
  {
    id: 3,
    title: "Good governance",
    text: "A reconstituted Board and a commitment to listing compliance.",
  },
];

const titleLines = ["More than a turnaround.", "A shared ambition."];
const quoteLines = ["We invest in potential.", "Then help it flourish."];
const description =
  "On 09.07.2026, the Hon’ble NCLT approved the Resolution Plan submitted by Norfolk Technology Services Limited. Creditor payments under the plan are complete, a new Board is in place and fresh working capital has been introduced. Our focus is patient capital, sound governance and lasting shareholder value.";
const words = description.split(" ");

const CLIP_HIDDEN = "inset(100% 0% 0% 0% round 1rem)";
const CLIP_FULL = "inset(0% 0% 0% 0% round 1rem)";

/* ---------- Sab kuch JSX ke andar: koi CSS file change nahi ---------- */

// Mask (overflow hidden) wrapper: text line neeche se upar slide hoti hai
const MASK = {
  display: "block",
  overflow: "hidden",
  padding: "0.05em 0 0.14em",
  margin: "-0.05em 0 -0.14em",
};
const MASK_INNER = { display: "block", transformOrigin: "left bottom" };

// CTA wrapper: magnetic area bada, layout wahi (padding aur negative margin barabar)
const CTA_WRAP = {
  display: "block",
  width: "fit-content",
  padding: "1.25rem",
  margin: "-1.25rem",
};

const ARROW_BOX = {
  position: "relative",
  display: "inline-block",
  width: 12,
  height: 12,
  overflow: "hidden",
};
const ARROW = { position: "absolute", inset: 0, display: "flex" };

// Value card hover fill (lime) ke liye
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

      // CTA ka dusra arrow button ke bahar (neeche-left) parked rehta hai
      gsap.set(q('[data-anim="arrowIn"]'), { xPercent: -100, yPercent: 100 });
      // Value cards ka lime fill shuru mein band (neeche collapsed)
      gsap.set(q('[data-anim="vfill"]'), { scaleY: 0 });

      /* =====================================================
         A. Header: eyebrow + title (mask lines)
         ===================================================== */
      mm.add("(prefers-reduced-motion: no-preference)", function () {
        gsap.set(q('[data-anim="eyebrow"]'), { y: 12 });
        gsap.set(q('[data-anim="line"]'), { yPercent: 110, rotate: 3, opacity: 1 });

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
         B. Description: scroll ke saath word-by-word "reading" reveal.
            Final look same rehta hai (gray text), sirf opacity 0.2 -> 1
         ===================================================== */
      mm.add("(prefers-reduced-motion: no-preference)", function () {
        gsap.fromTo(
          q('[data-anim="word"]'),
          { opacity: 0.2 },
          {
            opacity: 1,
            ease: "none",
            duration: 0.5,
            stagger: 0.1,
            scrollTrigger: {
              trigger: pick('[data-anim="desc"]'),
              start: "top 85%",
              end: "bottom 55%",
              scrub: true,
            },
          }
        );
      });

      /* =====================================================
         C. CTA entrance (apne scroll pe)
         ===================================================== */
      mm.add("(prefers-reduced-motion: no-preference)", function () {
        gsap.set(q('[data-anim="cta"]'), { y: 20, scale: 0.92 });

        gsap.to(q('[data-anim="cta"]'), {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: "back.out(1.5)",
          clearProps: "transform",
          scrollTrigger: { trigger: pick('[data-anim="cta"]'), start: "top 92%", once: true },
        });
      });

      /* =====================================================
         D. Quote card: clip reveal -> text lines mask -> label
         ===================================================== */
      function addQuote(tl, pos) {
        tl.to(
          q('[data-anim="quote"]'),
          { opacity: 1, clipPath: CLIP_FULL, duration: 1.2, ease: "power4.inOut", clearProps: "clipPath" },
          pos
        )
          .from(
            q('[data-anim="qline"]'),
            { yPercent: 110, duration: 0.9, stagger: 0.1, ease: "power4.out" },
            pos + 0.5
          )
          .from(
            q('[data-anim="qlabel"]'),
            { opacity: 0, y: 12, duration: 0.8, ease: "power3.out" },
            pos + 0.85
          );
      }

      /* Desktop: header ke saath, side-by-side */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 1101px)",
        function () {
          gsap.set(q('[data-anim="quote"]'), { clipPath: CLIP_HIDDEN });
          const tl = gsap.timeline({
            scrollTrigger: { trigger: pick('[data-anim="top"]'), start: "top 80%", once: true },
          });
          addQuote(tl, 0.3);
        }
      );

      /* Tablet/Mobile: card neeche aa jaata hai, apne scroll pe */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (max-width: 1100px)",
        function () {
          gsap.set(q('[data-anim="quote"]'), { clipPath: CLIP_HIDDEN });
          const tl = gsap.timeline({
            scrollTrigger: { trigger: pick('[data-anim="quote"]'), start: "top 90%", once: true },
          });
          addQuote(tl, 0);
        }
      );

      /* =====================================================
         E. Value cards (OurApproach jaisa clip reveal)
         ===================================================== */
      function addValue(tl, card, pos) {
        const cq = gsap.utils.selector(card);
        tl.to(
          card,
          { opacity: 1, clipPath: CLIP_FULL, duration: 1.1, ease: "power4.inOut", clearProps: "clipPath" },
          pos
        )
          .from(
            cq('[data-anim="vtitle"]'),
            { yPercent: 110, duration: 0.9, ease: "power4.out" },
            pos + 0.4
          )
          .from(
            cq('[data-anim="vtext"]'),
            { opacity: 0, y: 14, duration: 0.8, ease: "power3.out" },
            pos + 0.55
          );
      }

      /* Desktop/tablet: teeno cards ek trigger, stagger ke saath */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 769px)",
        function () {
          const cards = gsap.utils.toArray('[data-anim="value"]', root.current);
          gsap.set(cards, { clipPath: CLIP_HIDDEN });
          const tl = gsap.timeline({
            scrollTrigger: { trigger: pick('[data-anim="values"]'), start: "top 88%", once: true },
          });
          cards.forEach(function (card, i) {
            addValue(tl, card, i * 0.15);
          });
        }
      );

      /* Mobile: cards ek ke neeche ek, har card apne scroll pe */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (max-width: 768px)",
        function () {
          const cards = gsap.utils.toArray('[data-anim="value"]', root.current);
          gsap.set(cards, { clipPath: CLIP_HIDDEN });
          cards.forEach(function (card) {
            const tl = gsap.timeline({
              scrollTrigger: { trigger: card, start: "top 92%", once: true },
            });
            addValue(tl, card, 0);
          });
        }
      );

      /* =====================================================
         F. Hover (sirf mouse wale devices):
            CTA magnetic + arrow swap, value cards pe lime fill
         ===================================================== */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
        function () {
          const cleanups = [];

          /* ----- CTA ----- */
          const wrap = pick('[data-anim="cta"]');
          const btn = pick('[data-anim="ctabtn"]');

          if (wrap && btn) {
            const arrowOut = btn.querySelector('[data-anim="arrowOut"]');
            const arrowIn = btn.querySelector('[data-anim="arrowIn"]');

            const xTo = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3" });
            const yTo = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3" });

            const arrowOpts = { duration: 0.45, ease: "power4.out", overwrite: "auto" };
            const onEnter = function () {
              if (!arrowOut || !arrowIn) return;
              gsap.to(arrowOut, { xPercent: 100, yPercent: -100, ...arrowOpts });
              gsap.to(arrowIn, { xPercent: 0, yPercent: 0, ...arrowOpts });
            };
            const onExit = function () {
              if (!arrowOut || !arrowIn) return;
              gsap.to(arrowOut, { xPercent: 0, yPercent: 0, ...arrowOpts });
              gsap.to(arrowIn, { xPercent: -100, yPercent: 100, ...arrowOpts });
            };

            const onMove = function (e) {
              // wrapper ki rect (wo move nahi hota), warna jitter aata hai
              const r = wrap.getBoundingClientRect();
              xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
              yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
            };
            const onLeave = function () {
              xTo(0);
              yTo(0);
            };

            wrap.addEventListener("mousemove", onMove);
            wrap.addEventListener("mouseleave", onLeave);
            btn.addEventListener("mouseenter", onEnter);
            btn.addEventListener("mouseleave", onExit);
            btn.addEventListener("focus", onEnter);
            btn.addEventListener("blur", onExit);

            cleanups.push(function () {
              wrap.removeEventListener("mousemove", onMove);
              wrap.removeEventListener("mouseleave", onLeave);
              btn.removeEventListener("mouseenter", onEnter);
              btn.removeEventListener("mouseleave", onExit);
              btn.removeEventListener("focus", onEnter);
              btn.removeEventListener("blur", onExit);
            });
          }

          /* ----- Value cards: neeche se lime fill ----- */
          gsap.utils.toArray('[data-anim="value"]', root.current).forEach(function (card) {
            const fill = card.querySelector('[data-anim="vfill"]');
            const text = card.querySelector('[data-anim="vtext"]');
            if (!fill) return;

            const fillIn = function () {
              gsap.to(fill, { scaleY: 1, duration: 0.6, ease: "power4.out", overwrite: "auto" });
              if (text) gsap.to(text, { color: "rgba(16, 47, 40, 0.85)", duration: 0.4, overwrite: "auto" });
            };
            const fillOut = function () {
              gsap.to(fill, { scaleY: 0, duration: 0.6, ease: "power4.out", overwrite: "auto" });
              if (text) gsap.to(text, { color: "rgba(107, 114, 128, 1)", duration: 0.4, overwrite: "auto" });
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
      aria-labelledby="who-we-are-heading"
    >
      <style dangerouslySetInnerHTML={{ __html: PRE_CSS }} />

      <div className={styles.inner}>
        <p className={styles.eyebrow} data-anim="eyebrow" data-wwa="hide">
          01 / Who we are
        </p>

        <div className={styles.top} data-anim="top">
          <div className={styles.left}>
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

            <p className={styles.description} data-anim="desc">
              {words.map(function (word, index) {
                return (
                  <Fragment key={index}>
                    <span data-anim="word" data-wwa="dim">
                      {word}
                    </span>{" "}
                  </Fragment>
                );
              })}
            </p>

            <div style={CTA_WRAP} data-anim="cta" data-wwa="hide">
              <Link href="/about" className={styles.cta} data-anim="ctabtn">
                <span>Get to know us</span>
                <span aria-hidden="true" style={ARROW_BOX}>
                  <span data-anim="arrowOut" style={ARROW}>
                    <ArrowUpRight />
                  </span>
                  <span data-anim="arrowIn" style={ARROW}>
                    <ArrowUpRight />
                  </span>
                </span>
              </Link>
            </div>
          </div>

          <div className={styles.quote} data-anim="quote" data-wwa="hide">
            <p className={styles.quoteText}>
              {quoteLines.map(function (line) {
                return (
                  <span key={line} style={MASK}>
                    <span style={MASK_INNER} data-anim="qline">
                      {line}
                    </span>
                  </span>
                );
              })}
            </p>
            <span className={styles.quoteLabel} data-anim="qlabel">
              A Long-Term Mindset
            </span>
          </div>
        </div>

        <ul className={styles.values} data-anim="values">
          {values.map(function (item) {
            return (
              <li
                key={item.id}
                className={styles.value}
                style={CARD_STYLE}
                data-anim="value"
                data-wwa="hide"
              >
                <span data-anim="vfill" style={FILL_STYLE} aria-hidden="true" />
                <h3 className={styles.valueTitle} style={ABOVE_FILL}>
                  <span style={MASK}>
                    <span style={MASK_INNER} data-anim="vtitle">
                      {item.title}
                    </span>
                  </span>
                </h3>
                <p className={styles.valueText} style={ABOVE_FILL} data-anim="vtext">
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