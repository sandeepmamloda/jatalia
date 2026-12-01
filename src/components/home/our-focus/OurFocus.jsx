"use client";

import { useRef } from "react";
import styles from "./OurFocus.module.css";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ArrowUpRight = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path
      d="M1.77282 17.4318L8.91685e-05 15.6591L13.1819 2.45452H3.00009L3.02282 -2.28882e-05H17.4092V14.4091H14.9319L14.9546 4.22725L1.77282 17.4318Z"
      fill="currentColor"
    />
  </svg>
);

const sectors = [
  {
    id: 1,
    title: "Deep tech",
    text: "Building the platforms of tomorrow.",
    href: "/portfolio/logistics-trade",
    image: "/images/home/logistics-and-trade.jpg",
  },
  {
    id: 2,
    title: "Fintech",
    text: "Making capital move smarter.",
    href: "/portfolio/industrials",
    image: "/images/home/industrials.jpg",
  },
  {
    id: 3,
    title: "Defence tech",
    text: "Securing what matters.",
    href: "/portfolio/infrastructure",
    image: "/images/home/infrastructure.jpg",
  },
  {
    id: 4,
    title: "Manufacturing",
    text: "Making in India, for the world.",
    href: "/portfolio/real-assets",
    image: "/images/home/real-assets.jpg",
  },
];

const OurPortfolio = function () {
  const root = useRef(null);

  useGSAP(
    function () {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", function () {
        /* ---------- 1. Header: eyebrow + title lines + intro ---------- */
        const headTl = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: {
            trigger: '[data-anim="top"]',
            start: "top 85%",
            once: true,
          },
        });

        headTl
          .from('[data-anim="eyebrow"]', { y: 20, opacity: 0, duration: 0.8 })
          .from(
            '[data-anim="line"]',
            { yPercent: 110, duration: 1.2, stagger: 0.12 },
            "-=0.5"
          )
          .from(
            '[data-anim="intro"]',
            { y: 30, opacity: 0, duration: 1 },
            "-=0.8"
          );

        /* ---------- 2. Cards: clip-path reveal, batched per row ---------- */
        const cards = gsap.utils.toArray('[data-anim="card"]');

        cards.forEach(function (card) {
          gsap.set(card, { clipPath: "inset(100% 0% 0% 0% round 1rem)" });
          gsap.set(card.querySelector('[data-anim="media"]'), { scale: 1.3 });
          gsap.set(
            card.querySelectorAll('[data-anim="badge"], [data-anim="bottom"]'),
            { opacity: 0, y: 30 }
          );
        });

        ScrollTrigger.batch(cards, {
          start: "top 88%",
          once: true,
          onEnter: function (batch) {
            batch.forEach(function (card, i) {
              const tl = gsap.timeline({ delay: i * 0.15 });
              tl.to(card, {
                clipPath: "inset(0% 0% 0% 0% round 1rem)",
                duration: 1.3,
                ease: "power4.inOut",
              })
                .to(
                  card.querySelector('[data-anim="media"]'),
                  { scale: 1, duration: 1.8, ease: "power3.out" },
                  0
                )
                .to(
                  card.querySelector('[data-anim="badge"]'),
                  { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
                  0.7
                )
                .to(
                  card.querySelector('[data-anim="bottom"]'),
                  { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
                  0.85
                );
            });
          },
        });

        /* ---------- 3. Image parallax (scrub) ---------- */
        cards.forEach(function (card) {
          const img = card.querySelector("img");
          if (!img) return;
          gsap.fromTo(
            img,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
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
    <section
      ref={root}
      className={styles.section}
      aria-labelledby="portfolio-heading"
    >
      <div className={styles.inner}>
        <p className={styles.eyebrow} data-anim="eyebrow">
          02 / Our Focus
        </p>

        <div className={styles.top} data-anim="top">
          <h2 id="portfolio-heading" className={styles.title}>
            <span className={styles.line}>
              <span className={styles.lineInner} data-anim="line">
                Different sectors.
              </span>
            </span>
            <span className={styles.line}>
              <span className={styles.lineInner} data-anim="line">
                One vision.
              </span>
            </span>
          </h2>

          <p className={styles.intro} data-anim="intro">
            We intend to back businesses building the technology, finance and industry of the next decade.
          </p>
        </div>

        <ul className={styles.list}>
          {sectors.map(function (item, index) {
            return (
              <li key={item.id} className={styles.item}>
                <Link
                  href={item.href}
                  className={styles.card}
                  data-anim="card"
                >
                  {item.image && (
                    <>
                      <span
                        className={styles.media}
                        data-anim="media"
                        aria-hidden="true"
                      >
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          sizes={
                            index === 0 || index === 3
                              ? "(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 62vw"
                              : "(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 36vw"
                          }
                          className={styles.image}
                        />
                      </span>
                      <span className={styles.overlay} aria-hidden="true" />
                    </>
                  )}

                  <span className={styles.badge} data-anim="badge">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className={styles.cardBottom} data-anim="bottom">
                    <div className={styles.cardHead}>
                      <h3 className={styles.cardTitle}>{item.title}</h3>
                      <span className={styles.arrow}>
                        <span className={styles.arrowOut}>
                          <ArrowUpRight />
                        </span>
                        <span className={styles.arrowIn}>
                          <ArrowUpRight />
                        </span>
                      </span>
                    </div>
                    <p className={styles.cardText}>{item.text}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* NAYA: cards ke neeche footnote */}
        <p className={styles.note}>
          Future activities are subject to shareholder and applicable regulatory approvals.
        </p>
      </div>
    </section>
  );
};

export default OurPortfolio;