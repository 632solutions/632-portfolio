import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function activateMotion() {
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ anchors: false, lerp: .12 });
  const tick = (time: number) => lenis.raf(time * 1000);
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);

  const cursor = document.querySelector<HTMLElement>(".pointer-guide");
  function move(event: PointerEvent) {
    if (!cursor || event.pointerType !== "mouse") return;
    const target = event.target instanceof Element ? event.target : null;
    cursor.dataset.state = target?.closest(".hero-visual") ? "scene" : target?.closest(".magnetic") ? "link" : "";
    cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
  }
  function hide() { if (cursor) cursor.dataset.state = ""; }
  addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", hide);

  const context = gsap.context(() => {
    const hero = gsap.timeline({ scrollTrigger: { trigger: ".hero", start: "center center", end: "bottom top", scrub: true } });
    hero.to(".orb-region", { yPercent: 13, ease: "none" }, 0);
    hero.to(".visual-grid", { opacity: .48, ease: "none" }, 0);
    gsap.utils.toArray<HTMLElement>(".section-heading").forEach(heading => {
      gsap.fromTo(heading, { y: 22 }, { y: 0, duration: .7, ease: "power3.out", scrollTrigger: { trigger: heading, start: "top 92%", once: true } });
    });
  });

  return () => {
    hide();
    removeEventListener("pointermove", move);
    document.documentElement.removeEventListener("pointerleave", hide);
    context.revert();
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}
