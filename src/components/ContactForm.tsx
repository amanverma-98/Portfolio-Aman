"use client";

import { ArrowUpRight } from "lucide-react";
import type { FormEvent } from "react";

export default function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const composeUrl = new URL("https://mail.google.com/mail/");
    composeUrl.searchParams.set("view", "cm");
    composeUrl.searchParams.set("fs", "1");
    composeUrl.searchParams.set("to", "amanverma3789@gmail.com");
    composeUrl.searchParams.set("su", `Portfolio message from ${name}`);
    composeUrl.searchParams.set("body", message);
    window.location.assign(composeUrl.toString());
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-row">
        <div className="contact-field">
          <label htmlFor="contact-name">Name</label>
          <input autoComplete="name" id="contact-name" name="name" placeholder="Your name" required />
        </div>
        <div className="contact-field">
          <label htmlFor="contact-email">Email</label>
          <input autoComplete="email" id="contact-email" name="email" placeholder="you@example.com" required type="email" />
        </div>
      </div>
      <div className="contact-field">
        <label htmlFor="contact-message">Message</label>
        <textarea id="contact-message" name="message" placeholder="What are you building?" required rows={5} />
      </div>
      <button className="button button-primary" type="submit">
        Send email <ArrowUpRight size={16} aria-hidden="true" />
      </button>
    </form>
  );
}
