import { useState } from "react";
import { PROFILE } from "../../data/portfolio";
import ContactForm from "./contactForm";

export default function ContactSection({ heading: Heading }: { heading: "h1" | "h2" }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      // The address is right beside the button, so it can still be copied by hand.
    }
  };

  return (
    <section id="contact" className="band contact">
      <div className="wrap">
        <Heading>There’s a seat for you</Heading>
        <p className="contact-intro">
          I’m open to software engineering roles. Tell me what your team is building.
        </p>
        <ContactForm />
        <ul className="contact-links">
          <li>
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <button type="button" onClick={copyEmail} aria-live="polite">
              {copied ? "Copied" : "Copy"}
              {!copied && <span className="sr-only"> email address</span>}
            </button>
          </li>
          <li>
            <a href={`tel:${PROFILE.phoneHref}`}>{PROFILE.phone}</a>
          </li>
          <li>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
