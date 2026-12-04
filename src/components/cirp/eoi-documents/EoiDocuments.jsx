"use client";

import { useRef } from "react";
import styles from "./EoiDocuments.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Content: yahin se edit karo ---------- */
const EYEBROW = "03 / EOI Documents";

const titleLines = ["Expression of interest."];

const introLines = [
  "Historical invitations and EOI",
  "documentation issued during CIRP.",
];

/* href me apni PDF files ka path daal dena (public folder se) */
const documents = [
  {
    id: 1,
    title: "Detailed EOI for submission of Resolution Plan",
    href: "/files/Detailed-Invitation-of-expression-of-Interest_Jatalia-Global.pdf",
  },
  {
    id: 2,
    title: "Detailed Invitation of 1st EOI Jatalia Global",
    href: "/files/Detailed-Invitation-of-1st-EOI_Jatalia-Global.pdf",
  },
  {
    id: 3,
    title: "Detailed Invitation of 2nd EOI Jatalia Global",
    href: "/files/Detailed-Invitation-of-2nd-EOI-_Jatalia-Global.pdf",
  },
];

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
  "[data-eo=hide]{opacity:0}" +
  "}";

const EoiDocuments = function () {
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

        /* ----- B. Rows: clip reveal -> title + PDF fade ----- */
        const rows = gsap.utils.toArray('[data-anim="row"]', root.current);
        gsap.set(rows, { clipPath: CLIP_HIDDEN });

        const tl = gsap.timeline({
          scrollTrigger: { trigger: pick('[data-anim="list"]'), start: "top 90%", once: true },
        });
        rows.forEach(function (row, i) {
          const rq = gsap.utils.selector(row);
          const pos = i * 0.14;
          tl.to(
            row,
            { opacity: 1, clipPath: CLIP_FULL, duration: 1.1, ease: "power4.inOut", clearProps: "clipPath" },
            pos
          )
            .from(
              rq('[data-anim="rtitle"]'),
              { opacity: 0, y: 14, duration: 0.8, ease: "power3.out" },
              pos + 0.45
            )
            .from(
              rq('[data-anim="rpdf"]'),
              { opacity: 0, y: 14, duration: 0.8, ease: "power3.out" },
              pos + 0.55
            );
        });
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
      id="eoi-documents"
      aria-labelledby="eoi-heading"
    >
      <style dangerouslySetInnerHTML={{ __html: PRE_CSS }} />

      <div className={styles.inner}>
        <p className={styles.eyebrow} data-anim="eyebrow" data-eo="hide">
          {EYEBROW}
        </p>

        {/* ---------- Title + side paragraph ---------- */}
        <div className={styles.top}>
          <h2 id="eoi-heading" className={styles.title}>
            {titleLines.map(function (line) {
              return (
                <span key={line} style={MASK}>
                  <span style={MASK_INNER} data-anim="line" data-eo="hide">
                    {line}
                  </span>
                </span>
              );
            })}
          </h2>

          <p className={styles.intro} data-anim="intro" data-eo="hide">
            {introLines.map(function (line) {
              return (
                <span key={line} className={styles.introLine}>
                  {line}
                </span>
              );
            })}
          </p>
        </div>

        {/* ---------- Document rows ---------- */}
        <ul className={styles.list} data-anim="list">
          {documents.map(function (item) {
            return (
              <li key={item.id} className={styles.item} data-anim="row" data-eo="hide">
                <a
                  href={item.href}
                  className={styles.row}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.title + ", PDF, opens in a new tab"}
                >
                  <span className={styles.fill} aria-hidden="true" />

                  <span className={styles.rowTitle} data-anim="rtitle">
                    {item.title}
                  </span>

                  <span className={styles.pdf} data-anim="rpdf" aria-hidden="true">
                    <span>PDF</span>
                    <span className={styles.arrow}>
                      <span className={styles.arrowOut}>
                        <ArrowUpRight />
                      </span>
                      <span className={styles.arrowIn}>
                        <ArrowUpRight />
                      </span>
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default EoiDocuments;