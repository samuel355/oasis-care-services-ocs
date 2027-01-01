"use client";

import { FormEvent, useState } from "react";

const serviceChoices = [
  "Foster Care",
  "Group Care",
  "Family Support",
  "Family Reunification",
  "Respite Care",
  "General Transportation",
  "Supervised Transportation",
  "Other",
];

export function EnquiryForm() {
  const [selected, setSelected] = useState<string[]>([]);
  const [supportFor, setSupportFor] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [error, setError] = useState("");

  function toggleService(service: string) {
    setSelected((current) =>
      current.includes(service)
        ? current.filter((item) => item !== service)
        : [...current, service],
    );
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (selected.length === 0) {
      setState("error");
      setError("Choose at least one service so we can direct your enquiry.");
      return;
    }
    setState("sending");
    setError("");
    try {
      const response = await fetch("/api/website-enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          services: selected,
          message: `${supportFor ? `Support requested for: ${supportFor}\n\n` : ""}${data.get("message") || ""}`,
          otherService: data.get("otherService"),
          website: data.get("website"),
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok)
        throw new Error(
          result.error || "We couldn’t send your enquiry. Please try again.",
        );
      form.reset();
      setSelected([]);
      setSupportFor("");
      setState("sent");
    } catch (issue) {
      setState("error");
      setError(
        issue instanceof Error
          ? issue.message
          : "We couldn’t send your enquiry. Please try again.",
      );
    }
  }

  return (
    <form onSubmit={submit}>
      <label className="enquiry-honeypot" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <label htmlFor="name">Full Name</label>
      <input
        id="name"
        name="name"
        autoComplete="name"
        placeholder="How should we address you?"
        maxLength={120}
        required
      />
      <label htmlFor="email">Email Address</label>
      <input
        id="email"
        type="email"
        name="email"
        autoComplete="email"
        placeholder="you@example.com"
        maxLength={254}
        required
      />
      <label htmlFor="phone">
        Phone Number <span className="optional-label">Optional</span>
      </label>
      <input
        id="phone"
        name="phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="e.g. +1 555 555 5555"
        maxLength={25}
        pattern="\+?[0-9\s().-]{7,25}"
        title="Use numbers and phone punctuation only."
        onChange={(event) => {
          event.currentTarget.value = event.currentTarget.value.replace(
            /[^\d+().\s-]/g,
            "",
          );
        }}
      />
      <label htmlFor="supportFor">Who Are You Enquiring For?</label>
      <select
        id="supportFor"
        name="supportFor"
        value={supportFor}
        onChange={(event) => setSupportFor(event.target.value)}
        required
      >
        <option value="">Choose one</option>
        <option>Children &amp; Youth</option>
        <option>Adults</option>
        <option>Families</option>
        <option>General Enquiry</option>
      </select>
      <fieldset className="service-fieldset">
        <legend>Service of Interest</legend>
        <p>Select all that feel relevant. We can help you work out the details.</p>
        <div className="service-checkbox-grid">
          {serviceChoices.map((service) => (
            <label className="service-checkbox" key={service}>
              <input
                type="checkbox"
                checked={selected.includes(service)}
                onChange={() => toggleService(service)}
              />
              <span className="checkbox-look" aria-hidden="true" />
              <span>{service}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {selected.includes("Other") && (
        <div className="other-service-field">
          <label htmlFor="otherService">
            Tell us what service you have in mind
          </label>
          <input
            id="otherService"
            name="otherService"
            placeholder="Type the service you’re looking for"
            maxLength={200}
            required
          />
        </div>
      )}
      <label htmlFor="message">
        How Can We Help?{" "}
        <span className="optional-label">Optional</span>
      </label>
      <textarea
        id="message"
        name="message"
        rows={4}
        maxLength={3000}
        placeholder="Share only what you’re comfortable sharing."
      />
      <button
        className="button button-dark"
        type="submit"
        disabled={state === "sending"}
      >
        {state === "sending" ? "Sending…" : "Send enquiry"} <span>↗</span>
      </button>
      {state === "sent" && (
        <p className="form-success" role="status">
          Thank you for contacting Oasis Care Services. Your enquiry has been
          received, and our team will be in touch.
        </p>
      )}
      {state === "error" && (
        <p className="form-error" role="alert">
          {error || "Your message could not be submitted. Please check your details and try again."}
        </p>
      )}
      <small>We’ll use your information to respond to this enquiry. Online enquiries can be submitted at any time; this does not necessarily mean 24-hour staffed support. Please don’t include urgent or confidential health information.</small>
    </form>
  );
}
