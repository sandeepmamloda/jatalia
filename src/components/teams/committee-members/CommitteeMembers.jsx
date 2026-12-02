"use client";

import { useRef, useState } from "react";
import styles from "./CommitteeMembers.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Content: yahin se edit karo ---------- */
const EYEBROW = "02 / Committee Members";

const titleLines = ["Focused committees.", "Shared responsibility."];

const intro =
  "Committee composition and terms of reference are pending confirmation.";

const MEMBERS = ["[Confirm chairperson and members]","",""];

const committees = [
  { id: 1, title: "Audit Committee", members: MEMBERS },
  { id: 2, title: "Stakeholder Relationship Committee", members: MEMBERS },
  { id: 3, title: "Nomination and Remuneration Committee", members: MEMBERS },
];

const CLIP_HIDDEN = "inset(100% 0% 0% 0% round 2rem)";
const CLIP_FULL = "inset(0% 0% 0% 0% round 2rem)";

const MASK = {
  display: "block",
  overflow: "hidden",
  padding: "0.05em 0 0.16em",
  margin: "-0.05em 0 -0.16em",
};
const MASK_INNER = { display: "block", transformOrigin: "left bottom" };

/* Pehle paint pe flash na aaye, isliye hidden state CSS mein bhi */
const PRE_CSS =
  "@media (prefers-reduced-motion: no-preference){" +
  "[data-cm=hide]{opacity:0}" +
  "}";

const CommitteeMembers = function () {
  const root = useRef(null);
  const [active, setActive] = useState(0);

  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);
      const pick = function (sel) {
        return root.current.querySelector(sel);
      };

      /* A. Header */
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
          .to(q('[data-anim="intro"]'), { opacity: 1, y: 0, duration: 1.1, clearProps: "transform" }, 0.5);
      });

      /* B. Cards */
      function addCard(tl, card, pos) {
        const cq = gsap.utils.selector(card);
        tl.to(
          card,
          { opacity: 1, clipPath: CLIP_FULL, duration: 1.2, ease: "power4.inOut", clearProps: "clipPath" },
          pos
        )
          .from(cq('[data-anim="cnum"]'), { yPercent: 110, duration: 0.9, ease: "power4.out" }, pos + 0.45)
          .from(cq('[data-anim="ctitle"]'), { opacity: 0, y: 14, duration: 0.8, ease: "power3.out" }, pos + 0.6)
          .from(cq('[data-anim="cmembers"]'), { opacity: 0, y: 14, duration: 0.8, ease: "power3.out" }, pos + 0.72);
      }

      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 901px)", function () {
        const cards = gsap.utils.toArray('[data-anim="card"]', root.current);
        gsap.set(cards, { clipPath: CLIP_HIDDEN });
        const tl = gsap.timeline({
          scrollTrigger: { trigger: pick('[data-anim="list"]'), start: "top 88%", once: true },
        });
        cards.forEach(function (card, i) {
          addCard(tl, card, i * 0.15);
        });
      });

      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 900px)", function () {
        const cards = gsap.utils.toArray('[data-anim="card"]', root.current);
        gsap.set(cards, { clipPath: CLIP_HIDDEN });
        cards.forEach(function (card) {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: card, start: "top 92%", once: true },
          });
          addCard(tl, card, 0);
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
      id="committee-members"
      aria-labelledby="committee-members-heading"
    >
      <style dangerouslySetInnerHTML={{ __html: PRE_CSS }} />

      <div className={styles.inner}>
        <p className={styles.eyebrow} data-anim="eyebrow" data-cm="hide">
          {EYEBROW}
        </p>

        <div className={styles.top}>
          <h2 id="committee-members-heading" className={styles.title}>
            {titleLines.map(function (line) {
              return (
                <span key={line} style={MASK}>
                  <span style={MASK_INNER} data-anim="line" data-cm="hide">
                    {line}
                  </span>
                </span>
              );
            })}
          </h2>

          <p className={styles.intro} data-anim="intro" data-cm="hide">
            {intro}
          </p>
        </div>

        <ul
          className={styles.list}
          data-anim="list"
          onMouseLeave={function () {
            setActive(0);
          }}
        >
          {committees.map(function (item, index) {
            return (
              <li
                key={item.id}
                className={`${styles.card} ${active === index ? styles.cardActive : ""}`}
                tabIndex={0}
                data-anim="card"
                data-cm="hide"
                onMouseEnter={function () {
                  setActive(index);
                }}
                onFocus={function () {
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

                <h3 className={styles.cardTitle} data-anim="ctitle">
                  {item.title}
                </h3>

                <ul className={styles.members} data-anim="cmembers">
                  {item.members.map(function (name) {
                    return <li key={name}>{name}</li>;
                  })}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default CommitteeMembers;