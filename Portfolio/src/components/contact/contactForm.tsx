import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { PROFILE } from "../../data/portfolio";

/** The email template reads these field names, so changing one means changing both. */
const FIELDS = [
  { name: "user_name", label: "Name", type: "text", autoComplete: "name" },
  { name: "user_email", label: "Email", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject", type: "text", autoComplete: "off" },
];

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">(
    "idle",
  );

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    setStatus("sending");
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form className="contact-form" onSubmit={send}>
      {FIELDS.map(({ name, label, ...field }) => (
        <div key={name}>
          <label htmlFor={name}>{label}</label>
          <input id={name} name={name} required {...field} />
        </div>
      ))}
      <div>
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={6} required />
      </div>
      {/* Not "disabled", which would drop the keyboard's place on the page. */}
      <button
        className="button"
        type="submit"
        aria-disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p role="status">
        {status === "sent" && "Your message was sent. I’ll reply by email."}
        {status === "failed" && (
          <>
            Your message didn’t send. Please email me at{" "}
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>.
          </>
        )}
      </p>
    </form>
  );
}
