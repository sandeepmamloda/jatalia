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

/* Wordmark ko letter-wise split kiya hai (shape bilkul same hai) */
const LETTERS = [
  {
    id: "N",
    d: "M90.8437 5.18159V115.727H73.0312L20.9431 40.4288H20.0255V115.727H-3.33786e-05V5.18159H17.9204L69.9545 80.5339H70.9261V5.18159H90.8437Z",
  },
  {
    id: "o1",
    d: "M140.365 117.346C132.269 117.346 125.252 115.565 119.314 112.003C113.377 108.44 108.77 103.456 105.496 97.0509C102.257 90.6456 100.638 83.1608 100.638 74.5964C100.638 66.032 102.257 58.5291 105.496 52.0878C108.77 45.6466 113.377 40.6447 119.314 37.0822C125.252 33.5197 132.269 31.7384 140.365 31.7384C148.462 31.7384 155.479 33.5197 161.416 37.0822C167.354 40.6447 171.942 45.6466 175.181 52.0878C178.455 58.5291 180.092 66.032 180.092 74.5964C180.092 83.1608 178.455 90.6456 175.181 97.0509C171.942 103.456 167.354 108.44 161.416 112.003C155.479 115.565 148.462 117.346 140.365 117.346ZM140.473 101.693C144.863 101.693 148.534 100.487 151.484 98.0765C154.435 95.6295 156.63 92.3549 158.07 88.2526C159.545 84.1503 160.283 79.5803 160.283 74.5424C160.283 69.4685 159.545 64.8805 158.07 60.7782C156.63 56.6399 154.435 53.3473 151.484 50.9003C148.534 48.4534 144.863 47.2299 140.473 47.2299C135.975 47.2299 132.233 48.4534 129.246 50.9003C126.295 53.3473 124.082 56.6399 122.607 60.7782C121.167 64.8805 120.448 69.4685 120.448 74.5424C120.448 79.5803 121.167 84.1503 122.607 88.2526C124.082 92.3549 126.295 95.6295 129.246 98.0765C132.233 100.487 135.975 101.693 140.473 101.693Z",
  },
  {
    id: "r",
    d: "M189.077 115.727V32.818H208.023V46.6361H208.887C210.398 41.8502 212.989 38.1617 216.659 35.5708C220.366 32.9439 224.594 31.6305 229.344 31.6305C230.424 31.6305 231.629 31.6844 232.96 31.7924C234.328 31.8644 235.461 31.9903 236.361 32.1702V50.1447C235.533 49.8568 234.22 49.6049 232.421 49.389C230.657 49.1371 228.948 49.0111 227.293 49.0111C223.73 49.0111 220.528 49.7848 217.685 51.3322C214.878 52.8435 212.665 54.9486 211.046 57.6475C209.426 60.3464 208.617 63.4591 208.617 66.9856V115.727H189.077Z",
  },
  {
    id: "f",
    d: "M288.19 32.818V47.9316H239.179V32.818H288.19ZM251.431 115.727V24.9912C251.431 19.4136 252.583 14.7716 254.886 11.0651C257.225 7.35868 260.356 4.58784 264.278 2.75261C268.2 0.917385 272.555 -0.000228882 277.341 -0.000228882C280.723 -0.000228882 283.728 0.269659 286.355 0.809437C288.982 1.34921 290.925 1.835 292.184 2.26682L288.298 17.3805C287.47 17.1286 286.427 16.8767 285.167 16.6248C283.908 16.3369 282.504 16.193 280.957 16.193C277.323 16.193 274.75 17.0746 273.238 18.8378C271.763 20.5651 271.025 23.0481 271.025 26.2867V115.727H251.431Z",
  },
  {
    id: "o2",
    d: "M328.94 117.346C320.844 117.346 313.827 115.565 307.889 112.003C301.952 108.44 297.345 103.456 294.071 97.0509C290.832 90.6456 289.213 83.1608 289.213 74.5964C289.213 66.032 290.832 58.5291 294.071 52.0878C297.345 45.6466 301.952 40.6447 307.889 37.0822C313.827 33.5197 320.844 31.7384 328.94 31.7384C337.037 31.7384 344.054 33.5197 349.991 37.0822C355.929 40.6447 360.517 45.6466 363.756 52.0878C367.03 58.5291 368.667 66.032 368.667 74.5964C368.667 83.1608 367.03 90.6456 363.756 97.0509C360.517 103.456 355.929 108.44 349.991 112.003C344.054 115.565 337.037 117.346 328.94 117.346ZM329.048 101.693C333.438 101.693 337.109 100.487 340.059 98.0765C343.01 95.6295 345.205 92.3549 346.645 88.2526C348.12 84.1503 348.858 79.5803 348.858 74.5424C348.858 69.4685 348.12 64.8805 346.645 60.7782C345.205 56.6399 343.01 53.3473 340.059 50.9003C337.109 48.4534 333.438 47.2299 329.048 47.2299C324.55 47.2299 320.808 48.4534 317.821 50.9003C314.87 53.3473 312.657 56.6399 311.182 60.7782C309.742 64.8805 309.023 69.4685 309.023 74.5424C309.023 79.5803 309.742 84.1503 311.182 88.2526C312.657 92.3549 314.87 95.6295 317.821 98.0765C320.808 100.487 324.55 101.693 329.048 101.693Z",
  },
  {
    id: "l",
    d: "M397.192 5.18159V115.727H377.652V5.18159H397.192Z",
  },
  {
    id: "k",
    d: "M427.497 89.71L427.443 66.1219H430.574L460.369 32.818H483.202L446.551 73.6248H442.503L427.497 89.71ZM409.685 115.727V5.18159H429.225V115.727H409.685ZM461.719 115.727L434.73 77.9969L447.901 64.2327L485.091 115.727H461.719Z",
  },
  {
    id: "degree",
    d: "M513.399 56.2981C508.613 56.2981 504.259 55.1466 500.337 52.8435C496.415 50.5045 493.284 47.3738 490.945 43.4515C488.606 39.4931 487.436 35.121 487.436 30.335C487.436 25.585 488.606 21.2488 490.945 17.3265C493.284 13.3681 496.415 10.2375 500.337 7.93444C504.259 5.59542 508.613 4.42591 513.399 4.42591C518.185 4.42591 522.54 5.59542 526.462 7.93444C530.384 10.2375 533.515 13.3681 535.854 17.3265C538.193 21.2488 539.362 25.585 539.362 30.335C539.362 35.121 538.193 39.4931 535.854 43.4515C533.515 47.3738 530.384 50.5045 526.462 52.8435C522.54 55.1466 518.185 56.2981 513.399 56.2981ZM513.399 42.4799C515.63 42.4799 517.664 41.9401 519.499 40.8606C521.334 39.781 522.791 38.3236 523.871 36.4884C524.987 34.6532 525.544 32.602 525.544 30.335C525.544 28.1039 524.987 26.0708 523.871 24.2356C522.791 22.4003 521.334 20.943 519.499 19.8634C517.664 18.7839 515.63 18.2441 513.399 18.2441C511.168 18.2441 509.135 18.7839 507.3 19.8634C505.465 20.943 503.989 22.4003 502.874 24.2356C501.794 26.0708 501.255 28.1039 501.255 30.335C501.255 32.5661 501.794 34.6172 502.874 36.4884C503.953 38.3236 505.411 39.781 507.246 40.8606C509.117 41.9401 511.168 42.4799 513.399 42.4799Z",
  },
];

const FooterWordmark = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 540 118"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      {/* letters neeche se "nikalte" dikhein, isliye neeche clip */}
      <clipPath id="footer-wordmark-clip">
        <rect x="-10" y="-10" width="560" height="128" />
      </clipPath>
    </defs>
    <g clipPath="url(#footer-wordmark-clip)">
      {LETTERS.map((letter, i) => (
        <path
          key={letter.id}
          d={letter.d}
          fill="currentColor"
          className={`${styles.letter} ${
            letter.id === "degree" ? styles.degree : ""
          }`}
          style={{ "--i": i }}
        />
      ))}
    </g>
  </svg>
);

const TITLE_WORDS = ["Let’s", "stay", "connected."];

const EXPLORE_LINKS = [
  { label: "About Us", href: "/about-us" },
  { label: "Leadership", href: "/teams" },
  { label: "CIRP Archive", href: "/cirp" },
  { label: "Annual Reports", href: "/annual-reports" },
];

/* SIRF MOBILE (≤560px) pe dikhta hai. Desktop/tablet pe ye column hidden rehta hai */
const MORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Teams", href: "/teams" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

/* mailto: aur tel: normal <a> se chalte hain, internal pages ke liye next/link
   desktopOnly: true  -> mobile pe hide (wo link mobile pe "More" column mein hai) */
const CONNECT_LINKS = [
  { label: "Contact us", href: "/contact-us", desktopOnly: true },
  {
    label: "info@jatalia.in",
    href: "mailto:info@jatalia.in",
    arrow: true,
  },
  {
    label: "9911149069",
    href: "tel:9911149069",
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
                  Norfolk Global Ventures Limited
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
                  <li key={item.label}>
                    <Link href={item.href} className={styles.link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* NAYA: sirf mobile pe dikhta hai */}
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
          <p className={styles.copy}>© 2026 Norfolk Global Ventures Limited</p>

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