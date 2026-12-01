import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { Button } from "@/components/ui/button";
import { navItems } from "./data";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [dark, setDark] = useState(false);
  const [menu, setMenu] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    const update = () => { setScrolled(window.scrollY > 80); let current = ""; navItems.forEach(item => { const section = document.getElementById(item.toLowerCase()); if (section && section.getBoundingClientRect().top <= 180) current = item; }); setActive(current); };
    window.addEventListener("scroll", update, { passive: true }); update();
    const stored = localStorage.getItem("vignesh-theme"); if (stored === "dark") { setDark(true); document.documentElement.dataset['theme'] = "dark"; }
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    if (!menu) return;
    const previous = document.body.style.overflow; document.body.style.overflow = "hidden"; closeRef.current?.focus();
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); if (e.key === "Tab") { const links = document.querySelectorAll<HTMLElement>(".menu-overlay button, .menu-overlay a"); const first = links[0], last = links[links.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); } } };
    document.addEventListener("keydown", key);
    return () => { document.body.style.overflow = previous; document.removeEventListener("keydown", key); menuButton.current?.focus(); };
  }, [menu]);
  function toggleTheme() { const next = !dark; setDark(next); document.documentElement.dataset['theme'] = next ? "dark" : "light"; localStorage.setItem("vignesh-theme", next ? "dark" : "light"); }
  return <>
    <a className="skip-link mono" href="#main">Skip to content</a>
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}><div className="container header-inner">
      <a href="#top" className="wordmark">Vignesh G<span className="text-primary">.</span></a>
      <nav aria-label="Main navigation" className="desktop-nav mono">{navItems.map(item => <a key={item} href={`#${item.toLowerCase()}`} aria-current={active === item ? "location" : undefined}>{item}{active === item && <motion.span className="active-underline" layoutId="nav-underline" />}</a>)}</nav>
      <div className="header-actions"><Button variant="portfolioText" onClick={toggleTheme} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} className="theme-switch"><span className={dark ? "inactive" : ""}>Light</span><span className="muted">/</span><span className={dark ? "" : "inactive"}>Dark</span></Button><a href="#contact" className="text-link header-project">Start a project ↗</a><Button ref={menuButton} variant="portfolioText" className="mobile-menu-button" onClick={() => setMenu(true)} aria-expanded={menu} aria-controls="mobile-menu">Menu</Button></div>
    </div><motion.div className="header-progress" style={{ scaleX: scrollYProgress }} /></header>
    <AnimatePresence>{menu && <motion.div id="mobile-menu" className="menu-overlay" role="dialog" aria-modal="true" aria-label="Navigation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}><div className="menu-top"><span className="wordmark">Vignesh G.</span><Button ref={closeRef} variant="portfolioText" onClick={() => setMenu(false)}>Close</Button></div><nav className="menu-links" aria-label="Mobile navigation">{navItems.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenu(false)}>{item}</a>)}</nav><span className="mono muted">Chennai, India</span></motion.div>}</AnimatePresence>
  </>;
}