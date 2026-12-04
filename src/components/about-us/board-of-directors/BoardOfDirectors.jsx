"use client";

import { useRef, useState } from "react";
import styles from "./BoardOfDirectors.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Content: yahin se edit karo ---------- */
const EYEBROW = "01 / Board of Directors";

const titleLines = ["People guiding", "the next chapter."];

const introLines = ["The Board of Directors of Jatalia Global", "Ventures Limited."];

const FEATURED_LABEL = "Board of Directors";

/* pdf: apni PDF ka path ya link yahan daalo.
   Local PDF ke liye file ko `public/pdfs/` folder me rakho aur path "/pdfs/file-name.pdf" likho. */
const directors = [
  {
    id: 1,
    nameLines: ["Mr. Baljit Singh"],
    role: "Chairman; Non-Executive, Non-Independent Director",
    pdf: "/files/intro/Mr.Baljit Singh.pdf",
  },
  {
    id: 2,
    nameLines: ["Ms. Honey Baljit Singh"],
    role: "Non-Executive, Non-Independent Director",
    pdf: "/files/intro/Ms.Honey Baljit Singh.pdf",
  },
  {
    id: 3,
    nameLines: ["Ms. Upveen Harpal"],
    role: "Non-Executive, Non-Independent Director",
    pdf: "/files/intro/Ms.Honey Baljit Singh.pdf",
  },
];

const CLIP_HIDDEN = "inset(100% 0% 0% 0% round 2rem)";
const CLIP_FULL = "inset(0% 0% 0% 0% round 2rem)";

/* ---------- Sab kuch JSX ke andar: koi CSS file change nahi ---------- */

// Mask (overflow hidden) wrapper: text neeche se upar slide hota hai
const MASK = {
  display: "block",
  overflow: "hidden",
  padding: "0.05em 0 0.16em",
  margin: "-0.05em 0 -0.16em",
};
const MASK_INNER = { display: "block", transformOrigin: "left bottom" };

/* Poore card ke upar transparent link (UI me koi change nahi) */
const CARD_LINK = {
  position: "absolute",
  inset: 0,
  zIndex: 2,
  borderRadius: "inherit",
  cursor: "pointer",
};

/* Initial hidden states: SIRF jab motion allowed ho.
   Ye <style> tag isi component ke andar render hota hai, taaki pehle paint pe flash na aaye. */
const PRE_CSS =
  "@media (prefers-reduced-motion: no-preference){" +
  "[data-bd=hide]{opacity:0}" +
  "}";

const BoardOfDirectors = function () {
  const root = useRef(null);
  const [active, setActive] = useState(0);

  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);
      const pick = function (sel) {
        return root.current.querySelector(sel);
      };

      /* =====================================================
         A. Header: eyebrow + title (mask lines) + side paragraph
         ===================================================== */
      mm.add("(prefers-reduced-motion: no-preference)", function () {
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
      });

      /* =====================================================
         B. Cards: clip reveal -> number mask -> label/name/role fade
         ===================================================== */
      function addCard(tl, card, pos) {
        const cq = gsap.utils.selector(card);
        tl.to(
          card,
          { opacity: 1, clipPath: CLIP_FULL, duration: 1.2, ease: "power4.inOut", clearProps: "clipPath" },
          pos
        )
          .from(
            cq('[data-anim="cnum"]'),
            { yPercent: 110, duration: 0.9, ease: "power4.out" },
            pos + 0.45
          )
          .from(
            cq('[data-anim="clabel"]'),
            { opacity: 0, y: 12, duration: 0.8, ease: "power3.out" },
            pos + 0.55
          )
          .from(
            cq('[data-anim="cname"]'),
            { opacity: 0, y: 16, duration: 0.8, ease: "power3.out" },
            pos + 0.62
          )
          .from(
            cq('[data-anim="crole"]'),
            { opacity: 0, y: 14, duration: 0.8, ease: "power3.out" },
            pos + 0.74
          );
      }

      /* Desktop/tablet: saare cards ek trigger, stagger ke saath */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 701px)",
        function () {
          const cards = gsap.utils.toArray('[data-anim="card"]', root.current);
          gsap.set(cards, { clipPath: CLIP_HIDDEN });
          const tl = gsap.timeline({
            scrollTrigger: { trigger: pick('[data-anim="list"]'), start: "top 88%", once: true },
          });
          cards.forEach(function (card, i) {
            addCard(tl, card, i * 0.14);
          });
        }
      );

      /* Mobile: cards ek ke neeche ek, har card apne scroll pe */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (max-width: 700px)",
        function () {
          const cards = gsap.utils.toArray('[data-anim="card"]', root.current);
          gsap.set(cards, { clipPath: CLIP_HIDDEN });
          cards.forEach(function (card) {
            const tl = gsap.timeline({
              scrollTrigger: { trigger: card, start: "top 92%", once: true },
            });
            addCard(tl, card, 0);
          });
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
      id="board-of-directors"
      aria-labelledby="board-heading"
    >
      <style dangerouslySetInnerHTML={{ __html: PRE_CSS }} />

      <div className={styles.inner}>
        <p className={styles.eyebrow} data-anim="eyebrow" data-bd="hide">
          {EYEBROW}
        </p>

        {/* ---------- Title + side paragraph ---------- */}
        <div className={styles.top}>
          <h2 id="board-heading" className={styles.title}>
            {titleLines.map(function (line) {
              return (
                <span key={line} style={MASK}>
                  <span style={MASK_INNER} data-anim="line" data-bd="hide">
                    {line}
                  </span>
                </span>
              );
            })}
          </h2>

          <p className={styles.intro} data-anim="intro" data-bd="hide">
            {introLines.map(function (line) {
              return (
                <span key={line} className={styles.introLine}>
                  {line}
                </span>
              );
            })}
          </p>
        </div>

        {/* ---------- Director cards ---------- */}
        <ul
          className={styles.list}
          data-anim="list"
          onMouseLeave={function () {
            setActive(0);
          }}
        >
          {directors.map(function (item, index) {
            const isFeatured = index === 0;
            return (
              <li
                key={item.id}
                className={`${styles.card} ${isFeatured ? styles.featured : ""} ${
                  active === index ? styles.cardActive : ""
                }`}
                data-anim="card"
                data-bd="hide"
                onMouseEnter={function () {
                  setActive(index);
                }}
                onFocus={function () {
                  setActive(index);
                }}
              >
                {/* Poora card clickable: click par PDF naye tab me khulti hai */}
                <a
                  href={item.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={CARD_LINK}
                  aria-label={`${item.nameLines.join(" ")} - open PDF`}
                />

                <span className={styles.fill} aria-hidden="true" />

                <span className={styles.number}>
                  <span className={styles.mask}>
                    <span className={styles.maskInner} data-anim="cnum">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                </span>

                {isFeatured ? (
                  <div className={styles.featuredBody}>
                    <span className={styles.label} data-anim="clabel">
                      {FEATURED_LABEL}
                    </span>
                    <h3 className={styles.featuredName} data-anim="cname">
                      {item.nameLines.map(function (line) {
                        return (
                          <span key={line} className={styles.nameLine}>
                            {line}
                          </span>
                        );
                      })}
                    </h3>
                    <p className={styles.featuredRole} data-anim="crole">
                      {item.role}
                    </p>
                  </div>
                ) : (
                  <>
                    <h3 className={styles.name} data-anim="cname">
                      {item.nameLines.join(" ")}
                    </h3>
                    <p className={styles.role} data-anim="crole">
                      {item.role}
                    </p>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default BoardOfDirectors;