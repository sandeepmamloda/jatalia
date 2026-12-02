"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./PrivacyDetails.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Default content (Privacy Policy): props se override hota hai ---------- */
const DEFAULT_SECTIONS = [
  {
    id: "about-this-policy",
    title: "About this policy",
    text: "This proposed Privacy Policy applies to jatalia.in and enquiries sent to Jatalia Global Ventures Limited (“the Company”, “we” or “us”). It explains how personal information may be handled when you browse this website or communicate with us. It does not replace any separate notice that may apply to a specific transaction, statutory process or service.",
  },
  {
    id: "information-you-provide",
    title: "Information you provide",
    text: "When you contact us through the website or by email, you may provide your name, email address, telephone number, message and any information included in your correspondence. Please provide only details relevant to your enquiry. Avoid sending sensitive personal information or confidential documents unless the Company has specifically requested them through an appropriate channel.",
  },
  {
    id: "how-information-is-used",
    title: "How information is used",
    text: "Information supplied in an enquiry may be used to respond to your questions, communicate with you and maintain relevant correspondence. Information may also be processed to administer and secure the website, address misuse, and meet applicable legal or regulatory obligations. Any additional purpose should be explained through an appropriate notice and, where required by law, supported by consent or another lawful basis.",
  },
  {
    id: "cookies-and-technical-data",
    title: "Cookies & technical data",
    text: "Website hosting and related technologies may process technical information such as IP address, browser type, device information, access time and pages requested. Cookies, if used, may store information on your device. You can manage cookies through your browser settings; restricting them may affect website features. The final policy and any cookie notice should identify the technologies actually used and the choices available.",
  },
  {
    id: "sharing-information",
    title: "Sharing information",
    text: "Personal information may need to be shared with authorised personnel or service providers who support website operation and enquiry handling, subject to appropriate confidentiality and security arrangements. Information may also be disclosed where required by applicable law, a court order or a lawful regulatory request. Any other sharing, international transfer or use by third parties should be assessed and disclosed before it takes place.",
  },
  {
    id: "retention-and-security",
    title: "Retention & security",
    text: "Personal information should be kept only for as long as needed for the purpose for which it was collected and for applicable legal, regulatory or record-keeping requirements. Appropriate organisational and technical safeguards should be used to protect it. No internet transmission or electronic storage system is completely secure. Specific retention schedules and safeguards must be confirmed as part of approving this policy.",
  },
  {
    id: "your-choices-and-requests",
    title: "Your choices & requests",
    text: "You may choose not to provide information, although this may limit the Company’s ability to respond to an enquiry. For questions about your information, or to request access, correction, deletion or withdrawal of consent where applicable, contact the Company using the details below. Requests are subject to applicable law, any necessary identity verification and lawful record-retention requirements.",
  },
  {
    id: "links-and-policy-updates",
    title: "Links & policy updates",
    text: "This website may contain links to external websites or documents. Their privacy practices are governed by the relevant organisations, so please review their notices separately. This policy may be revised to reflect changes in the website, data-handling practices or legal requirements. Once approved, the current version and its effective date should be displayed on this page.",
  },
];

const DEFAULT_HELP = {
  label: "Privacy Questions?",
  value: "[Confirm privacy contact email]",
  href: "mailto:info@jatalia.in",
  text: ["Company contact details", "are listed below."],
};

const CLIP_HIDDEN = "inset(100% 0% 0% 0% round 1.5rem)";
const CLIP_FULL = "inset(0% 0% 0% 0% round 1.5rem)";

const ArrowUpRight = () => (
  <svg width="100%" height="100%" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path
      d="M2.5 9.5L9.5 2.5M9.5 2.5H3.5M9.5 2.5V8.5"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* "text" ya ["line 1", "line 2"] dono chalega */
const toLines = function (value) {
  return Array.isArray(value) ? value : [value];
};

/* Initial hidden states: SIRF jab motion allowed ho.
   Ye <style> tag isi component ke andar render hota hai, taaki pehle paint pe flash na aaye. */
const PRE_CSS =
  "@media (prefers-reduced-motion: no-preference){" +
  "[data-pd=hide]{opacity:0}" +
  "}";

/*
  Props:
  id         : string                                     (optional)
  tocLabel   : string                                     (default "In this policy")
  status     : string | null                              (default "Draft / not yet approved")
  help       : { label, value, href, text } | null        (default privacy questions card)
  sections   : [{ id, title, text }]                      (default privacy policy, 8 sections)
*/
const PolicyDetails = function ({
  id,
  tocLabel = "In this policy",
  status = "Draft / Not Yet Approved",
  help = DEFAULT_HELP,
  sections = DEFAULT_SECTIONS,
}) {
  const root = useRef(null);
  const [activeId, setActiveId] = useState(sections[0] ? sections[0].id : "");

  /* Scroll-spy: jo section screen ke upar-beech me ho wo active */
  useEffect(
    function () {
      if (typeof IntersectionObserver === "undefined") return;
      const els = sections
        .map(function (s) {
          return document.getElementById(s.id);
        })
        .filter(Boolean);
      if (!els.length) return;

      const io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) setActiveId(entry.target.id);
          });
        },
        { rootMargin: "-25% 0px -65% 0px" }
      );
      els.forEach(function (el) {
        io.observe(el);
      });
      return function () {
        io.disconnect();
      };
    },
    [sections]
  );

  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);
      const pick = function (sel) {
        return root.current.querySelector(sel);
      };

      mm.add("(prefers-reduced-motion: no-preference)", function () {
        /* ----- A. Sidebar: cards clip reveal -> items -> texts ----- */
        const cards = q('[data-anim="acard"]');
        if (cards.length) {
          gsap.set(cards, { clipPath: CLIP_HIDDEN });
          const tl = gsap.timeline({
            scrollTrigger: { trigger: pick('[data-anim="aside"]'), start: "top 92%", once: true },
          });
          cards.forEach(function (card, i) {
            tl.to(
              card,
              { opacity: 1, clipPath: CLIP_FULL, duration: 1.1, ease: "power4.inOut", clearProps: "clipPath" },
              i * 0.15
            );
          });
          tl.from(
            q('[data-anim="titem"]'),
            { opacity: 0, y: 14, duration: 0.7, stagger: 0.06, ease: "power3.out" },
            0.45
          ).from(
            q('[data-anim="atext"]'),
            { opacity: 0, y: 12, duration: 0.8, stagger: 0.08, ease: "power3.out" },
            0.6
          );
        }

        /* ----- B. Sections: har section apne scroll pe ----- */
        gsap.utils.toArray('[data-anim="sec"]', root.current).forEach(function (sec) {
          const sq = gsap.utils.selector(sec);
          gsap.set(sq('[data-anim="stitle"], [data-anim="stext"]'), { y: 24 });

          gsap
            .timeline({
              defaults: { ease: "power3.out" },
              scrollTrigger: { trigger: sec, start: "top 88%", once: true },
            })
            .to(
              sq('[data-anim="stitle"]'),
              { opacity: 1, y: 0, duration: 0.9, clearProps: "transform" },
              0
            )
            .to(
              sq('[data-anim="stext"]'),
              { opacity: 1, y: 0, duration: 1, clearProps: "transform" },
              0.12
            )
            .to(
              sq('[data-anim="rule"]'),
              { scaleX: 1, duration: 1.2, ease: "power3.inOut" },
              0.3
            );
        });
      });

      return function () {
        mm.revert();
      };
    },
    { scope: root }
  );

  const onTocClick = function (sectionId) {
    setActiveId(sectionId);
  };

  const external = help && /^https?:/i.test(help.href || "");

  return (
    <section ref={root} className={styles.section} id={id}>
      <style dangerouslySetInnerHTML={{ __html: PRE_CSS }} />

      <div className={styles.inner}>
        <div className={styles.grid}>
          {/* ---------- Sidebar ---------- */}
          <aside className={styles.aside} data-anim="aside">
            <nav
              className={styles.toc}
              aria-label={tocLabel}
              data-anim="acard"
              data-pd="hide"
            >
              <p className={styles.tocLabel} data-anim="atext">
                {tocLabel}
              </p>

              <ol className={styles.tocList}>
                {sections.map(function (s, i) {
                  const isActive = s.id === activeId;
                  return (
                    <li key={s.id} data-anim="titem">
                      <a
                        href={"#" + s.id}
                        className={`${styles.tocLink} ${isActive ? styles.tocActive : ""}`}
                        aria-current={isActive ? "location" : undefined}
                        onClick={function () {
                          onTocClick(s.id);
                        }}
                      >
                        <span className={styles.tocNum}>{String(i + 1).padStart(2, "0")}</span>
                        <span className={styles.tocText}>{s.title}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>

              {status && (
                <p className={styles.status} data-anim="atext">
                  {status}
                </p>
              )}
            </nav>

            {help && (
              <div className={styles.help} data-anim="acard" data-pd="hide">
                <p className={styles.helpLabel} data-anim="atext">
                  {help.label}
                </p>

                <a
                  href={help.href}
                  className={styles.helpValue}
                  data-anim="atext"
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <span className={styles.helpValueText}>{help.value}</span>
                  <span className={styles.arrow} aria-hidden="true">
                    <span className={styles.arrowOut}>
                      <ArrowUpRight />
                    </span>
                    <span className={styles.arrowIn}>
                      <ArrowUpRight />
                    </span>
                  </span>
                </a>

                {help.text && (
                  <p className={styles.helpText} data-anim="atext">
                    {toLines(help.text).map(function (line) {
                      return (
                        <span key={line} className={styles.helpLine}>
                          {line}
                        </span>
                      );
                    })}
                  </p>
                )}
              </div>
            )}
          </aside>

          {/* ---------- Content ---------- */}
          <div className={styles.content}>
            {sections.map(function (s, i) {
              return (
                <section
                  key={s.id}
                  id={s.id}
                  className={styles.sec}
                  data-anim="sec"
                  aria-labelledby={s.id + "-title"}
                >
                  <h2
                    id={s.id + "-title"}
                    className={styles.secTitle}
                    data-anim="stitle"
                    data-pd="hide"
                  >
                    <span>{String(i + 1).padStart(2, "0")} / </span>
                    {s.title}
                  </h2>

                  <p className={styles.secText} data-anim="stext" data-pd="hide">
                    {s.text}
                  </p>

                  <span className={styles.rule} data-anim="rule" aria-hidden="true" />
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PolicyDetails;