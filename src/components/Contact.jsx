import { useState } from "react";
import { Mail, Phone, ArrowUpRight, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Reveal from "./Reveal";
import { email, github, linkedin, phone } from "../profile";

const contactEndpoint = import.meta.env.VITE_CONTACT_FORM_URL;
const channels = [
  email && { Icon: Mail, label: "Email", text: email, href: `mailto:${email}` },
  phone && { Icon: Phone, label: "Phone", text: phone, href: `tel:${phone.replace(/[^+\d]/g, "")}` },
  linkedin && { Icon: FaLinkedin, label: "LinkedIn", text: "View LinkedIn profile", href: linkedin, external: true },
  { Icon: FaGithub, label: "GitHub", text: "View GitHub profile", href: github, external: true },
].filter(Boolean);

export default function Contact() {
  const [status, setStatus] = useState({ type: "", message: "" });
  const sending = status.type === "sending";

  async function submit(event) {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const fields = Object.fromEntries(Array.from(formData, ([key, value]) => [key, value.trim()]));
    if (!fields.name || !fields.message) {
      setStatus({ type: "error", message: "Enter your name and a message." });
      return;
    }

    if (!contactEndpoint) {
      const query = new URLSearchParams({
        subject: `Portfolio inquiry from ${fields.name}`,
        body: `From: ${fields.name} <${fields.email}>\n\n${fields.message}`,
      });
      window.location.href = `mailto:${email}?${query.toString().replace(/\+/g, "%20")}`;
      setStatus({ type: "info", message: "Send the draft from your email app. If it did not open, use the email link." });
      return;
    }

    setStatus({ type: "sending", message: "Sending your message…" });
    try {
      const response = await fetch(contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(fields),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      setStatus({ type: "success", message: "Your message was sent." });
    } catch {
      setStatus({ type: "error", message: "Your message could not be sent. Please try again." });
    }
  }

  return (
    <section id="contact" className="section">
      <Reveal className="wrap contact-grid">
        <div>
          <h2>Contact</h2>
          <p className="section-copy">Get in touch about developer roles, projects, or collaboration.</p>
          <div className="contact-links">
            {channels.map(({ Icon, label, text, href, external }) => (
              <a key={label} href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
                <span className="contact-icon"><Icon size={17} /></span>
                <span><small>{label}</small><strong>{text}</strong></span>
                {external && <ArrowUpRight size={15} className="contact-arrow" />}
              </a>
            ))}
          </div>
        </div>
        <form className="contact-form surface" onSubmit={submit}>
          <h3>Send a message</h3>
          <label>Name<input required name="name" autoComplete="name" maxLength={120} /></label>
          <label>Email<input required type="email" name="email" autoComplete="email" maxLength={254} /></label>
          <label>Message<textarea required name="message" rows={4} maxLength={5000} /></label>
          <button type="submit" className="button primary" disabled={sending || (!email && !contactEndpoint)}>
            <Send size={16} /> {sending ? "Sending…" : contactEndpoint ? "Send Message" : "Open Email Draft"}
          </button>
          <p className={`form-status ${status.type}`} role="status">{status.message || (!email && !contactEndpoint ? "Email delivery is unavailable." : "")}</p>
        </form>
      </Reveal>
    </section>
  );
}
