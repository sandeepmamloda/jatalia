"use client";

import { useRef } from "react";
import styles from "./ReportsLibrary.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Content: yahin se edit karo ---------- */
const EYEBROW = "01 / Report Library";

const titleLines = ["Company reporting.", "Easy to access."];

const introLines = [
  "Read the annual report published",
  "by Jatalia Global Ventures Limited.",
];
/* href me apni PDF file ka path daal dena (public folder se)
   title  -> click par PDF new tab me open hogi
   cta    -> click par PDF download hogi (fileName se save hogi) */
const report = {
  brand: "Jatalia",
  brandSub: "Global Ventures Limited",
  year: "2024",
  panelLabel: "Annual Report",
  eyebrow: "Annual Report / 2024",
  title: "JGVL Annual Report 2024 final",
  text: "Historical annual report for 2024.",
  cta: "Download report",
  href: "/files/JGVL-Annual-Report-2024-final.pdf",
  fileName: "JGVL-Annual-Report-2024-final.pdf",
};

const CLIP_HIDDEN = "inset(100% 0% 0% 0% round 2rem)";
const CLIP_FULL = "inset(0% 0% 0% 0% round 2rem)";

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
  "[data-rl=hide]{opacity:0}" +
  "}";

const ReportLibrary = function () {
  const root = useRef(null);

  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);
      const pick = function (sel) {
        return root.current.querySelector(sel);
      };

      mm.add("(prefers-reduced-motion: no-preference)", function () {
        /* ----- A. Header: eyebrow + title (mask lines) + intro ----- */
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

        /* ----- B. Card: clip reveal -> lime panel clip -> texts ----- */
        const card = pick('[data-anim="card"]');
        const panel = pick('[data-anim="panel"]');
        gsap.set(card, { clipPath: CLIP_HIDDEN });
        gsap.set(panel, { clipPath: CLIP_HIDDEN });

        gsap
          .timeline({
            scrollTrigger: { trigger: card, start: "top 88%", once: true },
          })
          .to(
            card,
            { opacity: 1, clipPath: CLIP_FULL, duration: 1.2, ease: "power4.inOut", clearProps: "clipPath" },
            0
          )
          .to(
            panel,
            { clipPath: CLIP_FULL, duration: 1.1, ease: "power4.inOut", clearProps: "clipPath" },
            0.4
          )
          .from(
            q('[data-anim="pitem"]'),
            { opacity: 0, y: 16, duration: 0.8, stagger: 0.1, ease: "power3.out" },
            0.85
          )
          .from(
            q('[data-anim="ritem"]'),
            { opacity: 0, y: 16, duration: 0.8, stagger: 0.1, ease: "power3.out" },
            0.75
          );
      });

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
      id="report-library"
      aria-labelledby="report-heading"
    >
      <style dangerouslySetInnerHTML={{ __html: PRE_CSS }} />

      <div className={styles.inner}>
        <p className={styles.eyebrow} data-anim="eyebrow" data-rl="hide">
          {EYEBROW}
        </p>

        {/* ---------- Title + side paragraph ---------- */}
        <div className={styles.top}>
          <h2 id="report-heading" className={styles.title}>
            {titleLines.map(function (line) {
              return (
                <span key={line} style={MASK}>
                  <span style={MASK_INNER} data-anim="line" data-rl="hide">
                    {line}
                  </span>
                </span>
              );
            })}
          </h2>

          <p className={styles.intro} data-anim="intro" data-rl="hide">
            {introLines.map(function (line) {
              return (
                <span key={line} className={styles.introLine}>
                  {line}
                </span>
              );
            })}
          </p>
        </div>

        {/* ---------- Report card ---------- */}
        <article className={styles.card} data-anim="card" data-rl="hide">
          {/* Lime panel */}
          <div className={styles.panel} data-anim="panel" aria-hidden="true">
            <div className={styles.brandWrap} data-anim="pitem">
              <p className={styles.brand}>{report.brand}</p>
              <p className={styles.brandSub}>{report.brandSub}</p>
            </div>

            <p className={styles.year} data-anim="pitem">
              {report.year}
            </p>

            <p className={styles.panelLabel} data-anim="pitem">
              {report.panelLabel}
            </p>
          </div>

          {/* Details */}
          <div className={styles.details}>
            <p className={styles.cardEyebrow} data-anim="ritem">
              {report.eyebrow}
            </p>

            {/* Title = link: click par PDF new tab me open hogi */}
            <h3 className={styles.cardTitle} data-anim="ritem">
              <a
                href={report.href}
                className={styles.cardTitleLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={report.title + ", PDF, opens in a new tab"}
              >
                {report.title}
              </a>
            </h3>

            <p className={styles.cardText} data-anim="ritem">
              {report.text}
            </p>

            {/* Button: click par PDF download hogi */}
            <div className={styles.ctaWrap} data-anim="ritem">
              <a
                href={report.href}
                download={report.fileName}
                className={styles.cta}
                aria-label={report.cta + ", PDF"}
              >
                <span>{report.cta}</span>
                <span className={styles.arrow} aria-hidden="true">
                  <span className={styles.arrowOut}>
                    <ArrowUpRight />
                  </span>
                  <span className={styles.arrowIn}>
                    <ArrowUpRight />
                  </span>
                </span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};

export default ReportLibrary;