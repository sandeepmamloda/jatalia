"use client";

import { useRef } from "react";
import styles from "./NewBeginning.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Content: yahin se edit karo ---------- */
const EYEBROW = "02/ A New Beginning — The NCLT Order dated 09.07.2026";
const TITLE = "One order. A fresh start.";
const INTRO = "The approval of the Resolution Plan under Section 31 of the Code";

const POINTS = [
  // {
  //   title: "Claims settled",
  //   text: "All claims of financial creditors, operational creditors and other stakeholders are dealt with as provided in the approved plan.",
  // },
  {
    title: "New management",
    text: "The Board was reconstituted with the nominees of the Successful Resolution Applicant from 09.07.2026.",
  },
];

const NewBeginning = function () {
  const root = useRef(null);

  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);

      mm.add("(prefers-reduced-motion: no-preference)", function () {
        /* ---------- 1. Header: eyebrow -> title (mask) -> intro ---------- */
        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: q('[data-anim="head"]')[0], start: "top 85%", once: true },
          })
          .from(q('[data-anim="eyebrow"]'), { y: 20, opacity: 0, duration: 0.8 })
          .from(q('[data-anim="line"]'), { yPercent: 110, duration: 1.2 }, "-=0.5")
          .from(q('[data-anim="intro"]'), { y: 24, opacity: 0, duration: 1 }, "-=0.8");

        /* ---------- 2. Points: gray line draw -> red accent -> heading + text ---------- */
        const tl = gsap.timeline({
          scrollTrigger: { trigger: q('[data-anim="list"]')[0], start: "top 85%", once: true },
        });

        q('[data-anim="point"]').forEach(function (point, i) {
          const pq = gsap.utils.selector(point);
          const pos = i * 0.2;

          tl.from(
            pq('[data-anim="rule"]'),
            { scaleX: 0, transformOrigin: "0% 50%", duration: 1, ease: "power2.inOut" },
            pos
          )
            .from(
              pq('[data-anim="accent"]'),
              { scaleX: 0, transformOrigin: "0% 50%", duration: 0.6, ease: "power3.out" },
              pos + 0.25
            )
            .from(
              pq('[data-anim="body"]'),
              { y: 24, opacity: 0, duration: 0.9, ease: "power3.out" },
              pos + 0.3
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
    <section ref={root} className={styles.section} aria-labelledby="new-beginning-heading">
      <div className={styles.inner}>
        <div className={styles.head} data-anim="head">
          <p className={styles.eyebrow} data-anim="eyebrow">
            {EYEBROW}
          </p>

          <h2 id="new-beginning-heading" className={styles.title}>
            <span className={styles.line}>
              <span className={styles.lineInner} data-anim="line">
                {TITLE}
              </span>
            </span>
          </h2>

          {INTRO ? (
            <p className={styles.intro} data-anim="intro">
              {INTRO}
            </p>
          ) : null}
        </div>

        <ul className={styles.list} data-anim="list">
          {POINTS.map(function (point) {
            return (
              <li key={point.title} className={styles.point} data-anim="point">
                {/* gray line + red accent */}
                <span className={styles.rule} data-anim="rule" aria-hidden="true">
                  <span className={styles.accent} data-anim="accent" />
                </span>

                <div className={styles.body} data-anim="body">
                  <h3 className={styles.pointTitle}>{point.title}</h3>
                  <p className={styles.pointText}>{point.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default NewBeginning;