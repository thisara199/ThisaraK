"use client";
import { useEffect } from "react";
export function ScrollMotion() {
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let generation = 0;
    async function setup() {
      const current = ++generation;
      cleanup?.();
      cleanup = undefined;
      if (
        !matchMedia("(min-width: 1100px)").matches ||
        matchMedia("(prefers-reduced-motion: reduce)").matches ||
        document.documentElement.dataset.motion === "reduced"
      )
        return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (current !== generation) return;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          gsap.from(element, {
            y: 32,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 94%", once: true },
          });
        });
        const responsive = gsap.matchMedia();
        responsive.add("(min-width: 1100px)", () => {
          gsap.to(".system-visual", {
            y: 65,
            rotate: 3,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          });
          ScrollTrigger.create({
            trigger: ".distro-story",
            start: "top 120px",
            end: "+=100",
            pin: ".distro-copy",
            pinSpacing: false,
          });
        });
      });
      cleanup = () => context.revert();
    }
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = matchMedia("(min-width: 1100px)");
    void setup();
    window.addEventListener("motionchange", setup);
    preference.addEventListener("change", setup);
    desktop.addEventListener("change", setup);
    return () => {
      generation++;
      cleanup?.();
      window.removeEventListener("motionchange", setup);
      preference.removeEventListener("change", setup);
      desktop.removeEventListener("change", setup);
    };
  }, []);
  return null;
}
