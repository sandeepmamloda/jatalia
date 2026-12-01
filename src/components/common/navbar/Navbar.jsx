"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/* ---------- Content: yahin se edit karo ---------- */
const BRAND_SUB = "Holding";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Teams", href: "/contact-us" },
  { label: "Contact Us", href: "/cirp" },
  { label: "C I R P", href: "/annual-reports" },
  { label: "Annual Report", href: "/annual-reports" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

const CTA = { label: "Investor Desk", href: "/contact-us" };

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

/* Wordmark: uploaded Share_wordmark.svg ka path (viewBox 211 x 42) */
const Wordmark = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 211 42"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
  >
    <path
      fill="currentColor"
      d="M32.2735 1.84091V41.1136H25.9454L7.44039 14.3629H7.11439V41.1136H4.43459e-05V1.84091H6.36652L24.8523 28.6108H25.1975V1.84091H32.2735ZM52.5666 41.6889C49.6902 41.6889 47.1973 41.0561 45.0879 39.7905C42.9786 38.5249 41.3422 36.7543 40.1788 34.4787C39.0283 32.2031 38.453 29.544 38.453 26.5014C38.453 23.4588 39.0283 20.7933 40.1788 18.505C41.3422 16.2166 42.9786 14.4396 45.0879 13.174C47.1973 11.9084 49.6902 11.2756 52.5666 11.2756C55.4431 11.2756 57.9359 11.9084 60.0453 13.174C62.1547 14.4396 63.7847 16.2166 64.9352 18.505C66.0986 20.7933 66.6803 23.4588 66.6803 26.5014C66.6803 29.544 66.0986 32.2031 64.9352 34.4787C63.7847 36.7543 62.1547 38.5249 60.0453 39.7905C57.9359 41.0561 55.4431 41.6889 52.5666 41.6889ZM52.605 36.1278C54.1646 36.1278 55.4686 35.6996 56.5169 34.843C57.5652 33.9737 58.345 32.8104 58.8564 31.353C59.3806 29.8956 59.6426 28.272 59.6426 26.4822C59.6426 24.6797 59.3806 23.0497 58.8564 21.5923C58.345 20.1222 57.5652 18.9524 56.5169 18.0831C55.4686 17.2138 54.1646 16.7791 52.605 16.7791C51.007 16.7791 49.6774 17.2138 48.6163 18.0831C47.5681 18.9524 46.7818 20.1222 46.2577 21.5923C45.7463 23.0497 45.4906 24.6797 45.4906 26.4822C45.4906 28.272 45.7463 29.8956 46.2577 31.353C46.7818 32.8104 47.5681 33.9737 48.6163 34.843C49.6774 35.6996 51.007 36.1278 52.605 36.1278ZM72.5721 41.1136V11.6591H79.303V16.5682H79.6098C80.1467 14.8679 81.0672 13.5575 82.3711 12.6371C83.6879 11.7038 85.19 11.2372 86.8775 11.2372C87.2611 11.2372 87.6893 11.2564 88.1623 11.2947C88.6481 11.3203 89.0508 11.3651 89.3704 11.429V17.8146C89.0764 17.7124 88.6098 17.6229 87.9706 17.5462C87.3442 17.4567 86.7369 17.4119 86.1488 17.4119C84.8832 17.4119 83.7454 17.6868 82.7355 18.2365C81.7383 18.7734 80.9521 19.5213 80.3768 20.4801C79.8015 21.4389 79.5139 22.5447 79.5139 23.7976V41.1136H72.5721ZM110.483 11.6591V17.0284H93.0714V11.6591H110.483ZM97.4244 41.1136V8.87855C97.4244 6.89702 97.8335 5.24787 98.6517 3.93111C99.4826 2.61435 100.595 1.62997 101.988 0.977985C103.382 0.325996 104.929 0 106.629 0C107.831 0 108.898 0.0958824 109.831 0.287645C110.765 0.479406 111.455 0.651991 111.902 0.805401L110.522 6.17472C110.228 6.08523 109.857 5.99574 109.409 5.90625C108.962 5.80398 108.463 5.75284 107.914 5.75284C106.623 5.75284 105.708 6.06605 105.172 6.69247C104.647 7.30611 104.385 8.18821 104.385 9.33878V41.1136H97.4244ZM127.66 41.6889C124.784 41.6889 122.291 41.0561 120.182 39.7905C118.072 38.5249 116.436 36.7543 115.273 34.4787C114.122 32.2031 113.547 29.544 113.547 26.5014C113.547 23.4588 114.122 20.7933 115.273 18.505C116.436 16.2166 118.072 14.4396 120.182 13.174C122.291 11.9084 124.784 11.2756 127.66 11.2756C130.537 11.2756 133.03 11.9084 135.139 13.174C137.248 14.4396 138.878 16.2166 140.029 18.505C141.192 20.7933 141.774 23.4588 141.774 26.5014C141.774 29.544 141.192 32.2031 140.029 34.4787C138.878 36.7543 137.248 38.5249 135.139 39.7905C133.03 41.0561 130.537 41.6889 127.66 41.6889ZM127.699 36.1278C129.258 36.1278 130.562 35.6996 131.611 34.843C132.659 33.9737 133.439 32.8104 133.95 31.353C134.474 29.8956 134.736 28.272 134.736 26.4822C134.736 24.6797 134.474 23.0497 133.95 21.5923C133.439 20.1222 132.659 18.9524 131.611 18.0831C130.562 17.2138 129.258 16.7791 127.699 16.7791C126.101 16.7791 124.771 17.2138 123.71 18.0831C122.662 18.9524 121.876 20.1222 121.351 21.5923C120.84 23.0497 120.584 24.6797 120.584 26.4822C120.584 28.272 120.84 29.8956 121.351 31.353C121.876 32.8104 122.662 33.9737 123.71 34.843C124.771 35.6996 126.101 36.1278 127.699 36.1278ZM154.608 1.84091V41.1136H147.666V1.84091H154.608ZM168.074 31.8707L168.055 23.4908H169.167L179.752 11.6591H187.864L174.843 26.1563H173.405L168.074 31.8707ZM161.746 41.1136V1.84091H168.688V41.1136H161.746ZM180.232 41.1136L170.644 27.7095L175.323 22.8196L188.535 41.1136H180.232ZM201.292 20.0007C199.592 20.0007 198.045 19.5916 196.651 18.7734C195.258 17.9425 194.146 16.8303 193.315 15.4368C192.484 14.0305 192.068 12.4773 192.068 10.777C192.068 9.08949 192.484 7.54901 193.315 6.15554C194.146 4.74929 195.258 3.63708 196.651 2.8189C198.045 1.98793 199.592 1.57245 201.292 1.57245C202.992 1.57245 204.539 1.98793 205.933 2.8189C207.326 3.63708 208.438 4.74929 209.269 6.15554C210.1 7.54901 210.516 9.08949 210.516 10.777C210.516 12.4773 210.1 14.0305 209.269 15.4368C208.438 16.8303 207.326 17.9425 205.933 18.7734C204.539 19.5916 202.992 20.0007 201.292 20.0007ZM201.292 15.0916C202.085 15.0916 202.807 14.8999 203.459 14.5163C204.111 14.1328 204.629 13.6151 205.012 12.9631C205.408 12.3111 205.607 11.5824 205.607 10.777C205.607 9.98438 205.408 9.26208 205.012 8.61009C204.629 7.9581 204.111 7.44034 203.459 7.05682C202.807 6.6733 202.085 6.48154 201.292 6.48154C200.499 6.48154 199.777 6.6733 199.125 7.05682C198.473 7.44034 197.949 7.9581 197.553 8.61009C197.169 9.26208 196.977 9.98438 196.977 10.777C196.977 11.5696 197.169 12.2983 197.553 12.9631C197.936 13.6151 198.454 14.1328 199.106 14.5163C199.771 14.8999 200.499 15.0916 201.292 15.0916Z"
    />
  </svg>
);

/* Initial hidden states: SIRF jab motion allowed ho.
   Ye <style> tag isi component ke andar render hota hai, taaki pehle paint pe flash na aaye. */
const PRE_CSS =
  "@media (prefers-reduced-motion: no-preference){" +
  "[data-nb=hide]{opacity:0}" +
  "}";

const Navbar = function () {
  const root = useRef(null);
  const [open, setOpen] = useState(false);

  /* Escape se mobile menu band */
  useEffect(
    function () {
      if (!open) return;
      const onKey = function (e) {
        if (e.key === "Escape") setOpen(false);
      };
      window.addEventListener("keydown", onKey);
      return function () {
        window.removeEventListener("keydown", onKey);
      };
    },
    [open]
  );

  /* Entrance: pill upar se fade-down, phir items stagger me fade-up */
  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);

      mm.add("(prefers-reduced-motion: no-preference)", function () {
        gsap.set(q('[data-anim="bar"]'), { y: -24 });
        gsap.set(q('[data-anim="item"]'), { y: 12 });

        gsap
          .timeline({ defaults: { ease: "power4.out" }, delay: 0.15 })
          .to(q('[data-anim="bar"]'), { opacity: 1, y: 0, duration: 1, clearProps: "transform" }, 0)
          .to(
            q('[data-anim="item"]'),
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.07, clearProps: "transform" },
            0.35
          );
      });

      return function () {
        mm.revert();
      };
    },
    { scope: root }
  );

  const close = function () {
    setOpen(false);
  };

  return (
    <header ref={root} className={styles.header}>
      <style dangerouslySetInnerHTML={{ __html: PRE_CSS }} />

      <div className={styles.bar} data-anim="bar" data-nb="hide">
        {/* ---------- Logo ---------- */}
        <Link
          href="/"
          className={styles.brand}
          aria-label="Norfolk Holding, go to home page"
          onClick={close}
          data-anim="item"
          data-nb="hide"
        >
          <Wordmark className={styles.wordmark} />
          <span className={styles.sub}>{BRAND_SUB}</span>
        </Link>

        {/* ---------- Links (desktop) ---------- */}
        <nav className={styles.nav} aria-label="Primary">
          <ul className={styles.links}>
            {LINKS.map(function (item) {
              return (
                <li key={item.href} data-anim="item" data-nb="hide">
                  <Link href={item.href} className={styles.link}>
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* ---------- CTA (desktop) ---------- */}
        <Link
          href={CTA.href}
          className={`${styles.cta} ${styles.ctaDesktop}`}
          data-anim="item"
          data-nb="hide"
        >
          <span>{CTA.label}</span>
          <span className={styles.arrow} aria-hidden="true">
            <span className={styles.arrowOut}>
              <ArrowUpRight />
            </span>
            <span className={styles.arrowIn}>
              <ArrowUpRight />
            </span>
          </span>
        </Link>

        {/* ---------- Hamburger (mobile) ---------- */}
        <button
          type="button"
          className={`${styles.burger} ${open ? styles.burgerOpen : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={function () {
            setOpen(function (v) {
              return !v;
            });
          }}
          data-anim="item"
          data-nb="hide"
        >
          <span className={styles.burgerLine} />
          <span className={styles.burgerLine} />
        </button>

        {/* ---------- Mobile dropdown ---------- */}
        <div
          id="mobile-menu"
          className={`${styles.panel} ${open ? styles.panelOpen : ""}`}
          aria-hidden={!open}
        >
          <ul className={styles.panelLinks}>
            {LINKS.map(function (item) {
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={styles.panelLink}
                    onClick={close}
                    tabIndex={open ? 0 : -1}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href={CTA.href}
            className={styles.cta}
            onClick={close}
            tabIndex={open ? 0 : -1}
          >
            <span>{CTA.label}</span>
            <span className={styles.arrow} aria-hidden="true">
              <span className={styles.arrowOut}>
                <ArrowUpRight />
              </span>
              <span className={styles.arrowIn}>
                <ArrowUpRight />
              </span>
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;