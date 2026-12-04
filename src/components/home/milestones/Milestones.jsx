"use client";

import { Fragment, useRef } from "react";
import styles from "./Milestones.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Content: yahin se edit karo ---------- */
const EYEBROW = "04/ Milestones since the NCLT Order";
const TITLE = "From resolution to renewal.";

/*
  date     : jo dikhega
  dateTime : machine-readable date (<time> tag ke liye, YYYY-MM-DD ya YYYY-MM)
  text     : string ya ["line 1", "line 2"]  (array ho toh har line ke beech <br />)
*/
const MILESTONES = [
  {
    date: "09.07.2026",
    dateTime: "2026-07-09",
    text: "Resolution Plan approved by the Hon'ble NCLT; new directors appointed.",
  },
  {
    date: "July 2026",
    dateTime: "2026-07",
    text: "All payments to financial and operational creditors under the plan completed.",
  },
  {
    date: "24.09.2026",
    dateTime: "2026-09-24",
    text: "Erstwhile directors ceased; Company Secretary and Compliance Officer appointed.",
  },
  {
    date: "29.10.2026",
    dateTime: "2026-10-29",
    text: [
      "New bank account opened under the new Board.",
      "INR 3 crore working capital brought in by Norfolk Technology Services Limited.",
    ],
  },
];

/* "text" ya ["line 1", "line 2"] dono chalega */
const Lines = function ({ text }) {
  const lines = Array.isArray(text) ? text : [text];
  return lines.map(function (line, index) {
    return (
      <Fragment key={index}>
        {index > 0 && <br />}
        {line}
      </Fragment>
    );
  });
};

const Milestones = function () {
  const root = useRef(null);

  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);

      mm.add("(prefers-reduced-motion: no-preference)", function () {
        /* ---------- 1. Header: eyebrow + title (mask se neeche se upar) ---------- */
        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: q('[data-anim="head"]')[0], start: "top 85%", once: true },
          })
          .from(q('[data-anim="eyebrow"]'), { y: 20, opacity: 0, duration: 0.8 })
          .from(q('[data-anim="line"]'), { yPercent: 110, duration: 1.2 }, "-=0.5");

        /* ---------- 2. Timeline: line draw -> dot pop -> date + text fade-up ---------- */
        const items = q('[data-anim="item"]');

        const tl = gsap.timeline({
          scrollTrigger: { trigger: q('[data-anim="list"]')[0], start: "top 85%", once: true },
        });

        items.forEach(function (item, i) {
          const iq = gsap.utils.selector(item);
          const pos = i * 0.18;

          tl.from(
            iq('[data-anim="track"]'),
            { scaleX: 0, transformOrigin: "0% 50%", duration: 0.9, ease: "power2.inOut" },
            pos
          )
            .from(
              iq('[data-anim="dot"]'),
              { scale: 0, duration: 0.6, ease: "back.out(2.5)" },
              pos + 0.05
            )
            .from(
              iq('[data-anim="body"]'),
              { y: 24, opacity: 0, duration: 0.9, ease: "power3.out" },
              pos + 0.2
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
    <section ref={root} className={styles.section} aria-labelledby="milestones-heading">
      <div className={styles.inner}>
        <div className={styles.head} data-anim="head">
          <p className={styles.eyebrow} data-anim="eyebrow">
            {EYEBROW}
          </p>

          <h2 id="milestones-heading" className={styles.title}>
            <span className={styles.line}>
              <span className={styles.lineInner} data-anim="line">
                {TITLE}
              </span>
            </span>
          </h2>
        </div>

        <ol className={styles.list} data-anim="list">
          {MILESTONES.map(function (item) {
            return (
              <li key={item.date} className={styles.item} data-anim="item">
                {/* dot + horizontal line */}
                <span className={styles.marker} aria-hidden="true">
                  <span className={styles.track} data-anim="track" />
                  <span className={styles.dot} data-anim="dot" />
                </span>

                <div className={styles.body} data-anim="body">
                  <time className={styles.date} dateTime={item.dateTime}>
                    {item.date}
                  </time>
                  <p className={styles.text}>
                    <Lines text={item.text} />
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Milestones;