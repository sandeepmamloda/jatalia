// "use client";

// import { useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useGSAP } from "@gsap/react";
// import styles from "./ConstitutionalDocuments.module.css";

// gsap.registerPlugin(ScrollTrigger, useGSAP);

// /* ---------- Content: yahin se edit karo ---------- */
// const TITLE = "Constitutional Documents";

// // PDFs ko public/documents/ me rakho aur yahan path do
// const documents = [
//   {
//     id: "moa",
//     type: "PDF",
//     title: "Memorandum of Association",
//     text: "Updated after the change of objects and name",
//     href: "/documents/memorandum-of-association.pdf",
//   },
//   {
//     id: "aoa",
//     type: "PDF",
//     title: "Articles of Association",
//     text: "", // khaali = description nahi dikhega
//     href: "/documents/articles-of-association.pdf",
//   },
// ];

// /* ---------- Media queries (CSS breakpoint ke saath match) ---------- */
// const MOTION_OK = "(prefers-reduced-motion: no-preference)";
// const TWO_COL = "(min-width: 769px)";
// const ONE_COL = "(max-width: 768px)";

// // Clip-path ka radius card ke actual CSS radius se (breakpoint pe jump nahi)
// const clip = function (topPct, radius) {
//   return "inset(" + topPct + "% 0% 0% 0% round " + radius + ")";
// };

// const ConstitutionalDocuments = function () {
//   const root = useRef(null);

//   useGSAP(
//     function () {
//       const q = gsap.utils.selector(root);
//       const mm = gsap.matchMedia();

//       /* =====================================================
//          A. Title: mask se neeche se upar
//          ===================================================== */
//       mm.add(MOTION_OK, function () {
//         gsap.fromTo(
//           q('[data-anim="title"]'),
//           { yPercent: 110, rotate: 2 },
//           {
//             opacity: 1,
//             yPercent: 0,
//             rotate: 0,
//             duration: 1.2,
//             ease: "power4.out",
//             clearProps: "transform",
//             scrollTrigger: { trigger: q('[data-anim="head"]')[0], start: "top 85%", once: true },
//           }
//         );
//       });

//       /* =====================================================
//          B. Cards: clip reveal -> label mask -> title/text fade
//          ===================================================== */
//       function revealCard(tl, card, at) {
//         const cq = gsap.utils.selector(card);
//         const radius = getComputedStyle(card).borderRadius;

//         tl.fromTo(
//           card,
//           { clipPath: clip(100, radius) },
//           {
//             opacity: 1,
//             clipPath: clip(0, radius),
//             duration: 1.1,
//             ease: "power4.inOut",
//             clearProps: "clipPath",
//           },
//           at
//         )
//           .fromTo(
//             cq('[data-anim="type"]'),
//             { yPercent: 110 },
//             { yPercent: 0, duration: 0.9, ease: "power4.out", clearProps: "transform" },
//             at + 0.4
//           )
//           .fromTo(
//             cq('[data-anim="reveal"]'),
//             { opacity: 0, y: 14 },
//             {
//               opacity: 1,
//               y: 0,
//               duration: 0.8,
//               ease: "power3.out",
//               stagger: 0.1,
//               clearProps: "opacity,transform",
//             },
//             at + 0.5
//           );
//       }

//       // 2 columns: dono cards ek trigger se, halka stagger
//       mm.add(MOTION_OK + " and " + TWO_COL, function () {
//         const tl = gsap.timeline({
//           scrollTrigger: { trigger: q('[data-anim="list"]')[0], start: "top 85%", once: true },
//         });
//         q('[data-anim="card"]').forEach(function (card, i) {
//           revealCard(tl, card, i * 0.13);
//         });
//       });

//       // 1 column: har card apne scroll pe
//       mm.add(MOTION_OK + " and " + ONE_COL, function () {
//         q('[data-anim="card"]').forEach(function (card) {
//           const tl = gsap.timeline({
//             scrollTrigger: { trigger: card, start: "top 90%", once: true },
//           });
//           revealCard(tl, card, 0);
//         });
//       });

//       /* =====================================================
//          C. Active fill: mouse hover (sirf mouse devices) + keyboard focus (sab devices).
//             Bahar jaate hi wapas pehla card. Reduced motion me bina animation ke.
//          ===================================================== */
//       mm.add(
//         {
//           fine: "(hover: hover) and (pointer: fine)",
//           reduce: "(prefers-reduced-motion: reduce)",
//         },
//         function (ctx) {
//           const { fine, reduce } = ctx.conditions;
//           const list = q('[data-anim="list"]')[0];
//           const cards = q('[data-anim="card"]');
//           const fills = q('[data-anim="fill"]');
//           const duration = reduce ? 0 : 0.6;
//           const offs = [];

//           // ctx.add: event se bane tweens bhi context me record -> revert pe saaf
//           ctx.add("setActive", function (active) {
//             fills.forEach(function (fill, j) {
//               gsap.to(fill, {
//                 scaleY: j === active ? 1 : 0,
//                 duration: duration,
//                 ease: "power4.out",
//                 overwrite: "auto",
//               });
//             });
//           });

//           const listen = function (target, type, fn) {
//             target.addEventListener(type, fn);
//             offs.push(function () {
//               target.removeEventListener(type, fn);
//             });
//           };

//           cards.forEach(function (card, i) {
//             const activate = function () {
//               ctx.setActive(i);
//             };
//             if (fine) listen(card, "mouseenter", activate);
//             listen(card, "focus", activate);
//           });

//           if (fine) {
//             listen(list, "mouseleave", function () {
//               // keyboard focus abhi bhi list me ho to usi card ko active rehne do
//               if (!list.contains(document.activeElement)) ctx.setActive(0);
//             });
//           }

//           listen(list, "focusout", function (e) {
//             if (!list.contains(e.relatedTarget)) ctx.setActive(0);
//           });

//           return function () {
//             offs.forEach(function (off) {
//               off();
//             });
//           };
//         }
//       );

//       // Fonts load hone ke baad layout badalta hai -> trigger positions dobara naapo
//       if (document.fonts && document.fonts.ready) {
//         document.fonts.ready.then(function () {
//           ScrollTrigger.refresh();
//         });
//       }
//       // mm.revert() ki zarurat nahi: useGSAP unmount pe poora context revert karta hai
//     },
//     { scope: root }
//   );

//   return (
//     <section
//       ref={root}
//       className={styles.section}
//       id="constitutional-documents"
//       aria-labelledby="constitutional-documents-heading"
//     >
//       <div className={styles.inner}>
//         {/* ---------- Title ---------- */}
//         <div data-anim="head">
//           <h2 id="constitutional-documents-heading" className={styles.title}>
//             <span className={styles.mask}>
//               <span className={styles.maskInner} data-anim="title" data-hide>
//                 {TITLE}
//               </span>
//             </span>
//           </h2>
//         </div>

//         {/* ---------- Document cards ---------- */}
//         <ul className={styles.list} data-anim="list">
//           {documents.map(function (doc) {
//             return (
//               <li key={doc.id} className={styles.item}>
//                 <a
//                   className={styles.card}
//                   href={doc.href}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   data-anim="card"
//                   data-hide
//                 >
//                   <span className={styles.fill} data-anim="fill" aria-hidden="true" />

//                   <span className={styles.typeMask}>
//                     <span className={styles.type} data-anim="type">
//                       {doc.type}
//                     </span>
//                   </span>

//                   <span className={styles.body}>
//                     <span className={styles.cardTitle} data-anim="reveal">
//                       {doc.title}
//                     </span>
//                     {doc.text ? (
//                       <span className={styles.cardText} data-anim="reveal">
//                         {doc.text}
//                       </span>
//                     ) : null}
//                   </span>

//                   <span className={styles.srOnly}> (opens in a new tab)</span>
//                 </a>
//               </li>
//             );
//           })}
//         </ul>
//       </div>
//     </section>
//   );
// };

// export default ConstitutionalDocuments;


// ========================================changes===================================================

"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./ConstitutionalDocuments.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Content: yahin se edit karo ---------- */
const TITLE = "Constitutional Documents";

// Ek hi combined PDF -> public/documents/ me rakho aur yahan path do
const DOC = {
  type: "PDF",
  title: "Memorandum & Articles of Association",
  // text: "Updated after the change of objects and name",
  // PDF ke andar kya-kya hai (khaali [] = list nahi dikhegi)
  includes: ["Memorandum of Association", "Articles of Association"],
  meta: "", // optional, jaise "12 pages · 2.4 MB" (khaali = nahi dikhega)
  href: "/files/investor-relations/MOA & AOA_ Jatalia.pdf",
  fileName: "Jatalia-Constitutional-Documents.pdf", // download pe ye naam
};

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

const ArrowUpRight = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M4 10L10 4M10 4H5M10 4V9"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowDown = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M7 2.5V10.5M7 10.5L3.5 7M7 10.5L10.5 7M3 12.5H11"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* Document icon (page + mudi hui corner) */
const DocIcon = () => (
  <svg viewBox="0 0 64 80" fill="none" aria-hidden="true">
    <path
      d="M6 4h36l16 16v52a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z"
      fill="currentColor"
      opacity="0.12"
    />
    <path
      d="M6 4h36l16 16v52a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path d="M42 4v12a4 4 0 0 0 4 4h12" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M14 38h30M14 48h30M14 58h20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const ConstitutionalDocuments = function () {
  const root = useRef(null);

  useGSAP(
    function () {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, function () {
        /* A. Title: mask se neeche se upar */
        gsap.fromTo(
          q('[data-anim="title"]'),
          { yPercent: 110, rotate: 2 },
          {
            opacity: 1,
            yPercent: 0,
            rotate: 0,
            duration: 1.2,
            ease: "power4.out",
            clearProps: "transform",
            scrollTrigger: { trigger: q('[data-anim="head"]')[0], start: "top 85%", once: true },
          }
        );

        /* B. Card: clip reveal -> icon -> label mask -> content -> buttons */
        const card = q('[data-anim="card"]')[0];
        const radius = getComputedStyle(card).borderRadius;
        const clip = function (topPct) {
          return "inset(" + topPct + "% 0% 0% 0% round " + radius + ")";
        };

        const tl = gsap.timeline({
          scrollTrigger: { trigger: card, start: "top 88%", once: true },
        });

        tl.fromTo(
          card,
          { clipPath: clip(100) },
          { opacity: 1, clipPath: clip(0), duration: 1.1, ease: "power4.inOut", clearProps: "clipPath" },
          0
        )
          .fromTo(
            q('[data-anim="icon"]'),
            { opacity: 0, y: 20, rotate: -6 },
            { opacity: 1, y: 0, rotate: 0, duration: 0.9, ease: "power3.out", clearProps: "opacity,transform" },
            0.45
          )
          .fromTo(
            q('[data-anim="type"]'),
            { yPercent: 110 },
            { yPercent: 0, duration: 0.9, ease: "power4.out", clearProps: "transform" },
            0.45
          )
          .fromTo(
            q('[data-anim="reveal"]'),
            { opacity: 0, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              stagger: 0.08,
              clearProps: "opacity,transform",
            },
            0.55
          );
      });

      // Fonts load hone ke baad layout badalta hai -> trigger positions dobara naapo
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
          ScrollTrigger.refresh();
        });
      }
      // useGSAP unmount pe poora context (matchMedia bhi) revert karta hai
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className={styles.section}
      id="constitutional-documents"
      aria-labelledby="constitutional-documents-heading"
    >
      <div className={styles.inner}>
        {/* ---------- Title ---------- */}
        <div data-anim="head">
          <h2 id="constitutional-documents-heading" className={styles.title}>
            <span className={styles.mask}>
              <span className={styles.maskInner} data-anim="title" data-hide>
                {TITLE}
              </span>
            </span>
          </h2>
        </div>

        {/* ---------- Single document card ----------
            Poora card clickable hai ("View" link ka ::after poore card pe failta hai),
            Download button uske upar alag se click hota hai. */}
        <article className={styles.card} data-anim="card" data-hide>
          <span className={styles.fill} aria-hidden="true" />

          <div className={styles.icon} data-anim="icon">
            <DocIcon />
          </div>

          <div className={styles.content}>
            <span className={styles.typeMask}>
              <span className={styles.type} data-anim="type">
                {DOC.type}
                {DOC.meta ? <span className={styles.meta}> · {DOC.meta}</span> : null}
              </span>
            </span>

            <h3 className={styles.cardTitle} data-anim="reveal">
              {DOC.title}
            </h3>

            {DOC.text ? (
              <p className={styles.cardText} data-anim="reveal">
                {DOC.text}
              </p>
            ) : null}

            {DOC.includes.length ? (
              <ul className={styles.includes} aria-label="Included in this PDF" data-anim="reveal">
                {DOC.includes.map(function (name, i) {
                  return (
                    <li key={name} className={styles.include}>
                      <span className={styles.includeNum} aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {name}
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>

          <div className={styles.actions} data-anim="reveal">
            <a
              className={`${styles.btn} ${styles.btnPrimary} ${styles.stretched}`}
              href={DOC.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>View PDF</span>
              <ArrowUpRight />
              <span className={styles.srOnly}> (opens in a new tab)</span>
            </a>

            <a
              className={`${styles.btn} ${styles.btnGhost}`}
              href={DOC.href}
              download={DOC.fileName}
            >
              <span>Download</span>
              <ArrowDown />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
};

export default ConstitutionalDocuments;