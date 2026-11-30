"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SmoothScroll = function () {
  useEffect(function () {
    // reduced motion wale users ke liye normal scroll hi rahega
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: function (t) {
        return Math.min(1, 1.001 - Math.pow(2, -10 * t));
      },
      smoothWheel: true,
      anchors: true, // #who-we-are jaise anchor links smooth scroll honge
    });

    // Lenis scroll hone par ScrollTrigger ko update karo
    lenis.on("scroll", ScrollTrigger.update);

    // Lenis ko GSAP ke ticker se chalao (ek hi animation loop)
    const raf = function (time) {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return function () {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return null;
};

export default SmoothScroll;