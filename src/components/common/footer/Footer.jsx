"use client";

import styles from "./Footer.module.css";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/* ---------- scroll pe ek baar trigger hone wala hook ---------- */
function useInView(threshold = 0.25) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, inView];
}

const ArrowUpRight = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path
      d="M2.5 9.5L9.5 2.5M9.5 2.5H3.5M9.5 2.5V8.5"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* Jatalia_Logo.svg (viewBox 2016.5 x 681.6) ko parts me split kiya hai
   (icon, 7 letters, tagline), taaki har part ek ek karke neeche se uthe */
const LOGO_LETTERS = [
  {
    id: "J",
    d: "M409.3,400.9h73.9v24.2c0,10.7,1.6,18.3,5,22.7,3.3,4.4,8.8,6.6,16.4,6.6s13.8-2.4,17.2-7.2c3.3-4.8,5-14.1,5-27.8v-166.7h83.6v175.4c0,30.1-8.8,53-26.3,68.7-17.6,15.7-43.1,23.6-76.6,23.6s-57.9-8.4-74.3-25.1c-16.4-16.7-24.6-42-24.6-75.9s.2-9.6.7-17.5v-1.1Z",
  },
  {
    id: "A1",
    d: "M632.7,513.2l91.6-260.4h84.7l91.6,260.4h-82.9l-9.7-34.5h-82.9l-10.1,34.5h-82.2ZM740.2,424.1h52.5l-26-90.2-26.5,90.2Z",
  },
  {
    id: "T",
    d: "M966.4,513.2v-191.8h-75v-68.6h233.6v68.6h-75v191.8h-83.6Z",
  },
  {
    id: "A2",
    d: "M1113.5,513.2l91.6-260.4h84.7l91.6,260.4h-82.9l-9.7-34.5h-82.9l-10.1,34.5h-82.2ZM1221,424.1h52.5l-26-90.2-26.5,90.2Z",
  },
  {
    id: "L",
    d: "M1405.2,513.2V252.8h83.6v191.3h113.7v69.1h-197.3Z",
  },
  {
    id: "I",
    d: "M1638.1,513.2V252.8h85.2v260.4h-85.2Z",
  },
  {
    id: "A3",
    d: "M1748.6,513.2l91.6-260.4h84.7l91.6,260.4h-82.9l-9.7-34.5h-82.9l-10.1,34.5h-82.2ZM1856.1,424.1h52.5l-26-90.2-26.5,90.2Z",
  },
];

const TAGLINE_PATHS = [
  "M443.9,632.4h-34.1v-37h34.1v7.4h-27.3v22.2h20.5v-7.4h-6.8v-7.4h13.6v22.2Z",
  "M481.2,595.4h6.8v29.6h27.3v7.4h-34.1v-37Z",
  "M552.7,632.4v-37h34.1v37h-34.1ZM580,625v-22.2h-20.5v22.2h20.5Z",
  "M658.3,595.4v37h-34.1v-37h34.1ZM631,602.8v7.4h20.5v-7.4h-20.5ZM631,617.6v7.4h20.5v-7.4h-20.5Z",
  "M706.1,625l-2.7,7.4h-7.8l13.6-37h6.8l13.6,37h-7.8l-2.7-7.4h-13.2ZM716.7,617.6l-3.9-11.1-3.9,11.1h7.9Z",
  "M767.2,595.4h6.8v29.6h27.3v7.4h-34.1v-37Z",
  "M910.1,595.4h7.8l9.3,25.9,9.3-25.9h7.8l-13.6,37h-6.8l-13.6-37Z",
  "M981.6,595.4h34.1v7.4h-27.3v7.4h27.3v7.4h-27.3v7.4h27.3v7.4h-34.1v-37Z",
  "M1053.1,632.4v-37h6.8l20.5,26.2v-26.2h6.8v37h-6.8l-20.5-25.4v25.4h-6.8Z",
  "M1124.6,595.4h34.1v7.4h-13.6v29.6h-6.8v-29.6h-13.6v-7.4Z",
  "M1202.9,595.4v29.6h20.5v-29.6h6.8v37h-34.1v-37h6.8Z",
  "M1281.2,617.6h-6.8v14.8h-6.8v-37h34.1v22.2h-12l12,14.8h-8.4l-12-14.8ZM1274.4,602.8v7.4h20.5v-7.4h-20.5Z",
  "M1339,595.4h34.1v7.4h-27.3v7.4h27.3v7.4h-27.3v7.4h27.3v7.4h-34.1v-37Z",
  "M1444.6,602.8h-27.3v7.4h27.3v22.2h-34.1v-7.4h27.3v-7.4h-27.3v-22.2h34.1v7.4Z",
  "M1553.5,595.4h6.8v29.6h27.3v7.4h-34.1v-37Z",
  "M1645.4,595.4v37h-6.8v-37h6.8Z",
  "M1696.4,632.4v-37h34.1v37h-6.8v-29.6h-6.8v29.6h-6.8v-29.6h-6.8v29.6h-6.8Z",
  "M1788.4,595.4v37h-6.8v-37h6.8Z",
  "M1839.4,595.4h34.1v7.4h-13.6v29.6h-6.8v-29.6h-13.6v-7.4Z",
  "M1910.9,595.4h34.1v7.4h-27.3v7.4h27.3v7.4h-27.3v7.4h27.3v7.4h-34.1v-37Z",
  "M1982.4,632.4v-37h27.3l6.8,7.4v22.2l-6.8,7.4h-27.3ZM1989.2,625h17.1l3.4-3.7v-14.4l-3.4-4h-17.1v22.2Z",
];

const FooterWordmark = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 2016.5 681.6"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      {/* parts neeche se "nikalte" dikhein, isliye neeche clip */}
      <clipPath id="footer-wordmark-clip">
        <rect x="-10" y="-10" width="2036.5" height="701.6" />
      </clipPath>
    </defs>
    <g clipPath="url(#footer-wordmark-clip)">
      {/* Icon */}
      <g
        className={styles.letter}
        style={{ "--i": 0 }}
        fillRule="evenodd"
      >
        <polyline fill="#ed3938" points="107.7 428.5 500.9 115.4 107.7 341.9" />
        <polygon fill="#ed3938" points="107.7 217.9 107.7 317.7 191.5 269.4 191.5 175.7 107.7 217.9 107.7 217.9" />
        <polygon fill="#f15858" points="210.8 258.2 294.6 209.9 294.6 85.7 210.8 127.9 210.8 258.2" />
        <polygon fill="#ec7f80" points="313.8 198.8 397.6 150.5 397.6 0 313.8 42.3 313.8 198.8" />
        <polygon fill="#ed3938" points="107.7 541.7 107.7 381.4 191.5 333.2 191.5 675.3 .4 591.1 .4 483.8 107.7 541.7" />
        <polygon fill="#1f396c" points="488.6 144.6 213.1 373.4 213 403 212.9 403.1 212.9 681.6 307.8 533.6 307.8 347.5 488.6 144.6" />
        <polygon fill="#ed3938" points="505.7 112.9 504.7 155.7 527.8 95 463.7 105.2 505.7 112.9 505.7 112.9" />
      </g>

      {/* JATALIA letters */}
      {LOGO_LETTERS.map((letter, i) => (
        <g
          key={letter.id}
          className={styles.letter}
          style={{ "--i": i + 1 }}
        >
          <path d={letter.d} fill="#ed3938" />
        </g>
      ))}

      {/* Tagline */}
      <g
        className={styles.letter}
        style={{ "--i": LOGO_LETTERS.length + 1 }}
        fill="#1f396c"
      >
        {TAGLINE_PATHS.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </g>
  </svg>
);

const TITLE_WORDS = ["Let’s", "build", "what’s", "next."];

/* DESKTOP: Explore column me ye saari 8 links dikhti hain.
   MOBILE: mobileMore: true wali links Explore se hide hoti hain aur
   "More" column me dikhti hain (pehle ki tarah 2 columns: 4 + 4) */
const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Teams", href: "/teams" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "CIRP", href: "/cirp", mobileMore: true },
  { label: "Investor Relations", href: "/investor-relations", mobileMore: true },
  { label: "Privacy Policy", href: "/privacy-policy", mobileMore: true },
  {
    label: "Terms and Conditions",
    href: "/terms-and-conditions",
    mobileMore: true,
  },
];

/* SIRF MOBILE (≤560px) pe dikhta hai. Desktop/tablet pe ye column hidden rehta hai */
const MORE_LINKS = EXPLORE_LINKS.filter((item) => item.mobileMore);

/* mailto: aur tel: normal <a> se chalte hain, internal pages ke liye next/link
   desktopOnly: true  -> mobile pe hide (wo link mobile pe "More" column mein hai) */
const CONNECT_LINKS = [
  // { label: "Contact us", href: "/contact-us", desktopOnly: true },
  {
    label: "cs.compliance@norfolk.ltd",
    href: "mailto:cs.compliance@norfolk.ltd",
    arrow: true,
  },
  {
    label: "[Confirm telephone]",
    href: "#", // jab number confirm ho jaye to "tel:+91XXXXXXXXXX" kar dena
  },
];

const Footer = function () {
  const [ctaRef, ctaIn] = useInView(0.3);
  const [mainRef, mainIn] = useInView(0.2);
  const [bottomRef, bottomIn] = useInView(0.6);

  return (
    <footer className={styles.footer}>
      {/* ---------- CTA banner ---------- */}
      <div
        ref={ctaRef}
        className={`${styles.cta} ${ctaIn ? styles.visible : ""}`}
      >
        <p className={styles.ctaEyebrow}>
          The Next Chapter Starts with a Conversation.
        </p>

        <h2 className={styles.ctaTitle} aria-label="Let’s build what’s next.">
          {TITLE_WORDS.map((word, i) => (
            <span key={word}>
              <span className={styles.wordMask} aria-hidden="true">
                <span className={styles.word} style={{ "--i": i }}>
                  {word}
                </span>
              </span>
              {i < TITLE_WORDS.length - 1 ? " " : ""}
            </span>
          ))}
        </h2>

        <div className={styles.ctaAction}>
          <Link href="/contact-us" className={styles.ctaButton}>
            <span>Talk to us</span>
            <ArrowUpRight />
          </Link>
        </div>
      </div>

      {/* ---------- Main footer ---------- */}
      <div className={styles.container}>
        <div
          ref={mainRef}
          className={`${styles.main} ${mainIn ? styles.visible : ""}`}
        >
          <div className={styles.brand}>
            {/* logo pe click = home page */}
            <Link
              href="/"
              className={styles.wordmarkLink}
              aria-label="Norfolk, go to home page"
            >
              <FooterWordmark className={styles.wordmark} />
            </Link>

            <p className={styles.tagline}>
              <span className={styles.lineMask}>
                <span className={styles.line} style={{ "--i": 0 }}>
                  Jatalia Global Ventures Limited
                </span>
              </span>
              <span className={styles.lineMask}>
                <span className={styles.line} style={{ "--i": 1 }}>
                  A new chapter. Lasting value.
                </span>
              </span>
            </p>
          </div>

          <nav className={styles.nav} aria-label="Footer">
            <div className={styles.column} style={{ "--i": 0 }}>
              <p className={styles.columnTitle}>Explore</p>
              <ul className={styles.list}>
                {EXPLORE_LINKS.map((item) => (
                  <li
                    key={item.label}
                    className={item.mobileMore ? styles.desktopOnly : undefined}
                  >
                    <Link href={item.href} className={styles.link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* sirf mobile pe dikhta hai */}
            <div
              className={`${styles.column} ${styles.mobileOnly}`}
              style={{ "--i": 1 }}
            >
              <p className={styles.columnTitle}>More</p>
              <ul className={styles.list}>
                {MORE_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className={styles.link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.column} style={{ "--i": 1 }}>
              <p className={styles.columnTitle}>Connect</p>
              <ul className={styles.list}>
                {CONNECT_LINKS.map((item) => {
                  const isNative = /^(mailto:|tel:|https?:)/i.test(item.href);
                  const isExternal = /^https?:/i.test(item.href);

                  return (
                    <li
                      key={item.label}
                      className={item.desktopOnly ? styles.desktopOnly : undefined}
                    >
                      {isNative ? (
                        <a
                          href={item.href}
                          className={styles.link}
                          {...(isExternal
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                        >
                          <span>{item.label}</span>
                          {(item.arrow || isExternal) && (
                            <span className={styles.linkArrow}>
                              <ArrowUpRight />
                            </span>
                          )}
                        </a>
                      ) : (
                        <Link href={item.href} className={styles.link}>
                          {item.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </nav>
        </div>

        {/* ---------- Bottom bar ---------- */}
        <div
          ref={bottomRef}
          className={`${styles.bottom} ${bottomIn ? styles.visible : ""}`}
        >
          <p className={styles.copy}>© 2026-27 Jatalia Global Ventures Limited</p>

          <div className={styles.legal}>
            <Link href="/privacy-policy" className={styles.legalLink}>
              Privacy Policy · BSE 519319
            </Link>
            {/* <Link href="/terms" className={styles.legalLink}>
              Terms of use
            </Link> */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;