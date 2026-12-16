import { useEffect } from "react";

/** Fades and slides in [data-reveal] elements as they scroll into view. */
export function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.remove("reveal-hidden");
        target.animate([{ opacity: 0, translate: "0 40px" }, { opacity: 1, translate: "0 0" }], { duration: 700, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" });
        observer.unobserve(target);
      }
    });
    const elements = document.querySelectorAll("[data-reveal]");
    elements.forEach((element) => {
      // Content already on screen stays visible, so nothing flashes on load.
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.classList.add("reveal-hidden");
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      elements.forEach((element) => element.classList.remove("reveal-hidden"));
    };
  }, []);
}
