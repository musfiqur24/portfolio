import { type PropsWithChildren, useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/dist/lenis-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

const lenisOptions = {
  autoRaf: false,
  anchors: { offset: -96 },
  allowNestedScroll: true,
  lerp: 0.09,
  respectReducedMotion: true,
  smoothWheel: true,
  syncTouch: false,
};

function GsapScrollSync() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const update = (time: number) => lenis.raf(time * 1000);
    const updateScrollTrigger = () => ScrollTrigger.update();
    const refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    lenis.on("scroll", updateScrollTrigger);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.cancelAnimationFrame(refreshFrame);
      lenis.off("scroll", updateScrollTrigger);
      gsap.ticker.remove(update);
    };
  }, [lenis]);

  return null;
}

export function SmoothScroll({ children }: PropsWithChildren) {
  return (
    <ReactLenis root options={lenisOptions}>
      <GsapScrollSync />
      {children}
    </ReactLenis>
  );
}
