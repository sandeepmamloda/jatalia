"use client";

import { useId, useRef } from "react";
import styles from "./ContactBanner.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const DEFAULT_ITEMS = [
  {
    label: "Email",
    value: "info@jatalia.in",
    href: "mailto:info@jatalia.in",
    arrow: true,
  },
  {
    label: "Mobile",
    value: "9911149069",
    href: "tel:9911149069",
  },
];

const ArrowUpRight = () => (
  <svg width="100%" height="100%" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path
      d="M2.5 9.5L9.5 2.5M9.5 2.5H3.5M9.5 2.5V8.5"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const toLines = function (value) {
  return Array.isArray(value) ? value : [value];
};

/* Mask wrapper: text neeche se upar slide hota hai */
const MASK = {
  display: "block",
  overflow: "hidden",
  padding: "0.05em 0 0.16em",
  margin: "-0.05em 0 -0.16em",
};
const MASK_INNER = { display: "block", transformOrigin: "left bottom" };

/* Initial hidden state: sirf jab motion allowed ho (first paint pe flash nahi) */
const PRE_CSS =
  "@media (prefers-reduced-motion: no-preference){" +
  "[data-cb=hide]{opacity:0}" +
  "}";

/* Slow + smooth (Lenis ke saath suit karta hai) */
const EASE_TEXT = "expo.out";
const EASE_SOFT = "power3.out";

const ContactBanner = function ({
  id,
  eyebrow = "02 / Get in Touch",
  title = ["Looking for", "more information?"],
  description = [
    "Contact Jatalia Global Ventures Limited",
    "for company-related enquiries.",
  ],
  items = DEFAULT_ITEMS,
}) {
  const root = useRef(null);
  const headingId = useId();

  const titleLines = toLines(title);
  const descLines = toLines(description);

  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);
      const pick = function (sel) {
        return root.current.querySelector(sel);
      };

      mm.add("(prefers-reduced-motion: no-preference)", function () {
        /* ===== A. Header: eyebrow + title + intro lines ===== */
        gsap.set(q('[data-anim="eyebrow"]'), { y: 16 });
        gsap.set(q('[data-anim="line"]'), {
          yPercent: 120,
          rotate: 4,
          skewY: 3,
          opacity: 1,
        });
        gsap.set(q('[data-anim="intro-line"]'), { yPercent: 110, opacity: 1 });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: pick('[data-anim="eyebrow"]'),
              start: "top 88%",
              once: true,
            },
          })
          .to(
            q('[data-anim="eyebrow"]'),
            { opacity: 1, y: 0, duration: 1.4, ease: EASE_SOFT, clearProps: "transform" },
            0
          )
          .to(
            q('[data-anim="line"]'),
            {
              yPercent: 0,
              rotate: 0,
              skewY: 0,
              duration: 1.9,
              stagger: 0.18,
              ease: EASE_TEXT,
              clearProps: "transform",
            },
            0.2
          )
          .to(
            q('[data-anim="intro-line"]'),
            {
              yPercent: 0,
              duration: 1.5,
              stagger: 0.15,
              ease: EASE_SOFT,
              clearProps: "transform",
            },
            0.7
          );

        /* ===== B. Items: har item apne scroll position pe ===== */
        gsap.set(q('[data-anim="item"]'), { y: 30 });
        gsap.set(q('[data-anim="value"]'), {
          clipPath: "inset(100% 0% 0% 0%)",
          y: 18,
        });
        gsap.set(q('[data-anim="arrow"]'), { opacity: 0, scale: 0.5 });

        ScrollTrigger.batch(q('[data-anim="item"]'), {
          start: "top 92%",
          once: true,
          onEnter: function (batch) {
            const tl = gsap.timeline();
            batch.forEach(function (el, i) {
              const at = i * 0.18;
              const label = el.querySelector('[data-anim="label"]');
              const value = el.querySelector('[data-anim="value"]');
              const arrow = el.querySelector('[data-anim="arrow"]');

              tl.to(
                el,
                { opacity: 1, y: 0, duration: 1.4, ease: EASE_SOFT, clearProps: "transform" },
                at
              );
              if (label) {
                tl.fromTo(
                  label,
                  { opacity: 0 },
                  { opacity: 1, duration: 1.2, ease: "power2.out", clearProps: "opacity" },
                  at + 0.1
                );
              }
              if (value) {
                tl.to(
                  value,
                  {
                    clipPath: "inset(0% 0% 0% 0%)",
                    y: 0,
                    duration: 1.6,
                    ease: EASE_TEXT,
                    clearProps: "clipPath,transform",
                  },
                  at + 0.25
                );
              }
              if (arrow) {
                tl.to(
                  arrow,
                  {
                    opacity: 1,
                    scale: 1,
                    duration: 1,
                    ease: "back.out(2)",
                    clearProps: "transform,opacity",
                  },
                  at + 1.1
                );
              }
            });
          },
        });

        /* Fonts load hone ke baad positions dobara calculate karo */
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(function () {
            ScrollTrigger.refresh();
          });
        }
      });

      return function () {
        mm.revert();
      };
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.section} id={id} aria-labelledby={headingId}>
      <style dangerouslySetInnerHTML={{ __html: PRE_CSS }} />

      <div className={styles.inner}>
        {eyebrow && (
          <p className={styles.eyebrow} data-anim="eyebrow" data-cb="hide">
            {eyebrow}
          </p>
        )}

        <div className={styles.top}>
          <h2 id={headingId} className={styles.title}>
            {titleLines.map(function (line) {
              return (
                <span key={line} style={MASK}>
                  <span style={MASK_INNER} data-anim="line" data-cb="hide">
                    {line}
                  </span>
                </span>
              );
            })}
          </h2>

          {description && (
            <p className={styles.intro}>
              {descLines.map(function (line) {
                return (
                  <span key={line} className={styles.introLine}>
                    <span style={MASK}>
                      <span style={MASK_INNER} data-anim="intro-line" data-cb="hide">
                        {line}
                      </span>
                    </span>
                  </span>
                );
              })}
            </p>
          )}
        </div>

        <ul className={styles.items} data-anim="items" style={{ "--cols": items.length }}>
          {items.map(function (item) {
            const external = /^https?:/i.test(item.href || "");
            return (
              <li
                key={item.label + item.value}
                className={styles.item}
                data-anim="item"
                data-cb="hide"
              >
                <p className={styles.label} data-anim="label">
                  {item.label}
                </p>

                {item.href ? (
                  <a
                    href={item.href}
                    className={styles.value}
                    data-anim="value"
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <span className={styles.valueText}>{item.value}</span>
                    {item.arrow && (
                      <span className={styles.arrow} aria-hidden="true" data-anim="arrow">
                        <span className={styles.arrowOut}>
                          <ArrowUpRight />
                        </span>
                        <span className={styles.arrowIn}>
                          <ArrowUpRight />
                        </span>
                      </span>
                    )}
                  </a>
                ) : (
                  <p className={styles.value} data-anim="value">
                    <span className={styles.valueText}>{item.value}</span>
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default ContactBanner;