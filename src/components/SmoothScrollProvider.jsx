import { useEffect } from "react";
import Lenis from "lenis";

function SmoothScrollProvider() {
  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return undefined;

    const lenis = new Lenis({
      autoRaf: true,
      autoToggle: true,
      anchors: true,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: true,
      touchMultiplier: 1.1,
      wheelMultiplier: 0.95,
    });

    const scrollToHash = () => {
      const hash = window.location.hash;
      if (!hash) return;

      const target = document.querySelector(hash);
      if (!target) return;

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          lenis.scrollTo(target, {
            offset: 96,
            duration: 1.15,
          });
        });
      });
    };

    window.addEventListener("hashchange", scrollToHash);
    requestAnimationFrame(scrollToHash);

    return () => {
      window.removeEventListener("hashchange", scrollToHash);
      lenis.destroy();
    };
  }, []);

  return null;
}

export default SmoothScrollProvider;
