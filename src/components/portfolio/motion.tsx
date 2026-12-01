import { useEffect, useRef, useState, type ReactNode } from "react";

/** One subtle fade-and-rise on first entry (CSS: .reveal, 400ms ease-out). Disabled for reduced motion in CSS. */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "hidden" | "in">("static");
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setState("hidden");
    const observer = new IntersectionObserver(entries => { if (entries.some(e => e.isIntersecting)) { setState("in"); observer.disconnect(); } }, { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${state === "hidden" ? "reveal-hidden" : ""} ${className}`}>{children}</div>;
}
export function Heading({ children }: { children: ReactNode; delay?: number }) {
  return <span className="heading-line">{children}</span>;
}
export function Clock() {
  const [time, setTime] = useState("CHENNAI, IST");
  useEffect(() => { const update = () => setTime(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour12: false, hour: "2-digit", minute: "2-digit" }) + " IST"); update(); const id = setInterval(update, 30000); return () => clearInterval(id); }, []);
  return <span className="mono muted">{time}</span>;
}
export function Counter({ target, label }: { target: number; label: string }) {
  return <div><div className="stat-value">{target.toLocaleString("en-US")}+</div><p className="stat-label">{label}</p></div>;
}
