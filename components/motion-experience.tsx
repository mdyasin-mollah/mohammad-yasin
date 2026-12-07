"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export default function MotionExperience() {
 const progressRef = useRef<HTMLDivElement>(null);
 useEffect(() => {
  gsap.registerPlugin(ScrollTrigger);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const context = gsap.context(() => {
   if (progressRef.current) gsap.to(progressRef.current, { scaleX: 1, ease: "none", scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 0.25 } });
   gsap.utils.toArray<HTMLElement>(".reveal-item").forEach((item) => gsap.fromTo(item, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, ease: "power3.out", scrollTrigger: { trigger: item, start: "top 90%", once: true } }));
   gsap.utils.toArray<HTMLElement>(".section-heading-row, .about-panel, .contact-heading").forEach((item) => gsap.fromTo(item, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: item, start: "top 90%", once: true } }));
  });
  return () => context.revert();
 }, []);
 return <><div className="scroll-progress" aria-hidden="true"><div ref={progressRef}/></div><div className="ambient-grain" aria-hidden="true"/></>;
}
