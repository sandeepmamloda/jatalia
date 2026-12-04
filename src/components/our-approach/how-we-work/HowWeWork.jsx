"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./HowWeWork.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Content: yahin se edit karo ---------- */
const EYEBROW = "4.2";
const TITLE = "How We Work";

const principles = [
  {
    id: "potential",
    num: "01",
    title: "See the potential",
    text: "We look beyond the balance sheet to understand the people, ideas and opportunities behind a business.",
  },
  {
    id: "value",
    num: "02",
    title: "Create enduring value",
    text: "We balance commercial discipline with a long-term commitment to shareholders, employees and communities.",
  },
];

/* ---------- Media queries (CSS breakpoint ke saath match) ---------- */
const MOTION_OK = "(prefers-reduced-motion: no-preference)";
const TWO_COL = "(min-width: 769px)"; // dono principles ek row me
const ONE_COL = "(max-width: 768px)"; // ek ke neeche ek

const HowWeWork = function () {
  const root = useRef(null);

  useGSAP(
    function () {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      /* =====================================================
         A. Header: eyebrow fade -> title mask slide
         ===================================================== */
      mm.add(MOTION_OK, function () {
        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: q('[data-anim="head"]')[0], start: "top 85%", once: true },
          })
          .fromTo(
            q('[data-anim="eyebrow"]'),
            { y: 12 },
            { opacity: 1, y: 0, duration: 0.8, clearProps: "transform" },
            0
          )
          .fromTo(
            q('[data-anim="title"]'),
            { yPercent: 110, rotate: 2 },
            { opacity: 1, yPercent: 0, rotate: 0, duration: 1.2, clearProps: "transform" },
            0.1
          );
      });

      /* =====================================================
         B. Principle: rule draw -> number mask -> title/text fade
         ===================================================== */
      function revealItem(tl, item, at) {
        const iq = gsap.utils.selector(item);

        tl.set(item, { opacity: 1 }, at)
          .fromTo(
            iq('[data-anim="rule"]'),
            { scaleX: 0 },
            { scaleX: 1, duration: 1.2, ease: "power3.inOut", clearProps: "transform" },
            at
          )
          .fromTo(
            iq('[data-anim="num"]'),
            { yPercent: 110 },
            { yPercent: 0, duration: 0.9, ease: "power4.out", clearProps: "transform" },
            at + 0.35
          )
          .fromTo(
            iq('[data-anim="reveal"]'),
            { opacity: 0, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              stagger: 0.1,
              clearProps: "opacity,transform",
            },
            at + 0.5
          );
      }

      // 2 columns: dono ek trigger se, halka stagger
      mm.add(MOTION_OK + " and " + TWO_COL, function () {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: q('[data-anim="list"]')[0], start: "top 85%", once: true },
        });
        q('[data-anim="item"]').forEach(function (item, i) {
          revealItem(tl, item, i * 0.15);
        });
      });

      // 1 column: har principle apne scroll pe
      mm.add(MOTION_OK + " and " + ONE_COL, function () {
        q('[data-anim="item"]').forEach(function (item) {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: item, start: "top 90%", once: true },
          });
          revealItem(tl, item, 0);
        });
      });

      // Fonts load hone ke baad layout badalta hai -> trigger positions dobara naapo
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
          ScrollTrigger.refresh();
        });
      }
      // mm.revert() ki zarurat nahi: useGSAP unmount pe poora context revert karta hai
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className={styles.section}
      id="how-we-work"
      aria-labelledby="how-we-work-heading"
    >
      <div className={styles.inner}>
        {/* ---------- Header ---------- */}
        <header className={styles.head} data-anim="head">
          <p className={styles.eyebrow} data-anim="eyebrow" data-hide>
            {EYEBROW}
          </p>

          <h2 id="how-we-work-heading" className={styles.title}>
            <span className={styles.mask}>
              <span className={styles.maskInner} data-anim="title" data-hide>
                {TITLE}
              </span>
            </span>
          </h2>
        </header>

        {/* ---------- Principles ---------- */}
        <ol className={styles.list} data-anim="list">
          {principles.map(function (item) {
            return (
              <li key={item.id} className={styles.item} data-anim="item" data-hide>
                <span className={styles.rule} data-anim="rule" aria-hidden="true" />

                {/* number sirf visual hai; <ol> khud order batata hai */}
                <span className={styles.numMask} aria-hidden="true">
                  <span className={styles.num} data-anim="num">
                    {item.num}
                  </span>
                </span>

                <div className={styles.body}>
                  <h3 className={styles.itemTitle} data-anim="reveal">
                    {item.title}
                  </h3>
                  <p className={styles.itemText} data-anim="reveal">
                    {item.text}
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

export default HowWeWork;