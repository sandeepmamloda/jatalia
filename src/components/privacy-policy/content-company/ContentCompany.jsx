"use client";

import { useRef } from "react";
import styles from "./ContentCompany.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Content: yahin se edit karo ---------- */
const EYEBROW = "09 / Contact the Company";

const titleLines = ["Questions about", "your information?"];

const COMPANY = "Jatalia Global Ventures Limited";

const ADDRESS =
  "Registered Office: 500, 5 th Floor, ITL Twin Tower, Netaji Subhash Place, Pitampura, Delhi, North Delhi, Delhi, 110034";

const EMAIL = "cs.compliance@norfolk.ltd";

/* ---------- Mask (overflow hidden) wrapper: text neeche se upar slide hota hai ---------- */
const MASK = {
  display: "block",
  overflow: "hidden",
  padding: "0.05em 0 0.16em",
  margin: "-0.05em 0 -0.16em",
};
const MASK_INNER = { display: "block", transformOrigin: "left bottom" };

/* Initial hidden state: SIRF jab motion allowed ho (pehle paint pe flash na aaye) */
const PRE_CSS =
  "@media (prefers-reduced-motion: no-preference){" +
  "[data-cc=hide]{opacity:0}" +
  "}";

const ContactCompany = function () {
  const root = useRef(null);

  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);
      const pick = function (sel) {
        return root.current.querySelector(sel);
      };

      mm.add("(prefers-reduced-motion: no-preference)", function () {
        gsap.set(q('[data-anim="eyebrow"]'), { y: 12 });
        gsap.set(q('[data-anim="line"]'), { yPercent: 115, rotate: 3, opacity: 1 });
        gsap.set(q('[data-anim="email"]'), { y: 24 });
        gsap.set(q('[data-anim="info"]'), { y: 24 });

        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: {
              trigger: pick('[data-anim="eyebrow"]'),
              start: "top 90%",
              once: true,
            },
          })
          .to(
            q('[data-anim="eyebrow"]'),
            { opacity: 1, y: 0, duration: 0.8, clearProps: "transform" },
            0
          )
          .to(
            q('[data-anim="line"]'),
            { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.12, clearProps: "transform" },
            0.15
          )
          .to(
            q('[data-anim="info"]'),
            { opacity: 1, y: 0, duration: 1.1, stagger: 0.1, clearProps: "transform" },
            0.5
          )
          .to(
            q('[data-anim="email"]'),
            { opacity: 1, y: 0, duration: 1.1, clearProps: "transform" },
            0.65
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
      id="contact-company"
      aria-labelledby="contact-company-heading"
    >
      <style dangerouslySetInnerHTML={{ __html: PRE_CSS }} />

      <div className={styles.inner}>
        <p className={styles.eyebrow} data-anim="eyebrow" data-cc="hide">
          {EYEBROW}
        </p>

        <div className={styles.top}>
          {/* ---------- Left: title + email ---------- */}
          <div className={styles.left}>
            <h2 id="contact-company-heading" className={styles.title}>
              {titleLines.map(function (line) {
                return (
                  <span key={line} style={MASK}>
                    <span style={MASK_INNER} data-anim="line" data-cc="hide">
                      {line}
                    </span>
                  </span>
                );
              })}
            </h2>

            <a
              className={styles.email}
              href={`mailto:${EMAIL}`}
              data-anim="email"
              data-cc="hide"
            >
              {EMAIL}
            </a>
          </div>

          {/* ---------- Right: company + address ---------- */}
          <div className={styles.right}>
            <p className={styles.company} data-anim="info" data-cc="hide">
              {COMPANY}
            </p>
            <address className={styles.address} data-anim="info" data-cc="hide">
              {ADDRESS}
            </address>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCompany;