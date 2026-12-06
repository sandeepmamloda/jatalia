"use client";

import { Fragment, useRef } from "react";
import styles from "./CorporateInfo.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Content: yahin se edit karo ---------- */
const EYEBROW = "04/ Corporate Information";
const TITLE = "Company at a glance";

const HEAD = { label: "Item", value: "Details" };

/*
  label : left column (dark, medium)
  value : right column
  tone  : "dark" (dark green) ya "muted" (gray)
  email : (optional) value ke andar jo email hai, wo click karne layak link ban jayega
*/
const ROWS = [
  { label: "Name", value: "Jatalia Global Ventures Limited", tone: "dark" },
  { label: "CIN", value: "L74110DL1987PLC350280", tone: "muted" },
  // {
  //   label: "Registered Office",
  //   value: "500, 5 th Floor, ITL Twin Tower, Netaji Subhash Place, Pitampura, Delhi, North Delhi, Delhi, 110034",
  //   tone: "muted",
  // },
  { label: "Listed on", value: "BSE Limited — Scrip Code 519319", tone: "dark" },
  { label: "ISIN", value: "INE847M01011", tone: "muted" },
  {
    label: "Registrar & Share Transfer Agent",
    value:
      "RCMC Share Registry Pvt. Ltd, B-25/1, First Floor, Okhla Industrial Area, Phase – 2, New Delhi, Delhi,110020 (E): investor.services@rcmcdelhi.com",
    tone: "muted",
    email: "investor.services@rcmcdelhi.com",
  },
  { label: "Bankers", value: "Kotak Mahindra Bank Limited", tone: "muted" },
  {
    label: "Investor email",
    value: "info@norfolk.ltd",
    tone: "muted",
    email: "info@norfolk.ltd",
  },
];

/* value ke andar email ho toh use mailto link bana do, baaki text waisa hi */
const Value = function ({ value, email }) {
  if (!email || value.indexOf(email) === -1) return value;
  const parts = value.split(email);
  return parts.map(function (part, i) {
    return (
      <Fragment key={i}>
        {part}
        {i < parts.length - 1 && (
          <a href={`mailto:${email}`} className={styles.mail}>
            {email}
          </a>
        )}
      </Fragment>
    );
  });
};

const CorporateInfo = function () {
  const root = useRef(null);

  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);

      mm.add("(prefers-reduced-motion: no-preference)", function () {
        /* ---------- 1. Left: eyebrow -> title (mask se neeche se upar) ---------- */
        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: q('[data-anim="head"]')[0], start: "top 85%", once: true },
          })
          .from(q('[data-anim="eyebrow"]'), { y: 20, opacity: 0, duration: 0.8 })
          .from(q('[data-anim="line"]'), { yPercent: 110, duration: 1.2 }, "-=0.5");

        /* ---------- 2. Table: header -> rows ek ke baad ek fade-up ---------- */
        gsap
          .timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: { trigger: q('[data-anim="table"]')[0], start: "top 85%", once: true },
          })
          .from(q('[data-anim="thead"]'), { y: 20, opacity: 0, duration: 0.8 })
          .from(
            q('[data-anim="row"]'),
            { y: 20, opacity: 0, duration: 0.7, stagger: 0.07 },
            "-=0.5"
          );
      });

      return function () {
        mm.revert();
      };
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.section} aria-labelledby="corporate-heading">
      <div className={styles.container}>
        {/* ---------- Left: eyebrow + title ---------- */}
        <div className={styles.head} data-anim="head">
          <p className={styles.eyebrow} data-anim="eyebrow">
            {EYEBROW}
          </p>
          <h2 id="corporate-heading" className={styles.title}>
            <span className={styles.line}>
              <span className={styles.lineInner} data-anim="line">
                {TITLE}
              </span>
            </span>
          </h2>
        </div>

        {/* ---------- Right: table ---------- */}
        <div className={styles.table} data-anim="table">
          <div className={styles.thead} data-anim="thead" aria-hidden="true">
            <span className={styles.th}>{HEAD.label}</span>
            <span className={styles.th}>{HEAD.value}</span>
          </div>

          <dl className={styles.rows}>
            {ROWS.map(function (row) {
              return (
                <div key={row.label} className={styles.row} data-anim="row">
                  <dt className={styles.label}>{row.label}</dt>
                  <dd className={`${styles.value} ${row.tone === "dark" ? styles.dark : styles.muted}`}>
                    <Value value={row.value} email={row.email} />
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default CorporateInfo;