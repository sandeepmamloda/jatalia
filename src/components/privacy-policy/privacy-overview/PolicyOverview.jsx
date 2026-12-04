"use client";

import { useId, useRef } from "react";
import styles from "./PolicyOverview.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Default content (Privacy Policy): props se override hota hai ---------- */
const DEFAULT_META = {
  label: "Proposed Policy",
  text: "Effective date: pending approval",
};

const DEFAULT_NOTICE = {
  title: "Draft for company & legal review",
  text: "This is proposed wording, not a verified statement of current data practices. Confirm information collected, cookies, service providers, retention periods and request procedures before publishing.",
};

const CLIP_HIDDEN = "inset(100% 0% 0% 0% round 2rem)";
const CLIP_FULL = "inset(0% 0% 0% 0% round 2rem)";

/* "text" ya ["line 1", "line 2"] dono chalega */
const toLines = function (value) {
  return Array.isArray(value) ? value : [value];
};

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
  "[data-po=hide]{opacity:0}" +
  "}";

/*
  Props:
  id        : string                         (optional, anchor ke liye)
  eyebrow   : string                         (default "01 / Your Information")
  title     : string | string[]              (default "A clear view of privacy.")
  meta      : { label, text } | null         (default "Proposed policy" + effective date, null = hide)
  notice    : { title, text } | null         (default draft notice, null = hide)
*/
const PolicyOverview = function ({
  id,
  eyebrow = "01 / Your Information",
  title = "A clear view of privacy.",
  meta = DEFAULT_META,
  notice = DEFAULT_NOTICE,
}) {
  const root = useRef(null);
  const headingId = useId();

  const titleLines = toLines(title);

  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);
      const pick = function (sel) {
        return root.current.querySelector(sel);
      };

      mm.add("(prefers-reduced-motion: no-preference)", function () {
        /* ----- A. Header: eyebrow + title (mask lines) + meta ----- */
        gsap.set(q('[data-anim="eyebrow"]'), { y: 12 });
        gsap.set(q('[data-anim="line"]'), { yPercent: 115, rotate: 3, opacity: 1 });
        gsap.set(q('[data-anim="meta"]'), { y: 24 });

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
            q('[data-anim="meta"]'),
            { opacity: 1, y: 0, duration: 1.1, clearProps: "transform" },
            0.5
          );

        /* ----- B. Notice card: clip reveal -> title -> text ----- */
        const card = pick('[data-anim="card"]');
        if (card) {
          gsap.set(card, { clipPath: CLIP_HIDDEN });
          gsap
            .timeline({
              scrollTrigger: { trigger: card, start: "top 92%", once: true },
            })
            .to(
              card,
              { opacity: 1, clipPath: CLIP_FULL, duration: 1.2, ease: "power4.inOut", clearProps: "clipPath" },
              0
            )
            .from(
              q('[data-anim="ctitle"]'),
              { opacity: 0, y: 14, duration: 0.8, ease: "power3.out" },
              0.5
            )
            .from(
              q('[data-anim="ctext"]'),
              { opacity: 0, y: 14, duration: 0.8, ease: "power3.out" },
              0.62
            );
        }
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
      id={id}
      aria-labelledby={headingId}
    >
      <style dangerouslySetInnerHTML={{ __html: PRE_CSS }} />

      <div className={styles.inner}>
        {eyebrow && (
          <p className={styles.eyebrow} data-anim="eyebrow" data-po="hide">
            {eyebrow}
          </p>
        )}

        {/* ---------- Title + meta ---------- */}
        <div className={styles.top}>
          <h1 id={headingId} className={styles.title}>
            {titleLines.map(function (line) {
              return (
                <span key={line} style={MASK}>
                  <span style={MASK_INNER} data-anim="line" data-po="hide">
                    {line}
                  </span>
                </span>
              );
            })}
          </h1>

          {meta && (
            <p className={styles.meta} data-anim="meta" data-po="hide">
              {meta.label && <span className={styles.metaLabel}>{meta.label}</span>}
              {/* {meta.text && <span className={styles.metaText}>{meta.text}</span>} */}
            </p>
          )}
        </div>

        {/* ---------- Notice card ---------- */}
        {/* {notice && (
          <div className={styles.card} data-anim="card" data-po="hide">
            {notice.title && (
              <h2 className={styles.cardTitle} data-anim="ctitle">
                {notice.title}
              </h2>
            )}
            {notice.text && (
              <p className={styles.cardText} data-anim="ctext">
                {notice.text}
              </p>
            )}
          </div>
        )} */}
      </div>
    </section>
  );
};

export default PolicyOverview;