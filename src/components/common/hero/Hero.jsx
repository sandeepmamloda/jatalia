"use client";

import { Fragment, useRef } from "react";
import styles from "./Hero.module.css";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger, useGSAP);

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

const ArrowDown = () => (
  <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path
      d="M6 1.5V10.5M6 10.5L2.5 7M6 10.5L9.5 7"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* "text" ya ["line 1", "line 2"] dono chalega. Array ho toh har line ke beech <br /> lagta hai */
const Lines = function ({ text }) {
  const lines = Array.isArray(text) ? text : [text];
  return lines.map(function (line, index) {
    return (
      <Fragment key={index}>
        {index > 0 && <br />}
        {line}
      </Fragment>
    );
  });
};

/* =========================================================
   Sab kuch JSX ke andar: koi CSS file change nahi
   ========================================================= */

// Headline ko words -> characters mein todta hai (har char alag animate hoga)
// data-char: scramble ke baad original letter wapas lane ke liye
const WORD = { display: "inline-block", whiteSpace: "nowrap" };
const CHAR = { display: "inline-block" };
const SplitChars = function ({ text }) {
  const wordsArr = text.split(" ");
  return wordsArr.map(function (word, wi) {
    return (
      <Fragment key={wi}>
        <span style={WORD} aria-hidden="true">
          {Array.from(word).map(function (ch, ci) {
            return (
              <span key={ci} style={CHAR} data-anim="char" data-char={ch}>
                {ch}
              </span>
            );
          })}
        </span>
        {wi < wordsArr.length - 1 && " "}
      </Fragment>
    );
  });
};

// Stat number: odometer (digits upar ghoomte hain). Reduced-motion mein static number dikhta hai.
const ROLL_H = "1.1em";
const OdometerNumber = function ({ value }) {
  return (
    <span aria-label={value} style={{ fontVariantNumeric: "tabular-nums" }}>
      <span data-anim="numStatic" aria-hidden="true">
        {value}
      </span>
      <span
        data-anim="numRoll"
        aria-hidden="true"
        style={{ display: "none", verticalAlign: "top" }}
      >
        {Array.from(value).map(function (ch, i) {
          if (!/\d/.test(ch)) {
            return (
              <span key={i} style={{ display: "inline-block", height: ROLL_H, lineHeight: ROLL_H }}>
                {ch}
              </span>
            );
          }
          return (
            <span
              key={i}
              style={{ display: "inline-block", height: ROLL_H, overflow: "hidden", verticalAlign: "top" }}
            >
              <span data-anim="stack" data-digit={ch} style={{ display: "block" }}>
                {Array.from({ length: 20 }, function (_, n) {
                  return (
                    <span
                      key={n}
                      style={{ display: "block", height: ROLL_H, lineHeight: ROLL_H }}
                    >
                      {n % 10}
                    </span>
                  );
                })}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
};

// Mask wrapper (stat heading lines ke liye)
const MASK = {
  display: "block",
  overflow: "hidden",
  paddingBottom: "0.12em",
  marginBottom: "-0.12em",
};
const MASK_INNER = { display: "block" };

const LIME = "rgba(219, 239, 156, 1)";
const DARK_GREEN = "rgba(10, 30, 26, 1)";

/* video ek patli "shutter slit" se khulta hai (camera shutter jaisa) */
const SLIT = "inset(49.6% 0% 49.6% 0% round 0rem)";
const WIN_SHOWN = "inset(0% 0% 0% 0% round 0rem)";
const FRAME_FULL = "inset(0% 0% 0% 0% round 0rem)";
const FRAME_SHRUNK = "inset(5% 4% 5% 4% round 2rem)"; // scroll par card ban jaata hai
const CARD_HIDDEN = "inset(100% 0% 0% 0% round 1rem)";
const CARD_SHOWN = "inset(0% 0% 0% 0% round 1rem)";
const WIPE_HIDDEN = "inset(0% 100% 0% 0%)";
const WIPE_SHOWN = "inset(0% 0% 0% 0%)";
const PILL_HIDDEN = "inset(0% 82% 0% 0% round 1.875rem)"; // CTA ek dot se shuru
const PILL_SHOWN = "inset(0% 0% 0% 0% round 1.875rem)";

// scramble effect ke random glyphs
const GLYPHS = "ABCDEFGHJKLMNPRSTUVWXYZ0123456789#%&+/";

// intro scan-line
const SCAN_STYLE = {
  position: "absolute",
  left: 0,
  right: 0,
  top: "50%",
  height: 1,
  background: LIME,
  boxShadow: "0 0 18px 2px rgba(219, 239, 156, 0.75)",
  transformOrigin: "0% 50%",
  zIndex: 6,
  pointerEvents: "none",
  opacity: 0,
};

// WebGL canvas: video ke upar, text ke peeche
const GLOW_STYLE = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  display: "block",
  zIndex: 0,
  pointerEvents: "none",
};

/* =========================================================
   WEBGL "LIGHT REVEAL" SHADER
   - poora hero dark/dull rehta hai
   - cursor ke peeche ek comet-trail banta hai (29 points)
   - trail ka field ek "height map" ki tarah treat hota hai, uske normals se
     diffuse + specular shading nikalti hai, isliye light flat nahi, 3D bump/orb jaisi lagti hai
   ========================================================= */
const TRAIL_N = 28; // + 1 head point
const VERT = `
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;
const FRAG = `
precision highp float;
uniform vec2  uRes;
uniform float uDark;
uniform float uR;
uniform vec3  uPts[${TRAIL_N + 1}];

void main() {
  vec2 p = gl_FragCoord.xy / uRes.y;

  // metaball-style field
  float F = 0.0;
  for (int i = 0; i < ${TRAIL_N + 1}; i++) {
    vec3 q = uPts[i];
    if (q.z < 0.003) continue;
    float r = uR * (0.5 + 0.5 * q.z);   // purane points chhote hote jaate hain
    vec2 d = p - q.xy;
    F += q.z * exp(-dot(d, d) / (r * r));
  }
  float f = 1.0 - exp(-F * 1.3);

  // field ko height map maan ke normal nikaalo
  vec2 g = vec2(dFdx(f), dFdy(f)) * uRes.y;
  vec3 n = normalize(vec3(-g * 0.22, 1.0));

  vec3 L = normalize(vec3(-0.45, 0.55, 0.7));
  float diff = max(dot(n, L), 0.0);
  float spec = pow(max(dot(reflect(-L, n), vec3(0.0, 0.0, 1.0)), 0.0), 32.0);
  float lit  = smoothstep(0.02, 0.85, f);

  vec3 lime = vec3(0.859, 0.937, 0.612);
  vec3 glow = lime * (0.40 * f + 0.45 * diff * lit)
            + vec3(1.0, 1.0, 0.88) * spec * lit * 0.55;

  // dull dark layer: jahan light hai wahan hat jaati hai
  float a = uDark * 0.72 * (1.0 - smoothstep(0.0, 0.75, f));
  vec3 darkCol = vec3(0.039, 0.118, 0.102);

  // premultiplied alpha: dark layer + additive glow
  gl_FragColor = vec4(darkCol * a + glow * uDark, a);
}
`;

/*
  Props:
  video        : { src, poster }                      (required)
  eyebrow      : string                               (optional)
  title        : { white, lime }                      (required)
  description  : string | string[]                    (optional)
  cta          : { label, href }                      (optional)
  explore      : { label, href }                      (optional)
  stat         : { number, label, heading }           (optional, heading string | string[])
*/
const HeroSection = function ({
  video,
  eyebrow,
  title,
  description,
  cta,
  explore,
  stat,
}) {
  const root = useRef(null);
  const dark = useRef({ v: 0 }); // intro mein 0 -> 1 hota hai (dark layer fade-in)
  const headingLines = stat
    ? Array.isArray(stat.heading)
      ? stat.heading
      : [stat.heading]
    : [];

  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);
      const has = function (sel) {
        return q(sel).length > 0;
      };

      // CTA ka dusra arrow button ke bahar (neeche-left) parked rehta hai
      gsap.set(q('[data-anim="arrowIn"]'), { xPercent: -100, yPercent: 100 });

      /* =====================================================
         A. INTRO (sirf appearance animations)
            1. Lime scan-line beech mein left -> right draw hoti hai
            2. Video usi line se "shutter" ki tarah upar-neeche khulta hai
            3. Dark layer dheere se aati hai (isi ke baad cursor light kaam karti hai)
            4. Headline characters 3D flip + blur ke saath kinaaron se aate hain
            5. Lime line ke letters scramble hote hain, phir settle + ignite
            6. Eyebrow / subtitle wipe, CTA dot se pill
         ===================================================== */
      mm.add("(prefers-reduced-motion: no-preference)", function () {
        const chars1 = q('[data-anim="line"] [data-anim="char"]');
        const chars2 = q('[data-anim="linelime"] [data-anim="char"]');
        const scan = q('[data-anim="scan"]');

        gsap.set(q('[data-anim="curtain"]'), { display: "none" });

        gsap.set(q('[data-anim="media"]'), { clipPath: SLIT, scale: 1.12 });
        gsap.set(q('[data-anim="video"]'), { scale: 1.06 }); // pointer parallax ke liye margin
        gsap.set(q('[data-anim="line"], [data-anim="linelime"]'), { opacity: 1 });
        gsap.set(chars1.concat(chars2), {
          yPercent: 115,
          rotationX: -75,
          transformPerspective: 700,
          transformOrigin: "50% 100%",
          filter: "blur(10px)",
        });
        gsap.set(chars2, { color: "#ffffff" });
        gsap.set(scan, { scaleX: 0, opacity: 1 });
        dark.current.v = 0;

        if (has('[data-anim="eyebrow"]')) {
          gsap.set(q('[data-anim="eyebrow"]'), { clipPath: WIPE_HIDDEN, "--bar": 0 });
        }
        if (has('[data-anim="sub"]')) {
          gsap.set(q('[data-anim="sub"]'), { clipPath: WIPE_HIDDEN, x: -24 });
        }
        if (has('[data-anim="ctabtn"]')) {
          gsap.set(q('[data-anim="ctabtn"]'), { clipPath: PILL_HIDDEN });
          gsap.set(q('[data-anim="ctachild"]'), { opacity: 0 });
        }
        if (has('[data-anim="explore"]')) gsap.set(q('[data-anim="explore"]'), { y: 10 });

        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        // 1. scan-line draw hoti hai, phir fade
        tl.to(scan, { scaleX: 1, duration: 0.9, ease: "power3.inOut" }, 0).to(
          scan,
          { opacity: 0, duration: 0.7, ease: "power2.out" },
          1.1
        );

        // 2. shutter: slit se poori screen tak
        tl.to(
          q('[data-anim="media"]'),
          { clipPath: WIN_SHOWN, scale: 1, duration: 1.9, ease: "power4.inOut", clearProps: "clipPath" },
          0.7
        );

        // 3. dark layer fade-in (WebGL shader isse uDark leta hai)
        tl.to(dark.current, { v: 1, duration: 2, ease: "power2.inOut" }, 1.4);

        // 4. eyebrow
        if (has('[data-anim="eyebrow"]')) {
          tl.to(
            q('[data-anim="eyebrow"]'),
            {
              opacity: 1,
              clipPath: WIPE_SHOWN,
              "--bar": 1,
              duration: 1,
              ease: "power3.inOut",
              clearProps: "clipPath",
            },
            1.5
          );
        }

        // 5. headline: 3D flip + blur clear, edges -> center
        tl.to(
          chars1,
          {
            yPercent: 0,
            rotationX: 0,
            filter: "blur(0px)",
            duration: 1.3,
            stagger: { amount: 0.8, from: "edges" },
            clearProps: "transform,filter",
          },
          1.6
        ).to(
          chars2,
          {
            yPercent: 0,
            rotationX: 0,
            filter: "blur(0px)",
            duration: 1.3,
            stagger: { amount: 0.8, from: "edges" },
            clearProps: "transform,filter",
          },
          1.8
        );

        // 6. lime line: scramble -> settle (+ white se lime ignite)
        tl.to(
          chars2,
          {
            color: LIME,
            duration: 0.7,
            ease: "power2.out",
            stagger: { amount: 0.7 },
            clearProps: "color",
          },
          3.0
        );
        chars2.forEach(function (el, i) {
          const finalChar = el.getAttribute("data-char");
          const o = { p: 0 };
          let lastStep = -1;
          tl.to(
            o,
            {
              p: 1,
              duration: 0.75,
              ease: "none",
              onStart: function () {
                // width lock: glyph badalne par layout na hile
                el.style.width = el.offsetWidth + "px";
                el.style.textAlign = "center";
              },
              onUpdate: function () {
                const step = Math.floor(o.p * 9);
                if (step === lastStep) return;
                lastStep = step;
                el.textContent =
                  o.p < 0.99 ? GLYPHS.charAt(Math.floor(Math.random() * GLYPHS.length)) : finalChar;
              },
              onComplete: function () {
                el.textContent = finalChar;
                el.style.width = "";
                el.style.textAlign = "";
              },
            },
            2.95 + i * 0.05
          );
        });

        // 7. subtitle: wipe
        if (has('[data-anim="sub"]')) {
          tl.to(
            q('[data-anim="sub"]'),
            {
              opacity: 1,
              x: 0,
              clipPath: WIPE_SHOWN,
              duration: 1.3,
              ease: "power3.inOut",
              clearProps: "transform,clipPath",
            },
            2.4
          );
        }

        // 8. CTA: dot -> pill, phir label aur arrow
        if (has('[data-anim="ctabtn"]')) {
          tl.to(q('[data-anim="cta"]'), { opacity: 1, duration: 0.01 }, 2.6)
            .to(
              q('[data-anim="ctabtn"]'),
              { clipPath: PILL_SHOWN, duration: 1.1, ease: "power4.inOut", clearProps: "clipPath" },
              2.6
            )
            .to(
              q('[data-anim="ctachild"]'),
              { opacity: 1, duration: 0.5, stagger: 0.08, ease: "power2.out" },
              3.15
            );
        }

        // 9. explore + arrow bob
        if (has('[data-anim="explore"]')) {
          tl.to(q('[data-anim="explore"]'), { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 3.4);

          gsap.to(q('[data-anim="exploreArrow"]'), {
            y: 4,
            duration: 0.9,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: 4.2,
          });
        }

        return function () {
          chars2.forEach(function (el) {
            el.textContent = el.getAttribute("data-char");
            el.style.width = "";
            el.style.textAlign = "";
          });
        };
      });

      /* =====================================================
         B. STAT CARD: clip reveal -> label -> heading lines,
            aur number ek ODOMETER ki tarah ghoomta hai
         ===================================================== */
      function addStat(tl, statEl, pos) {
        const sq = gsap.utils.selector(statEl);
        const stacks = sq('[data-anim="stack"]');
        const hasRoll = stacks.length > 0;

        if (hasRoll) {
          gsap.set(sq('[data-anim="numStatic"]'), { display: "none" });
          gsap.set(sq('[data-anim="numRoll"]'), { display: "inline-block" });
        }

        tl.to(
          statEl,
          { opacity: 1, clipPath: CARD_SHOWN, duration: 1.2, ease: "power4.inOut" },
          pos
        )
          .from(
            sq('[data-anim="slabel"]'),
            { opacity: 0, y: 12, duration: 0.8, ease: "power3.out" },
            pos + 0.62
          )
          .from(
            sq('[data-anim="sline"]'),
            { yPercent: 110, duration: 0.9, stagger: 0.08, ease: "power4.out" },
            pos + 0.75
          );

        if (hasRoll) {
          // har digit 1 poora chakkar + apna digit ghoomta hai; ones-digit sabse baad mein ruakta hai
          tl.to(
            stacks,
            {
              yPercent: function (i, el) {
                return -((10 + Number(el.getAttribute("data-digit"))) / 20) * 100;
              },
              duration: 1.8,
              ease: "power4.inOut",
              stagger: 0.2,
            },
            pos + 0.5
          );
        }
      }

      /* Desktop: intro ke saath */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 1101px)",
        function () {
          const statEl = root.current.querySelector('[data-anim="stat"]');
          if (!statEl) return;
          gsap.set(statEl, { clipPath: CARD_HIDDEN });
          const tl = gsap.timeline({ delay: 2.6 });
          addStat(tl, statEl, 0);
        }
      );

      /* Tablet/Mobile: card neeche aa jaata hai, isliye apne scroll pe reveal */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (max-width: 1100px)",
        function () {
          const statEl = root.current.querySelector('[data-anim="stat"]');
          if (!statEl) return;
          gsap.set(statEl, { clipPath: CARD_HIDDEN });

          const inView = statEl.getBoundingClientRect().top < window.innerHeight * 0.9;
          const tl = gsap.timeline({
            scrollTrigger: { trigger: statEl, start: "top 90%", once: true },
          });
          addStat(tl, statEl, inView ? 2.6 : 0.2);
        }
      );

      /* =====================================================
         C. SCROLL (original): hero ek rounded card mein simat'ta hai,
            video zoom hota hai, content upar jaakar fade hota hai
         ===================================================== */
      mm.add("(prefers-reduced-motion: no-preference)", function () {
        const st = {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        };

        gsap.fromTo(
          q('[data-anim="frame"]'),
          { clipPath: FRAME_FULL },
          { clipPath: FRAME_SHRUNK, ease: "none", scrollTrigger: st }
        );
        gsap.fromTo(
          q('[data-anim="video"]'),
          { scale: 1.06 },
          { scale: 1.16, ease: "none", scrollTrigger: st }
        );
        gsap.to(q('[data-anim="inner"]'), { y: -80, opacity: 0.15, ease: "none", scrollTrigger: st });
      });

      /* =====================================================
         D. HOVER (sirf mouse wale devices)
            1. NAYA: Three.js/WebGL light reveal (dark hero, cursor jahan jaaye wahan 3D light)
            2. pointer parallax (original)
            3. CTA magnetic + arrow swap (original)
         ===================================================== */
      mm.add(
        "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
        function () {
          const cleanups = [];

          /* ----- 1. WebGL light reveal ----- */
          const canvas = root.current.querySelector('[data-anim="glow"]');
          if (canvas) {
            const renderer = new THREE.WebGLRenderer({
              canvas: canvas,
              alpha: true,
              antialias: false,
              premultipliedAlpha: true,
              powerPreference: "low-power",
            });
            renderer.setClearColor(0x000000, 0);
            // light soft hai, isliye kam resolution kaafi hai (performance bachti hai)
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5) * 0.7);

            const scene = new THREE.Scene();
            const camera = new THREE.Camera();
            const pts = Array.from({ length: TRAIL_N + 1 }, function () {
              return new THREE.Vector3(0, 0, 0);
            });
            const uRes = new THREE.Vector2(1, 1);
            const mat = new THREE.ShaderMaterial({
              vertexShader: VERT,
              fragmentShader: FRAG,
              uniforms: {
                uRes: { value: uRes },
                uDark: { value: 0 },
                uR: { value: 0.17 },
                uPts: { value: pts },
              },
              transparent: true,
              depthTest: false,
              depthWrite: false,
              blending: THREE.NoBlending,
              extensions: { derivatives: true },
            });
            const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
            quad.frustumCulled = false;
            scene.add(quad);

            let dirty = true;
            const resize = function () {
              const w = root.current.clientWidth;
              const h = root.current.clientHeight;
              renderer.setSize(w, h, false);
              renderer.getDrawingBufferSize(uRes);
              dirty = true;
            };
            resize();
            const ro = new ResizeObserver(resize);
            ro.observe(root.current);

            let visible = true;
            const io = new IntersectionObserver(function (entries) {
              visible = entries[0].isIntersecting;
              if (visible) dirty = true;
            });
            io.observe(root.current);

            // pointer state (units: hero ki height = 1, aspect ke saath x badhta hai)
            const target = new THREE.Vector2();
            const cur = new THREE.Vector2();
            const lastPush = new THREE.Vector2();
            let inside = false;
            let headS = 0;
            let ri = 1; // ring buffer index (pts[0] head hai)
            let lastDark = -1;
            let last = performance.now();

            const toUnits = function (e) {
              const r = canvas.getBoundingClientRect();
              target.set((e.clientX - r.left) / r.height, (r.bottom - e.clientY) / r.height);
            };
            const onMove = function (e) {
              toUnits(e);
              if (!inside) {
                inside = true;
                cur.copy(target);
                lastPush.copy(target);
              }
            };
            const onLeave = function () {
              inside = false;
            };
            root.current.addEventListener("mousemove", onMove);
            root.current.addEventListener("mouseleave", onLeave);

            const tick = function () {
              const now = performance.now();
              const dt = Math.min((now - last) / 1000, 0.05);
              last = now;
              if (!visible) return;

              // head cursor ko smooth follow karta hai
              const k = 1 - Math.exp(-dt * 14);
              cur.x += (target.x - cur.x) * k;
              cur.y += (target.y - cur.y) * k;
              headS += ((inside ? 1 : 0) - headS) * (1 - Math.exp(-dt * 5));
              if (!inside && headS < 0.004 && headS > 0) {
                headS = 0;
                dirty = true;
              }

              // chalte waqt trail points chhodta hai
              if (inside && Math.hypot(cur.x - lastPush.x, cur.y - lastPush.y) > 0.03) {
                pts[ri].set(cur.x, cur.y, 1);
                ri = ri >= TRAIL_N ? 1 : ri + 1;
                lastPush.copy(cur);
              }

              // trail decay
              let active = headS > 0.004;
              const decay = Math.exp(-dt * 2.4);
              for (let i = 1; i <= TRAIL_N; i++) {
                const z = pts[i].z;
                if (z === 0) continue;
                const nz = z * decay;
                if (nz < 0.004) {
                  pts[i].z = 0;
                  dirty = true;
                } else {
                  pts[i].z = nz;
                  active = true;
                }
              }
              pts[0].set(cur.x, cur.y, headS);

              if (active || dirty || dark.current.v !== lastDark) {
                mat.uniforms.uDark.value = dark.current.v;
                lastDark = dark.current.v;
                dirty = false;
                renderer.render(scene, camera);
              }
            };
            gsap.ticker.add(tick);

            cleanups.push(function () {
              gsap.ticker.remove(tick);
              root.current.removeEventListener("mousemove", onMove);
              root.current.removeEventListener("mouseleave", onLeave);
              ro.disconnect();
              io.disconnect();
              quad.geometry.dispose();
              mat.dispose();
              renderer.dispose();
            });
          }

          /* ----- 2. Pointer parallax (original) ----- */
          const videoEl = root.current.querySelector('[data-anim="video"]');
          const contentEl = root.current.querySelector('[data-anim="content"]');
          if (videoEl && contentEl) {
            const opts = { duration: 0.9, ease: "power3" };
            const vx = gsap.quickTo(videoEl, "x", opts);
            const vy = gsap.quickTo(videoEl, "y", opts);
            const cx = gsap.quickTo(contentEl, "x", opts);
            const cy = gsap.quickTo(contentEl, "y", opts);

            const onPointer = function (e) {
              const nx = e.clientX / window.innerWidth - 0.5;
              const ny = e.clientY / window.innerHeight - 0.5;
              vx(nx * -28);
              vy(ny * -18);
              cx(nx * 12);
              cy(ny * 8);
            };
            const onOut = function () {
              vx(0);
              vy(0);
              cx(0);
              cy(0);
            };

            root.current.addEventListener("mousemove", onPointer);
            root.current.addEventListener("mouseleave", onOut);
            cleanups.push(function () {
              root.current.removeEventListener("mousemove", onPointer);
              root.current.removeEventListener("mouseleave", onOut);
            });
          }

          /* ----- 3. CTA (original) ----- */
          const wrap = root.current.querySelector('[data-anim="cta"]');
          const btn = root.current.querySelector('[data-anim="ctabtn"]');

          if (wrap && btn) {
            const arrowOut = btn.querySelector('[data-anim="arrowOut"]');
            const arrowIn = btn.querySelector('[data-anim="arrowIn"]');

            // CSS ki transform transition quickTo ke saath double-ease karti hai, isliye JS se band
            const prevTransition = btn.style.transition;
            btn.style.transition = "none";

            const xTo = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3" });
            const yTo = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3" });

            const arrowOpts = { duration: 0.45, ease: "power4.out", overwrite: "auto" };
            const onEnter = function () {
              if (!arrowOut || !arrowIn) return;
              gsap.to(arrowOut, { xPercent: 100, yPercent: -100, ...arrowOpts });
              gsap.to(arrowIn, { xPercent: 0, yPercent: 0, ...arrowOpts });
            };
            const onExit = function () {
              if (!arrowOut || !arrowIn) return;
              gsap.to(arrowOut, { xPercent: 0, yPercent: 0, ...arrowOpts });
              gsap.to(arrowIn, { xPercent: -100, yPercent: 100, ...arrowOpts });
            };

            const onMove = function (e) {
              // wrapper ki rect (wo move nahi hota), warna jitter aata hai
              const r = wrap.getBoundingClientRect();
              xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
              yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
            };
            const onLeave = function () {
              xTo(0);
              yTo(0);
            };

            wrap.addEventListener("mousemove", onMove);
            wrap.addEventListener("mouseleave", onLeave);
            btn.addEventListener("mouseenter", onEnter);
            btn.addEventListener("mouseleave", onExit);
            btn.addEventListener("focus", onEnter);
            btn.addEventListener("blur", onExit);

            cleanups.push(function () {
              wrap.removeEventListener("mousemove", onMove);
              wrap.removeEventListener("mouseleave", onLeave);
              btn.removeEventListener("mouseenter", onEnter);
              btn.removeEventListener("mouseleave", onExit);
              btn.removeEventListener("focus", onEnter);
              btn.removeEventListener("blur", onExit);
              btn.style.transition = prevTransition;
            });
          }

          return function () {
            cleanups.forEach(function (fn) {
              fn();
            });
          };
        }
      );

      return function () {
        mm.revert();
      };
    },
    { scope: root }
  );

  const headlineLabel = title.lime ? title.white + " " + title.lime : title.white;

  return (
    <section ref={root} className={styles.hero} style={{ background: DARK_GREEN }}>
      {/* frame: scroll par ye rounded card mein simat'ta hai */}
      <div style={{ position: "absolute", inset: 0, zIndex: -2 }} data-anim="frame">
        <div className={styles.media} data-anim="media">
          <video
            className={styles.bg}
            data-anim="video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={video.poster}
            aria-hidden="true"
            disablePictureInPicture
          >
            <source src={video.src} type="video/mp4" />
          </video>
        </div>
        <div className={styles.overlay} />
        {/* Three.js dark + cursor light layer */}
        <canvas style={GLOW_STYLE} data-anim="glow" aria-hidden="true" />
      </div>

      <div className={styles.curtain} data-anim="curtain" aria-hidden="true" />

      {/* intro scan-line */}
      <div style={SCAN_STYLE} data-anim="scan" aria-hidden="true" />

      <div className={styles.inner} data-anim="inner">
        <div className={styles.content} data-anim="content">
          {eyebrow && (
            <p className={styles.eyebrow} data-anim="eyebrow">
              {eyebrow}
            </p>
          )}

          <h1 className={styles.title} aria-label={headlineLabel}>
            <span className={styles.line}>
              <span className={`${styles.lineInner} ${styles.white}`} data-anim="line">
                <SplitChars text={title.white} />
              </span>
            </span>
            {title.lime && (
              <span className={styles.line}>
                <span className={`${styles.lineInner} ${styles.lime}`} data-anim="linelime">
                  <SplitChars text={title.lime} />
                </span>
              </span>
            )}
          </h1>
        </div>

        <div className={styles.bottom}>
          <div className={styles.left}>
            {description && (
              <p className={styles.subtitle} data-anim="sub">
                <Lines text={description} />
              </p>
            )}

            {cta && (
              <div className={styles.ctaWrap} data-anim="cta">
                <Link href={cta.href} className={styles.cta} data-anim="ctabtn">
                  <span data-anim="ctachild">{cta.label}</span>
                  <span
                    data-anim="ctachild"
                    aria-hidden="true"
                    style={{
                      position: "relative",
                      display: "inline-block",
                      width: 12,
                      height: 12,
                      overflow: "hidden",
                    }}
                  >
                    <span
                      data-anim="arrowOut"
                      style={{ position: "absolute", inset: 0, display: "flex" }}
                    >
                      <ArrowUpRight />
                    </span>
                    <span
                      data-anim="arrowIn"
                      style={{ position: "absolute", inset: 0, display: "flex" }}
                    >
                      <ArrowUpRight />
                    </span>
                  </span>
                </Link>
              </div>
            )}

            {explore && (
              <a href={explore.href} className={styles.explore} data-anim="explore">
                <span>{explore.label}</span>
                <span className={styles.exploreArrow} data-anim="exploreArrow">
                  <ArrowDown />
                </span>
              </a>
            )}
          </div>

          {stat && (
            <div className={styles.stat} data-anim="stat">
              <span className={styles.statNumber}>
                <OdometerNumber value={String(stat.number)} />
              </span>
              <div className={styles.statText}>
                <span className={styles.statLabel} data-anim="slabel">
                  {stat.label}
                </span>
                <p className={styles.statHeading}>
                  {headingLines.map(function (line, index) {
                    return (
                      <span key={index} style={MASK}>
                        <span style={MASK_INNER} data-anim="sline">
                          {line}
                        </span>
                      </span>
                    );
                  })}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;