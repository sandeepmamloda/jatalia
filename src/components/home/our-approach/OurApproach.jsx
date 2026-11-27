"use client";

import { useRef, useState } from "react";
import styles from "./OurApproach.module.css";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ArrowUpRight = () => (
  <svg width="12" height="12" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path
      d="M1.77282 17.4318L8.91685e-05 15.6591L13.1819 2.45452H3.00009L3.02282 -2.28882e-05H17.4092V14.4091H14.9319L14.9546 4.22725L1.77282 17.4318Z"
      fill="currentColor"
    />
  </svg>
);

const steps = [
  {
    id: 1,
    title: "See the potential",
    text: "We look beyond the balance sheet to understand the people, ideas and opportunities behind a business.",
  },
  {
    id: 2,
    title: "Build in partnership",
    text: "We work alongside ambitious leadership teams, connecting expertise, resources and shared experience.",
  },
  {
    id: 3,
    title: "Create enduring value",
    text: "We balance commercial discipline with a long-term commitment to people, communities and the future.",
  },
];

const CLIP_FULL = "inset(0% 0% 0% 0% round 1rem)";

const OurApproach = function () {
  const root = useRef(null);
  const [active, setActive] = useState(-1);

  useGSAP(
    function () {
      const mm = gsap.matchMedia();

      const wake = function () {
        setActive(function (prev) {
          return prev === -1 ? 0 : prev;
        });
      };

      mm.add("(prefers-reduced-motion: reduce)", function () {
        wake();
        // reduced motion mein bhi intro bilkul sharp dikhe
        gsap.set('[data-anim="intro"]', { opacity: 1, y: 0, filter: "none" });
      });

      /* A. Header */
      mm.add("(prefers-reduced-motion: no-preference)", function () {
        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: {
              trigger: '[data-anim="top"]',
              start: "top 85%",
              once: true,
            },
          })
          .to('[data-anim="eyebrow"]', { opacity: 1, y: 0, duration: 0.8 })
          .to(
            '[data-anim="line"]',
            { y: 0, rotate: 0, duration: 1.3, stagger: 0.12 },
            "-=0.5"
          )
          // FIX: blur animate hi nahi karte. Sirf fade + slide, end mein filter: none
          .to(
            '[data-anim="intro"]',
            {
              opacity: 1,
              y: 0,
              filter: "none",
              duration: 1.1,
              onComplete: function () {
                gsap.set('[data-anim="intro"]', { willChange: "auto" });
              },
            },
            "-=0.9"
          )
          .to(
            '[data-anim="cta"]',
            { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: "back.out(1.5)" },
            "-=0.7"
          );
      });

      /* B. Cards */
      function addCard(tl, card, pos, isFirst) {
        const q = gsap.utils.selector(card);
        tl.to(
          card,
          { clipPath: CLIP_FULL, duration: 1.2, ease: "power4.inOut" },
          pos
        )
          .from(
            q('[data-anim="cnum"]'),
            { yPercent: 110, duration: 0.9, ease: "power4.out" },
            pos + 0.5
          )
          .from(
            q('[data-anim="ctitle"]'),
            { yPercent: 110, duration: 0.9, ease: "power4.out" },
            pos + 0.62
          )
          .from(
            q('[data-anim="ctext"]'),
            { opacity: 0, y: 18, duration: 0.9, ease: "power3.out" },
            pos + 0.75
          );

        if (isFirst) tl.call(wake, null, pos + 1.1);
      }

      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 901px)",
        function () {
          const cards = gsap.utils.toArray('[data-anim="card"]', root.current);
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: '[data-anim="list"]',
              start: "top 85%",
              once: true,
            },
          });
          cards.forEach(function (card, i) {
            addCard(tl, card, i * 0.15, i === 0);
          });
        }
      );

      mm.add(
        "(prefers-reduced-motion: no-preference) and (max-width: 900px)",
        function () {
          const cards = gsap.utils.toArray('[data-anim="card"]', root.current);
          cards.forEach(function (card, i) {
            const tl = gsap.timeline({
              scrollTrigger: { trigger: card, start: "top 90%", once: true },
            });
            addCard(tl, card, 0, i === 0);
          });
        }
      );

      /* C. Magnetic CTA */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
        function () {
          const wrap = root.current.querySelector('[data-anim="cta"]');
          const btn = root.current.querySelector('[data-anim="ctabtn"]');
          if (!wrap || !btn) return;

          const xTo = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3" });
          const yTo = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3" });

          const onMove = function (e) {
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

          return function () {
            wrap.removeEventListener("mousemove", onMove);
            wrap.removeEventListener("mouseleave", onLeave);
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
      aria-labelledby="approach-heading"
    >
      <div className={styles.inner}>
        <p className={styles.eyebrow} data-anim="eyebrow">
          03 / Our approach
        </p>

        <div className={styles.top} data-anim="top">
          <h2 id="approach-heading" className={styles.title}>
            <span className={styles.line}>
              <span className={styles.lineInner} data-anim="line">
                Patient capital.
              </span>
            </span>
            <span className={styles.line}>
              <span className={styles.lineInner} data-anim="line">
                Active ownership.
              </span>
            </span>
          </h2>

          <div className={styles.side}>
            <p className={styles.intro} data-anim="intro">
              We don’t just invest in businesses.
              <br />
              We invest ourselves in their future.
            </p>

            <div className={styles.ctaWrap} data-anim="cta">
              <Link
                href="/ownership-philosophy"
                className={styles.cta}
                data-anim="ctabtn"
              >
                <span className={styles.ctaLabel}>Our ownership philosophy</span>
                <span className={styles.ctaArrow} aria-hidden="true">
                  <span className={styles.ctaArrowOut}>
                    <ArrowUpRight />
                  </span>
                  <span className={styles.ctaArrowIn}>
                    <ArrowUpRight />
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </div>

        <ul className={styles.list} data-anim="list">
          {steps.map(function (item, index) {
            return (
              <li
                key={item.id}
                className={`${styles.card} ${
                  active === index ? styles.cardActive : ""
                }`}
                data-anim="card"
                onMouseEnter={function () {
                  setActive(index);
                }}
              >
                <span className={styles.fill} aria-hidden="true" />

                <span className={styles.number}>
                  <span className={styles.mask}>
                    <span className={styles.maskInner} data-anim="cnum">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                </span>

                <h3 className={styles.cardTitle}>
                  <span className={styles.mask}>
                    <span className={styles.maskInner} data-anim="ctitle">
                      {item.title}
                    </span>
                  </span>
                </h3>

                <p className={styles.cardText} data-anim="ctext">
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

export default OurApproach;