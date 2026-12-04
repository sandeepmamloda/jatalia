"use client";

import { useId, useRef } from "react";
import styles from "./content-company.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Default content (Terms & Conditions): props se override hota hai ---------- */
const DEFAULT_META = {
  label: "Proposed Terms",
  //   text: "Effective date: pending approval",
};

const DEFAULT_NOTICE = {
  title: "Draft for company & legal review",
  text: "This is proposed wording, not a verified legal document. Confirm company details, governing law, jurisdiction, liability wording and contact information with legal counsel before publishing.",
};

const DEFAULT_SECTIONS = [
  {
    id: "acceptance",
    title: "Acceptance of terms",
    paragraphs: [
      "By accessing or using the Jatalia Global Ventures Limited website, you agree to be bound by these Terms and Conditions.",
    ],
  },
  {
    id: "use",
    title: "Use of the website",
    paragraphs: ["You agree to use this website only for lawful purposes. You must not:"],
    list: [
      "Attempt to gain unauthorised access to the website, its servers or related systems.",
      "Introduce malicious code, or interfere with the normal operation of the website.",
      "Copy, scrape or reproduce content in a way that breaches these Terms.",
      "Use the website in a manner that could harm the company or other users.",
    ],
  },
  {
    id: "information",
    title: "Information on this website",
    paragraphs: [
      "Content on this website is provided for general information only. It does not constitute financial, investment, legal or tax advice, nor an offer or solicitation of any kind.",
      "We aim to keep information accurate and current, but we do not guarantee completeness or accuracy. Please confirm important details with us directly.",
    ],
  },
  {
    id: "ip",
    title: "Intellectual property",
    paragraphs: [
      "All content on this website, including text, graphics, logos, images, video and design, is owned by or licensed to Jatalia Global Ventures Limited and protected by applicable intellectual property laws.",
      "You may view and print pages for personal, non-commercial use. Any other use requires our prior written permission.",
    ],
  },
  {
    id: "disclaimer",
    title: "Disclaimer & liability",
    paragraphs: [
      "The website is provided on an “as is” and “as available” basis. To the fullest extent permitted by law, Jatalia Global Ventures Limited excludes liability for any loss or damage arising from the use of, or inability to use, this website or reliance on its content.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy",
    paragraphs: [
      "How we handle personal information is described in our Privacy Policy, which forms part of these Terms.",
    ],
  },
  {
    id: "changes",
    title: "Changes to these terms",
    paragraphs: [
      "We may update these Terms from time to time. The latest version will always be available on this page, and continued use of the website means you accept the updated Terms.",
    ],
  },
  {
    id: "contact",
    title: "Contact us",
    paragraphs: [
      "For questions about these Terms, please contact Jatalia Global Ventures Limited at info@norfolk.ltd",
    ],
  },
];

const CLIP_HIDDEN = "inset(100% 0% 0% 0% round 2rem)";
const CLIP_FULL = "inset(0% 0% 0% 0% round 2rem)";

/* "text" ya ["line 1", "line 2"] dono chalega */
const toLines = function (value) {
  return Array.isArray(value) ? value : [value];
};

/* 0 -> "01" */
const pad = function (n) {
  return String(n + 1).padStart(2, "0");
};

/* ---------- Email ko clickable banane ka helper ----------
   Text me jahan bhi email mile, wahan <a href="mailto:..."> ban jata hai.
   split() me capture group hai, isliye odd index (1, 3, 5...) hamesha email hota hai. */
const EMAIL_RE = /([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;

const linkify = function (text, linkClass) {
  if (typeof text !== "string") return text;

  return text.split(EMAIL_RE).map(function (part, i) {
    if (i % 2 === 1) {
      return (
        <a key={part + i} className={linkClass} href={"mailto:" + part}>
          {part}
        </a>
      );
    }
    return part;
  });
};

// Mask (overflow hidden) wrapper: text neeche se upar slide hota hai
const MASK = {
  display: "block",
  overflow: "hidden",
  padding: "0.05em 0 0.16em",
  margin: "-0.05em 0 -0.16em",
};
const MASK_INNER = { display: "block", transformOrigin: "left bottom" };

/* Initial hidden states: SIRF jab motion allowed ho (pehle paint pe flash nahi aayega) */
const PRE_CSS =
  "@media (prefers-reduced-motion: no-preference){" +
  "[data-tc=hide]{opacity:0}" +
  "}";

/*
  Props:
  id        : string                         (optional, anchor ke liye)
  eyebrow   : string                         (default "02 / Terms & Conditions")
  title     : string | string[]              (default "Terms of use.")
  meta      : { label, text } | null         (null = hide)
  notice    : { title, text } | null         (null = hide)
  sections  : [{ id, title, paragraphs[], list[] }]   (list optional)
  showIndex : boolean                        (default true, left sticky index)

  Note: paragraphs / list / notice text me email likhoge to auto clickable ho jayega.
*/
const TermsAndContent = function ({
  id,
  eyebrow = "02 / Terms & Conditions",
  title = "Terms of use.",
  meta = DEFAULT_META,
  notice = DEFAULT_NOTICE,
  sections = DEFAULT_SECTIONS,
  showIndex = true,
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

      /* ----- Index active state: motion ho ya na ho, ye hamesha chalega ----- */
      const links = gsap.utils.toArray(q("[data-link]"));
      const setActive = function (key) {
        links.forEach(function (a) {
          a.setAttribute("data-active", a.getAttribute("data-link") === key ? "true" : "false");
        });
      };
      gsap.utils.toArray(q('[data-anim="clause"]')).forEach(function (el) {
        ScrollTrigger.create({
          trigger: el,
          start: "top 40%",
          end: "bottom 40%",
          onToggle: function (self) {
            if (self.isActive) setActive(el.id);
          },
        });
      });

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
          .to(q('[data-anim="meta"]'), { opacity: 1, y: 0, duration: 1.1, clearProps: "transform" }, 0.5);

        /* ----- B. Notice card: clip reveal -> title -> text ----- */
        const card = pick('[data-anim="card"]');
        if (card) {
          gsap.set(card, { clipPath: CLIP_HIDDEN });
          gsap
            .timeline({ scrollTrigger: { trigger: card, start: "top 92%", once: true } })
            .to(
              card,
              { opacity: 1, clipPath: CLIP_FULL, duration: 1.2, ease: "power4.inOut", clearProps: "clipPath" },
              0
            )
            .from(q('[data-anim="ctitle"]'), { opacity: 0, y: 14, duration: 0.8, ease: "power3.out" }, 0.5)
            .from(q('[data-anim="ctext"]'), { opacity: 0, y: 14, duration: 0.8, ease: "power3.out" }, 0.62);
        }

        /* ----- C. Index: ek saath fade-up ----- */
        const index = pick('[data-anim="index"]');
        if (index) {
          gsap.set(index, { y: 24 });
          gsap.to(index, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: index, start: "top 92%", once: true },
          });
        }

        /* ----- D. Har clause apne scroll pe reveal: line draw + title mask + body ----- */
        gsap.utils.toArray(q('[data-anim="clause"]')).forEach(function (el) {
          const rule = el.querySelector('[data-anim="rule"]');
          const num = el.querySelector('[data-anim="num"]');
          const ttl = el.querySelector('[data-anim="ctl"]');
          const body = el.querySelectorAll('[data-anim="cbody"]');

          gsap.set(el, { opacity: 1 });
          gsap.set(rule, { scaleX: 0, transformOrigin: "left center" });
          gsap.set(num, { y: 12, opacity: 0 });
          gsap.set(ttl, { yPercent: 115, rotate: 2 });
          gsap.set(body, { y: 20, opacity: 0 });

          gsap
            .timeline({
              defaults: { ease: "power4.out" },
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            })
            .to(rule, { scaleX: 1, duration: 1.2, ease: "power4.inOut" }, 0)
            .to(num, { y: 0, opacity: 1, duration: 0.8, clearProps: "transform" }, 0.1)
            .to(ttl, { yPercent: 0, rotate: 0, duration: 1.1, clearProps: "transform" }, 0.15)
            .to(body, { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, clearProps: "transform" }, 0.35);
        });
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
          <p className={styles.eyebrow} data-anim="eyebrow" data-tc="hide">
            {eyebrow}
          </p>
        )}

        {/* ---------- Title + meta ---------- */}
        <div className={styles.top}>
          <h2 id={headingId} className={styles.title}>
            {titleLines.map(function (line, i) {
              return (
                <span key={line + i} style={MASK}>
                  <span style={MASK_INNER} data-anim="line" data-tc="hide">
                    {line}
                  </span>
                </span>
              );
            })}
          </h2>

          {meta && (
            <p className={styles.meta} data-anim="meta" data-tc="hide">
              {meta.label && <span className={styles.metaLabel}>{meta.label}</span>}
              {meta.text && <span className={styles.metaText}>{linkify(meta.text, styles.link)}</span>}
            </p>
          )}
        </div>

        {/* ---------- Notice card ---------- */}
        {notice && (
          <div className={styles.card} data-anim="card" data-tc="hide">
            {notice.title && (
              <h3 className={styles.cardTitle} data-anim="ctitle">
                {notice.title}
              </h3>
            )}
            {notice.text && (
              <p className={styles.cardText} data-anim="ctext">
                {linkify(notice.text, styles.link)}
              </p>
            )}
          </div>
        )}

        {/* ---------- Index (left, sticky) + Clauses (right) ---------- */}
        <div className={showIndex ? styles.body : styles.bodyFull}>
          {showIndex && (
            <nav className={styles.index} aria-label="On this page" data-anim="index" data-tc="hide">
              <p className={styles.indexLabel}>On this page</p>
              <ol className={styles.indexList}>
                {sections.map(function (s, i) {
                  return (
                    <li key={s.id}>
                      <a className={styles.indexLink} href={"#" + s.id} data-link={s.id} data-active="false">
                        <span className={styles.indexNum}>{pad(i)}</span>
                        <span>{s.title}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}

          <div className={styles.clauses}>
            {sections.map(function (s, i) {
              return (
                <article key={s.id} id={s.id} className={styles.clause} data-anim="clause" data-tc="hide">
                  <span className={styles.rule} data-anim="rule" aria-hidden="true" />

                  <div className={styles.clauseHead}>
                    <span className={styles.num} data-anim="num">
                      {pad(i)}
                    </span>
                    <h3 className={styles.clauseTitle}>
                      <span style={MASK}>
                        <span style={MASK_INNER} data-anim="ctl">
                          {s.title}
                        </span>
                      </span>
                    </h3>
                  </div>

                  <div className={styles.clauseBody}>
                    {s.paragraphs &&
                      s.paragraphs.map(function (p, j) {
                        return (
                          <p key={j} className={styles.para} data-anim="cbody">
                            {linkify(p, styles.link)}
                          </p>
                        );
                      })}

                    {s.list && (
                      <ul className={styles.list} data-anim="cbody">
                        {s.list.map(function (item, k) {
                          return <li key={k}>{linkify(item, styles.link)}</li>;
                        })}
                      </ul>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TermsAndContent;