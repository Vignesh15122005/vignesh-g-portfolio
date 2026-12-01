import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const ease = [0.22, 1, 0.36, 1] as const;
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={{ opacity: 0, y: reduced ? 0 : 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.7, ease, delay }}>{children}</motion.div>;
}
export function Heading({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.span className="heading-line" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }}><motion.span className="heading-line-inner" variants={{ hidden: { y: reduced ? 0 : "110%", opacity: reduced ? 0 : 1 }, visible: { y: 0, opacity: 1 } }} transition={{ duration: 0.9, ease, delay }}>{children}</motion.span></motion.span>;
}
export function Curtain() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setVisible(false); return; }
    const start = performance.now();
    let frame = 0;
    const tick = () => { const progress = Math.min((performance.now() - start) / 1200, 1); setCount(Math.floor(progress * 100)); if (progress < 1) frame = requestAnimationFrame(tick); else setVisible(false); };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  return <AnimatePresence>{visible && !reduced && <motion.div aria-hidden="true" className="loading-curtain" exit={{ y: "-100%" }} transition={{ duration: 0.9, ease }}><div className="loader-inner mono"><span>Vignesh G</span><span className="loader-number">{String(count).padStart(2, "0")}</span></div></motion.div>}</AnimatePresence>;
}
export function Clock() {
  const [time, setTime] = useState("CHENNAI, IST");
  useEffect(() => { const update = () => setTime(new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", second: "2-digit", hour12: true }).toUpperCase() + " IST"); update(); const id = setInterval(update, 1000); return () => clearInterval(id); }, []);
  return <span className="mono muted">{time}</span>;
}
export function Counter({ target, label }: { target: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(target);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(entries => { if (!entries.some(e => e.isIntersecting)) return; observer.disconnect(); const start = performance.now(); const tick = () => { const t = Math.min((performance.now() - start) / 1600, 1); setValue(Math.round(target * (1 - Math.pow(1 - t, 3)))); if (t < 1) frame = requestAnimationFrame(tick); }; tick(); }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [target]);
  return <div ref={ref}><div className="stat-value">{value.toLocaleString("en-US")}+</div><p className="stat-label">{label}</p></div>;
}
export function ScrollMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".process-line", { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: "#process", start: "top 75%", once: true } });
      gsap.fromTo(".experience-line", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".experience-list", start: "top 75%", end: "bottom 70%", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".project-image").forEach(el => { gsap.fromTo(el, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } }); const image = el.querySelector("img"); if (image) gsap.fromTo(image, { scale: 1.08 }, { scale: 1, duration: 1.4, scrollTrigger: { trigger: el, start: "top 90%", once: true } }); });
    });
    media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(".project-card");
      cards.forEach((card, i) => { const next = cards[i + 1]; if (!next) return; gsap.to(card, { scale: 0.94, ease: "none", scrollTrigger: { trigger: next.parentElement, start: "top 90%", end: "top 96px", scrub: true } }); const shade = card.querySelector(".card-shade"); if (shade) gsap.to(shade, { opacity: 1, scrollTrigger: { trigger: next.parentElement, start: "top 90%", end: "top 96px", scrub: true } }); });
      gsap.to(".hero-portrait .portrait", { y: 48, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    });
    const refresh = setTimeout(() => ScrollTrigger.refresh(), 2400);
    return () => { clearTimeout(refresh); media.revert(); };
  }, []);
  return null;
}
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine) and (min-width: 900px) and (prefers-reduced-motion: no-preference)").matches) return;
    const move = (event: PointerEvent) => {
      if (!dot.current || !ring.current) return;
      document.body.classList.add("cursor-ready");
      const target = event.target instanceof Element ? event.target : null;
      const interactive = target?.closest("a, button, .project-image");
      let x = event.clientX, y = event.clientY;
      const button = target?.closest(".portfolio-primary");
      if (button) { const rect = button.getBoundingClientRect(); x += Math.max(-12, Math.min(12, (rect.left + rect.width / 2 - x) * 0.2)); y += Math.max(-12, Math.min(12, (rect.top + rect.height / 2 - y) * 0.2)); }
      dot.current.style.transform = `translate(${x - 4}px,${y - 4}px)`;
      gsap.to(ring.current, { x: event.clientX - 24, y: event.clientY - 24, scale: interactive ? 1 : 0, opacity: interactive ? 1 : 0, duration: 0.3, ease: "power3.out", overwrite: true });
    };
    const leave = () => { document.body.classList.remove("cursor-ready"); if (dot.current) dot.current.style.opacity = "0"; if (ring.current) ring.current.style.opacity = "0"; };
    const enter = () => { if (dot.current) dot.current.style.opacity = "1"; };
    window.addEventListener("pointermove", move); document.addEventListener("pointerleave", leave); document.addEventListener("pointerenter", enter);
    return () => { window.removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave); document.removeEventListener("pointerenter", enter); document.body.classList.remove("cursor-ready"); };
  }, []);
  return <><div ref={dot} className="cursor-dot" aria-hidden="true" /><div ref={ring} className="cursor-ring" aria-hidden="true" /></>;
}