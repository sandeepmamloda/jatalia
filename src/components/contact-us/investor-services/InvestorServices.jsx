"use client";

import { Fragment, useRef } from "react";
import styles from "./InvestorServices.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* =========================================================
   Content: yahin se edit karo
   ========================================================= */

/* ---------- 7.2 Investor Grievances ---------- */
const GRIEVANCE = {
  title: "Investor Grievances",
  label: "Compliance Officer",
  name: "Ms. Manshi Gandhi, Company Secretary & Compliance Officer",
  email: "cs.compliance@norfolk.ltd",
  // note me "link.text" wala hissa clickable link ban jata hai
  note: "Shareholders may write to the Compliance Officer for any query or grievance. If a complaint is not resolved, it may be lodged on SEBI's SCORES portal (scores.sebi.gov.in).",
  link: { text: "scores.sebi.gov.in", href: "https://scores.sebi.gov.in" },
};

/* ---------- 7.3 Registrar & Share Transfer Agent ---------- */
const RTA = {
  title: "Registrar & Share Transfer Agent",
  intro: "For transfer, transmission, change of address, KYC and dematerialisation.",
  details:
    "RCMC Share Registry Pvt. Ltd, B-25/1, First Floor, Okhla Industrial Area, Phase – 2, New Delhi, Delhi,110020 (E):investor.services@rcmcdelhi.com",
  email: "investor.services@rcmcdelhi.com",
};

/* ---------- 7.4 Key Managerial Personnel — Contacts ---------- */
const KMP_CONTACTS = {
  title: "Key Managerial Personnel — Contacts",
  head: { name: "Name", designation: "Designation", email: "Email" },
  rows: [
    {
      name: "Ms. Manshi Gandhi",
      designation: "Company Secretary & Compliance Officer",
      email: "cs.compliance@norfolk.ltd",
    },
    // { name: "Mr. Example", designation: "Chief Financial Officer", email: "cfo@norfolk.ltd" },
  ],
};

/* text ke andar ek hissa (email / website) ko link bana do, baaki text waisa hi */
const LinkIn = function ({ text, part, href }) {
  if (!part || text.indexOf(part) === -1) return text;
  const pieces = text.split(part);
  const external = href.indexOf("http") === 0;
  return pieces.map(function (piece, i) {
    return (
      <Fragment key={i}>
        {piece}
        {i < pieces.length - 1 && (
          <a
            href={href}
            className={styles.inlineLink}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {part}
          </a>
        )}
      </Fragment>
    );
  });
};

/* title: mask se neeche se upar aata hai */
const Title = function ({ id, children }) {
  return (
    <h2 id={id} className={styles.title}>
      <span className={styles.line}>
        <span className={styles.lineInner} data-anim="line">
          {children}
        </span>
      </span>
    </h2>
  );
};

const InvestorServices = function () {
  const root = useRef(null);

  useGSAP(
    function () {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", function () {
        // har section apne scroll pe: title mask -> content fade-up
        gsap.utils.toArray("[data-anim='block']", root.current).forEach(function (block) {
          const bq = gsap.utils.selector(block);
          gsap
            .timeline({
              defaults: { ease: "power4.out" },
              scrollTrigger: { trigger: block, start: "top 85%", once: true },
            })
            .from(bq("[data-anim='line']"), { yPercent: 110, duration: 1.2 })
            .from(
              bq("[data-anim='item']"),
              { y: 24, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out" },
              "-=0.85"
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
    <div ref={root}>
      {/* =================== 7.2 Investor Grievances =================== */}
      <section
        className={`${styles.section} ${styles.cream}`}
        id="investor-grievances"
        aria-labelledby="grievances-heading"
        data-anim="block"
      >
        <div className={`${styles.container} ${styles.split}`}>
          <Title id="grievances-heading">{GRIEVANCE.title}</Title>

          <div className={styles.right}>
            <div className={styles.contactCard} data-anim="item">
              <p className={styles.cardLabel}>{GRIEVANCE.label}</p>
              <p className={styles.cardName}>{GRIEVANCE.name}</p>
              <a href={`mailto:${GRIEVANCE.email}`} className={styles.cardEmail}>
                {GRIEVANCE.email}
              </a>
            </div>

            <p className={styles.note} data-anim="item">
              <LinkIn text={GRIEVANCE.note} part={GRIEVANCE.link.text} href={GRIEVANCE.link.href} />
            </p>
          </div>
        </div>
      </section>

      {/* =================== 7.3 Registrar & Share Transfer Agent =================== */}
      <section
        className={`${styles.section} ${styles.white}`}
        id="registrar"
        aria-labelledby="registrar-heading"
        data-anim="block"
      >
        <div className={`${styles.container} ${styles.split}`}>
          <Title id="registrar-heading">{RTA.title}</Title>

          <div className={styles.right}>
            <p className={styles.rtaIntro} data-anim="item">
              {RTA.intro}
            </p>
            <p className={styles.rtaBox} data-anim="item">
              <LinkIn text={RTA.details} part={RTA.email} href={`mailto:${RTA.email}`} />
            </p>
          </div>
        </div>
      </section>

      {/* =================== 7.4 Key Managerial Personnel — Contacts =================== */}
      <section
        className={`${styles.section} ${styles.cream}`}
        id="kmp-contacts"
        aria-labelledby="kmp-contacts-heading"
        data-anim="block"
      >
        <div className={styles.container}>
          <Title id="kmp-contacts-heading">{KMP_CONTACTS.title}</Title>

          <div className={styles.table} role="table" aria-label={KMP_CONTACTS.title} data-anim="item">
            <div className={`${styles.tr} ${styles.thead}`} role="row">
              <span className={styles.th} role="columnheader">{KMP_CONTACTS.head.name}</span>
              <span className={styles.th} role="columnheader">{KMP_CONTACTS.head.designation}</span>
              <span className={styles.th} role="columnheader">{KMP_CONTACTS.head.email}</span>
            </div>

            {KMP_CONTACTS.rows.map(function (row) {
              return (
                <div key={row.email + row.name} className={styles.tr} role="row">
                  {/* data-label: mobile pe har value ke upar chhota label dikhta hai */}
                  <span className={`${styles.td} ${styles.tdName}`} role="cell" data-label={KMP_CONTACTS.head.name}>
                    {row.name}
                  </span>
                  <span className={styles.td} role="cell" data-label={KMP_CONTACTS.head.designation}>
                    {row.designation}
                  </span>
                  <span className={`${styles.td} ${styles.tdMuted}`} role="cell" data-label={KMP_CONTACTS.head.email}>
                    <a href={`mailto:${row.email}`} className={styles.inlineLink}>
                      {row.email}
                    </a>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default InvestorServices;