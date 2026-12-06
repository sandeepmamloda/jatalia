"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./BoardOfDirectores.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Content: yahin se edit karo ---------- */
const EYEBROW = "01 / Board of Directors";

const titleLines = ["People guiding", "the next chapter."];

const introLines = ["The Board of Directors of Jatalia Global", "Ventures Limited."];

/* pdf: PDF ka path. File `public/` folder ke andar honi chahiye
   (e.g. public/files/intro/Mr.Baljit Singh.pdf -> "/files/intro/Mr.Baljit Singh.pdf") */
const directors = [
  {
    id: 1,
    nameLines: ["Mr. Baljit Singh"],
    role: "Non-Executive, Non-Independent Director",
    pdf: "/files/intro/Mr.Baljit Singh.pdf",
  },
  {
    id: 2,
    nameLines: ["Ms. Honey Baljit Singh"],
    role: "Non-Executive, Non-Independent Director",
    pdf: "/files/intro/Ms.Honey Baljit Singh.pdf",
  },
  {
    id: 3,
    nameLines: ["Ms. Upveen Harpal"],
    role: "Non-Executive, Non-Independent Director",
    /* Apni actual file ka naam check karke yahan sahi path daalo */
    pdf: "/files/intro/Ms. Upveen Harpal.pdf",
  },
];

const CLIP_HIDDEN = "inset(100% 0% 0% 0% round 2rem)";
const CLIP_FULL = "inset(0% 0% 0% 0% round 2rem)";

/* Mask (overflow hidden) wrapper: text neeche se upar slide hota hai */
const MASK = {
  display: "block",
  overflow: "hidden",
  padding: "0.05em 0 0.16em",
  margin: "-0.05em 0 -0.16em",
};
const MASK_INNER = { display: "block", transformOrigin: "left bottom" };

/* Initial hidden states: SIRF jab motion allowed ho. */
const PRE_CSS =
  "@media (prefers-reduced-motion: no-preference){" +
  "[data-bd=hide]{opacity:0}" +
  "}";

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function isMobile() {
  return window.matchMedia("(max-width: 700px)").matches;
}

/* =====================================================================
   PROFILE PANEL: sirf PDF profile + close button
   ===================================================================== */
function ProfilePanel({ director, onClose }) {
  const overlayRef = useRef(null);
  const panelRef = useRef(null);
  const closeBtnRef = useRef(null);
  const closingRef = useRef(false);
  const [loaded, setLoaded] = useState(false);

  const name = director.nameLines.join(" ");
  const src = encodeURI(director.pdf);

  /* Open: scroll lock + focus + slide-in */
  useEffect(function () {
    const body = document.body;
    const prevOverflow = body.style.overflow;
    const prevPadding = body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = scrollbar + "px";

    if (closeBtnRef.current) closeBtnRef.current.focus({ preventScroll: true });

    let tl = null;
    if (!reducedMotion()) {
      tl = gsap
        .timeline()
        .fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" }, 0)
        .fromTo(
          panelRef.current,
          isMobile() ? { yPercent: 100 } : { xPercent: 100 },
          { xPercent: 0, yPercent: 0, duration: 0.9, ease: "expo.out", clearProps: "transform" },
          0
        );
    }

    return function () {
      if (tl) tl.kill();
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPadding;
    };
  }, []);

  /* Close: slide-out, phir unmount */
  const requestClose = useCallback(
    function () {
      if (closingRef.current) return;
      closingRef.current = true;
      if (reducedMotion()) {
        onClose();
        return;
      }
      gsap
        .timeline({ onComplete: onClose })
        .to(
          panelRef.current,
          isMobile()
            ? { yPercent: 100, duration: 0.5, ease: "power3.in", overwrite: "auto" }
            : { xPercent: 100, duration: 0.55, ease: "power3.in", overwrite: "auto" },
          0
        )
        .to(overlayRef.current, { opacity: 0, duration: 0.4, ease: "power2.in", overwrite: "auto" }, 0.1);
    },
    [onClose]
  );

  /* Esc se band */
  useEffect(
    function () {
      function onKey(e) {
        if (e.key === "Escape") requestClose();
      }
      document.addEventListener("keydown", onKey);
      return function () {
        document.removeEventListener("keydown", onKey);
      };
    },
    [requestClose]
  );

  return (
    <div className={styles.modalRoot}>
      <div ref={overlayRef} className={styles.overlay} onClick={requestClose} aria-hidden="true" />

      <div
        ref={panelRef}
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-label={name + " profile"}
      >
        <div className={styles.panelBar}>
          <p className={styles.panelTitle}>{name}</p>
          <button
            ref={closeBtnRef}
            type="button"
            className={styles.closeBtn}
            onClick={requestClose}
            aria-label="Close profile"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className={styles.pdfFrame} data-lenis-prevent>
          {!loaded ? (
            <div className={styles.pdfLoading}>
              <span className={styles.spinner} aria-hidden="true" />
            </div>
          ) : null}
          <iframe
            src={src + "#view=FitH"}
            title={name + " profile"}
            onLoad={function () {
              setLoaded(true);
            }}
          />
        </div>
      </div>
    </div>
  );
}

/* =====================================================================
   SECTION
   ===================================================================== */
const BoardOfDirectors = function () {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);
  const [mounted, setMounted] = useState(false);
  const triggerRefs = useRef([]);
  const lastOpened = useRef(0);

  useEffect(function () {
    setMounted(true);
  }, []);

  const closeProfile = useCallback(function () {
    setOpenIndex(null);
    const el = triggerRefs.current[lastOpened.current];
    if (el) {
      requestAnimationFrame(function () {
        el.focus({ preventScroll: true });
      });
    }
  }, []);

  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);
      const pick = function (sel) {
        return root.current.querySelector(sel);
      };

      /* A. Header: eyebrow + title (mask lines) + side paragraph */
      mm.add("(prefers-reduced-motion: no-preference)", function () {
        gsap.set(q('[data-anim="eyebrow"]'), { y: 12 });
        gsap.set(q('[data-anim="line"]'), { yPercent: 115, rotate: 3, opacity: 1 });
        gsap.set(q('[data-anim="intro"]'), { y: 24 });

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
          .to(
            q('[data-anim="intro"]'),
            { opacity: 1, y: 0, duration: 1.1, clearProps: "transform" },
            0.5
          );
      });

      /* B. Cards: clip reveal -> number mask -> name/role fade */
      function addCard(tl, card, pos) {
        const cq = gsap.utils.selector(card);
        tl.to(
          card,
          { opacity: 1, clipPath: CLIP_FULL, duration: 1.2, ease: "power4.inOut", clearProps: "clipPath" },
          pos
        )
          .from(cq('[data-anim="cnum"]'), { yPercent: 110, duration: 0.9, ease: "power4.out" }, pos + 0.45)
          .from(cq('[data-anim="cname"]'), { opacity: 0, y: 16, duration: 0.8, ease: "power3.out" }, pos + 0.62)
          .from(cq('[data-anim="crole"]'), { opacity: 0, y: 14, duration: 0.8, ease: "power3.out" }, pos + 0.74);
      }

      /* Desktop/tablet: saare cards ek trigger, stagger ke saath */
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 701px)", function () {
        const cards = gsap.utils.toArray('[data-anim="card"]', root.current);
        gsap.set(cards, { clipPath: CLIP_HIDDEN });
        const tl = gsap.timeline({
          scrollTrigger: { trigger: pick('[data-anim="list"]'), start: "top 88%", once: true },
        });
        cards.forEach(function (card, i) {
          addCard(tl, card, i * 0.14);
        });
      });

      /* Mobile: har card apne scroll pe */
      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 700px)", function () {
        const cards = gsap.utils.toArray('[data-anim="card"]', root.current);
        gsap.set(cards, { clipPath: CLIP_HIDDEN });
        cards.forEach(function (card) {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: card, start: "top 92%", once: true },
          });
          addCard(tl, card, 0);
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
      id="board-of-directors"
      aria-labelledby="board-heading"
    >
      <style dangerouslySetInnerHTML={{ __html: PRE_CSS }} />

      <div className={styles.inner}>
        <p className={styles.eyebrow} data-anim="eyebrow" data-bd="hide">
          {EYEBROW}
        </p>

        {/* ---------- Title + side paragraph ---------- */}
        <div className={styles.top}>
          <h2 id="board-heading" className={styles.title}>
            {titleLines.map(function (line) {
              return (
                <span key={line} style={MASK}>
                  <span style={MASK_INNER} data-anim="line" data-bd="hide">
                    {line}
                  </span>
                </span>
              );
            })}
          </h2>

          <p className={styles.intro} data-anim="intro" data-bd="hide">
            {introLines.map(function (line) {
              return (
                <span key={line} className={styles.introLine}>
                  {line}
                </span>
              );
            })}
          </p>
        </div>

        {/* ---------- Director cards ---------- */}
        <ul
          className={styles.list}
          data-anim="list"
          onMouseLeave={function () {
            if (openIndex === null) setActive(0);
          }}
        >
          {directors.map(function (item, index) {
            const name = item.nameLines.join(" ");
            return (
              <li
                key={item.id}
                className={`${styles.card} ${active === index ? styles.cardActive : ""}`}
                data-anim="card"
                data-bd="hide"
                onMouseEnter={function () {
                  setActive(index);
                }}
                onFocus={function () {
                  setActive(index);
                }}
              >
                {/* Poora card clickable: click par profile khulti hai */}
                <button
                  type="button"
                  ref={function (el) {
                    triggerRefs.current[index] = el;
                  }}
                  className={styles.cardTrigger}
                  onClick={function () {
                    lastOpened.current = index;
                    setOpenIndex(index);
                  }}
                  aria-haspopup="dialog"
                  aria-label={name + " - view profile"}
                />

                <span className={styles.fill} aria-hidden="true" />

                <span className={styles.number}>
                  <span className={styles.mask}>
                    <span className={styles.maskInner} data-anim="cnum">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                </span>

                <h3 className={styles.name} data-anim="cname">
                  {name}
                </h3>

                <p className={styles.role} data-anim="crole">
                  {item.role}
                </p>
              </li>
            );
          })}
        </ul>
      </div>

      {mounted && openIndex !== null
        ? createPortal(
            <ProfilePanel director={directors[openIndex]} onClose={closeProfile} />,
            document.body
          )
        : null}
    </section>
  );
};

export default BoardOfDirectors;