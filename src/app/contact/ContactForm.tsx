"use client";

import { useState, type FormEvent } from "react";

const enquiryTypes = [
  "Web & Application Development",
  "Website & E-commerce",
  "Cloud Infrastructure & DevOps",
  "AI Integration & Automation",
  "Data Management",
  "Graphic Design & Branding",
  "General Enquiry",
  "Other",
];

const initialForm = {
  name: "",
  email: "",
  company: "",
  enquiryType: "",
  subject: "",
  message: "",
  website: "",
};

type FormValues = typeof initialForm;

type SubmissionResult = {
  ticketReference: string;
  confirmationSent: boolean;
};

export default function ContactForm() {
  const [form, setForm] = useState<FormValues>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const updateField = (field: keyof FormValues, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "We couldn&apos;t submit your enquiry. Please try again.");
      }

      setResult({
        ticketReference: data.ticketReference,
        confirmationSent: data.confirmationSent,
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15";

  const labelClass =
    "mb-2 block text-sm font-medium text-slate-700";

  if (submitting) {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-busy="true"
        className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-7 py-12 text-center shadow-sm sm:px-9"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50">
          <svg
            className="h-8 w-8 animate-spin text-blue-600"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-90"
              fill="currentColor"
              d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        </div>

        <h2 className="mt-7 text-2xl font-semibold tracking-tight text-slate-950">
          Sending your enquiry
        </h2>

        <p className="mt-3 max-w-sm text-sm leading-7 text-slate-600">
          We&apos;re processing your message and preparing your enquiry
          reference. This may take a few moments.
        </p>

        <p className="mt-5 text-xs text-slate-400">
          Please keep this page open.
        </p>
      </div>
    );
  }

  if (result) {
    return (
      <div className="rounded-2xl border border-blue-100 bg-white p-7 shadow-sm sm:p-9">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-700">
          <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="2">
            <path d="m5 12 4 4L19 6" />
          </svg>
        </div>

        <h2 className="mt-6 text-2xl font-semibold text-slate-950">
          Your enquiry has been received.
        </h2>

        <p className="mt-3 leading-7 text-slate-600">
          Thank you for contacting EF WON. We&apos;ll review your enquiry and get
          back to you by email.
        </p>

        <div className="mt-7 rounded-xl bg-slate-50 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Your enquiry reference
          </p>
          <p className="mt-2 font-mono text-xl font-semibold text-slate-950">
            {result.ticketReference}
          </p>
          <p className="mt-3 text-sm text-slate-600">
            Keep this reference for future correspondence.
          </p>
        </div>

        {!result.confirmationSent && (
          <p className="mt-5 text-sm text-amber-700">
            Your enquiry reached us, but we couldn&apos;t send the confirmation
            email. Please keep your reference above.
          </p>
        )}

        <button
          type="button"
          onClick={() => {
            setForm(initialForm);
            setResult(null);
          }}
          className="mt-7 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
          Project enquiry
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
          Tell us what you need.
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Share a few details about your requirements and we&apos;ll take it from there.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Your name *
          </label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Email address *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="contact-company" className={labelClass}>
            Company <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <input
            id="contact-company"
            name="company"
            autoComplete="organization"
            maxLength={120}
            value={form.company}
            onChange={(e) => updateField("company", e.target.value)}
            placeholder="Your company or organisation"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="contact-type" className={labelClass}>
            Enquiry type *
          </label>
          <select
            id="contact-type"
            name="enquiryType"
            required
            value={form.enquiryType}
            onChange={(e) => updateField("enquiryType", e.target.value)}
            className={inputClass}
          >
            <option value="">Select an enquiry type</option>
            {enquiryTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-subject" className={labelClass}>
            Subject *
          </label>
          <input
            id="contact-subject"
            name="subject"
            required
            minLength={4}
            maxLength={160}
            value={form.subject}
            onChange={(e) => updateField("subject", e.target.value)}
            placeholder="Briefly describe your enquiry"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className={labelClass}>
            How can we help? *
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            minLength={10}
            maxLength={5000}
            rows={6}
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            placeholder="Tell us about your project, requirements or business challenge..."
            className={`${inputClass} resize-y`}
          />
          <p className="mt-2 text-right text-xs text-slate-400">
            {form.message.length}/5000
          </p>
        </div>
      </div>

      {/* Honeypot field for basic bot detection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-px w-px overflow-hidden"
      >
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      {error && (
        <p role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="mt-7">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {submitting ? "Submitting..." : "Submit enquiry"}
          {!submitting && <span aria-hidden="true">→</span>}
        </button>

        <p className="mt-4 text-xs leading-5 text-slate-500">
          Your information will only be used to respond to your enquiry.
          You&apos;ll receive an email confirmation with your enquiry reference.
        </p>
      </div>
    </form>
  );
}
