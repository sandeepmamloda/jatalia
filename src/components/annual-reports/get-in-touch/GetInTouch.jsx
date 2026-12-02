
"use client";

import { useRef } from "react";
import styles from "./GetInTouch.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Updated Content ---------- */

const EYEBROW = "02 / Get in Touch";

const titleLines = ["Looking for", "more information?"];

const introLines = [
  "Contact the Company for annual-report and",
  "shareholder enquiries.",
];

const contact = {
  label: "Email",
  email: "cs.compliance@norfolk.ltd",
  href: "mailto:cs.compliance@norfolk.ltd",
};

const MASK = {
  display: "block",
  overflow: "hidden",
  padding: "0.05em 0 0.16em",
  margin: "-0.05em 0 -0.16em",
};

const PRE_CSS =
  "@media (prefers-reduced-motion: no-preference){" +
  "[data-rl=hide]{opacity:0}" +
  "}";

const GetInTouch = function () {
  const root = useRef(null);

  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);
      const pick = (sel) => root.current.querySelector(sel);

      mm.add("(prefers-reduced-motion: no-preference)", function () {
        gsap.set(q('[data-anim="eyebrow"]'), { y: 12 });

        gsap.set(q('[data-anim="line"]'), {
          yPercent: 115,
          rotate: 3,
          opacity: 1,
        });

        gsap.set(q('[data-anim="intro"]'), { y: 24 });
        gsap.set(q('[data-anim="email"]'), { y: 20 });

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
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              clearProps: "transform",
            },
            0
          )
          .to(
            q('[data-anim="line"]'),
            {
              yPercent: 0,
              rotate: 0,
              duration: 1.3,
              stagger: 0.12,
              clearProps: "transform",
            },
            0.15
          )
          .to(
            q('[data-anim="intro"]'),
            {
              opacity: 1,
              y: 0,
              duration: 1.1,
              clearProps: "transform",
            },
            0.5
          )
          .to(
            q('[data-anim="email"]'),
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              clearProps: "transform",
            },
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
      id="get-in-touch"
      aria-labelledby="contact-heading"
    >
      <style dangerouslySetInnerHTML={{ __html: PRE_CSS }} />

      <div className={styles.inner}>
        <p
          className={styles.eyebrow}
          data-anim="eyebrow"
          data-rl="hide"
        >
          {EYEBROW}
        </p>

        <div className={styles.top}>
          <h2 id="contact-heading" className={styles.title}>
            {titleLines.map(function (line) {
              return (
                <span key={line} style={MASK}>
                  <span data-anim="line" data-rl="hide">
                    {line}
                  </span>
                </span>
              );
            })}
          </h2>

          <p
            className={styles.intro}
            data-anim="intro"
            data-rl="hide"
          >
            {introLines.map(function (line) {
              return (
                <span key={line} className={styles.introLine}>
                  {line}
                </span>
              );
            })}
          </p>
        </div>

        <div className={styles.contact} data-anim="email" data-rl="hide">
          <p className={styles.contactLabel}>
            {contact.label}
          </p>

          <a
            href={contact.href}
            className={styles.email}
            aria-label={`Send an email to ${contact.email}`}
          >
            {contact.email}
          </a>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
