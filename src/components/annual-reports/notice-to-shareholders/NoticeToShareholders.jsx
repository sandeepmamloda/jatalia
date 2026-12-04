"use client";

import { useRef } from "react";
import styles from "./NoticeToShareholders.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Content: yahin se edit karo ---------- */
// har item ek line (mask animation ke liye)
const TITLE_LINES = ["Notice to", "Shareholders"];

// size: "lg" (pehla, bada paragraph) ya "md" (normal paragraph)
const PARAGRAPHS = [
  {
    size: "lg",
    text: "The Resolution Plan for Jatalia Global Ventures Limited was approved by the Hon'ble NCLT, New Delhi Bench, by order dated 09.07.2026. The new management is implementing the plan.",
  },
  {
    size: "md",
    text: "Shareholders are requested to keep their contact and bank details updated with their Depository Participant or the RTA.",
  },
];

const NoticeToShareholders = function () {
  const root = useRef(null);

  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);

      mm.add("(prefers-reduced-motion: no-preference)", function () {
        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
          })
          // 1. red line left se draw
          .from(q('[data-anim="rule"]'), {
            scaleX: 0,
            transformOrigin: "0% 50%",
            duration: 0.8,
            ease: "power3.inOut",
          })
          // 2. title lines mask se neeche se upar
          .from(q('[data-anim="line"]'), { yPercent: 110, duration: 1.2, stagger: 0.12 }, "-=0.4")
          // 3. paragraphs fade-up
          .from(
            q('[data-anim="para"]'),
            { y: 24, opacity: 0, duration: 1, stagger: 0.15, ease: "power3.out" },
            "-=0.9"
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
      id="notice-to-shareholders"
      aria-labelledby="notice-heading"
    >
      <div className={styles.container}>
        {/* ---------- Left: red line + title ---------- */}
        <div className={styles.head}>
          <span className={styles.rule} data-anim="rule" aria-hidden="true" />
          <h2 id="notice-heading" className={styles.title}>
            {TITLE_LINES.map(function (line, i) {
              return (
                <span key={line} className={styles.line}>
                  <span className={styles.lineInner} data-anim="line">
                    {line}
                    {/* space: screen reader / copy me "Notice to Shareholders" padhe */}
                    {i < TITLE_LINES.length - 1 ? " " : null}
                  </span>
                </span>
              );
            })}
          </h2>
        </div>

        {/* ---------- Right: paragraphs ---------- */}
        <div className={styles.body}>
          {PARAGRAPHS.map(function (para) {
            return (
              <p
                key={para.text}
                className={`${styles.text} ${para.size === "lg" ? styles.lg : styles.md}`}
                data-anim="para"
              >
                {para.text}
              </p>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default NoticeToShareholders;