import { useState } from "react";
import { Button } from "@/components/ui/button";

export const contactEmail = "vigneshg1512@gmail.com";
const links = [
  ["Email me", `mailto:${contactEmail}`],
  ["WhatsApp", "https://wa.me/918148318349"],
  ["LinkedIn", "https://www.linkedin.com/in/vignesh-g-0331a8294/"],
  ["GitHub", "https://github.com/vigneshrmkec27"],
] as const;

export function ContactLinks() {
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  async function copy() {
    try { await navigator.clipboard.writeText(contactEmail); setCopied("done"); } catch { setCopied("failed"); }
    setTimeout(() => setCopied("idle"), 2500);
  }
  return <div className="contact-actions">
    {links.map(([label, href], i) => <Button key={label} variant={i === 0 ? "portfolio" : "portfolioOutline"} asChild><a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer", "aria-label": `${label} (opens in a new tab)` } : {})}>{label} <span aria-hidden="true">↗</span></a></Button>)}
    <Button variant="portfolioOutline" type="button" onClick={copy}>Copy email</Button>
    <p className="copy-status mono" role="status" aria-live="polite">{copied === "done" ? `Copied ${contactEmail}` : copied === "failed" ? `Couldn't copy. Email: ${contactEmail}` : ""}</p>
  </div>;
}
