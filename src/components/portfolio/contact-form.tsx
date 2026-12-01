import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { contactSchema, emailFallback, projectTypes } from "@/lib/contact";

export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [fallback, setFallback] = useState("mailto:vigneshg1512@gmail.com");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const result = contactSchema.safeParse({ name: form.get("name"), email: form.get("email"), projectType: form.get("projectType"), message: form.get("message") });
    if (!result.success) { const next: Record<string, string> = {}; result.error.issues.forEach(issue => { const key = issue.path[0]; if (typeof key === "string") next[key] = issue.message; }); setErrors(next); return; }
    setErrors({}); setFallback(emailFallback(result.data)); setStatus("sending");
    try {
      const endpoint = import.meta.env['VITE_FORMSPREE_ENDPOINT'];
      if (typeof endpoint !== "string" || !/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint)) throw new Error("Contact delivery is not configured");
      const response = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(result.data), signal: AbortSignal.timeout(15000) });
      if (!response.ok) throw new Error("Unable to send");
      setStatus("success");
    } catch { setStatus("error"); }
  }
  if (status === "success") return <p role="status">Thanks. Your message is in. I'll reply within two working days.</p>;
  return <form className="contact-form" noValidate onSubmit={submit}>
    <div className="form-field"><label className="mono muted" htmlFor="contact-name">Name</label><input id="contact-name" name="name" autoComplete="name" maxLength={100} required aria-invalid={Boolean(errors['name'])} aria-describedby={errors['name'] ? "name-error" : undefined} />{errors['name'] && <span id="name-error" className="form-error">{errors['name']}</span>}</div>
    <div className="form-field"><label className="mono muted" htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" autoComplete="email" maxLength={255} required aria-invalid={Boolean(errors['email'])} aria-describedby={errors['email'] ? "email-error" : undefined} />{errors['email'] && <span id="email-error" className="form-error">{errors['email']}</span>}</div>
    <div className="form-field wide"><label className="mono muted" htmlFor="contact-type">Project type</label><select id="contact-type" name="projectType" defaultValue="" required aria-invalid={Boolean(errors['projectType'])} aria-describedby={errors['projectType'] ? "type-error" : undefined}><option value="" disabled>Select a project type</option>{projectTypes.map(type => <option key={type}>{type}</option>)}</select>{errors['projectType'] && <span id="type-error" className="form-error">{errors['projectType']}</span>}</div>
    <div className="form-field wide"><label className="mono muted" htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows={5} maxLength={3000} required aria-invalid={Boolean(errors['message'])} aria-describedby={errors['message'] ? "message-error" : undefined} />{errors['message'] && <span id="message-error" className="form-error">{errors['message']}</span>}</div>
    <div className="form-actions"><Button variant="portfolio" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}<span aria-hidden="true">↗</span></Button></div>
    {status === "error" && <div className="form-status" role="alert"><p className="form-error">Something went wrong. You can email me directly at vigneshg1512@gmail.com.</p><a className="text-link" href={fallback}>Open your message in email ↗</a></div>}
  </form>;
}