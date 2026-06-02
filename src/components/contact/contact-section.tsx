"use client";

import emailjs from "@emailjs/browser";
import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

interface FormState {
  name: string;
  email: string;
  message: string;
}

const initialState: FormState = { name: "", email: "", message: "" };
const EMAILJS_SERVICE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "service_g50deuu";
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

export function ContactSection() {
  const [values, setValues] = useState<FormState>(initialState);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!values.name.trim() || !values.email.trim() || !values.message.trim()) {
      return "Please complete all fields before submitting.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(values.email)) {
      return "Please enter a valid email address.";
    }

    if (values.message.trim().length < 10) {
      return "Message should be at least 10 characters long.";
    }

    return "";
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccess(false);
    const validationError = validate();

    if (validationError) {
      setError(validationError);
      return;
    }

    if (!EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setError(
        "Email service is not configured. Add NEXT_PUBLIC_EMAILJS_TEMPLATE_ID and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY.",
      );
      return;
    }

    setError("");
    setLoading(true);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: values.name,
          email: values.email,
          user_name: values.name,
          user_email: values.email,
          from_name: values.name,
          from_email: values.email,
          reply_to: values.email,
          message: values.message,
          time: new Date().toLocaleString(),
          submitted_at: new Date().toLocaleString(),
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );

      setSuccess(true);
      setValues(initialState);
    } catch (caughtError: unknown) {
      const err = caughtError as { text?: string; message?: string; status?: number };
      const detail = err?.text ?? err?.message;
      setError(
        detail
          ? `EmailJS error (${err?.status ?? "unknown"}): ${detail}`
          : "Failed to send message. Please check your EmailJS service/template config.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's design your next growth milestone"
          description="Share your goals and we'll respond with a tailored roadmap, timeline, and execution strategy."
        />

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          onSubmit={handleSubmit}
          className="mx-auto max-w-2xl space-y-5 rounded-2xl border border-slate-200/70 bg-white/80 p-6 shadow-xl shadow-slate-900/5 backdrop-blur dark:border-slate-800 dark:bg-slate-900/70"
          aria-label="Contact form"
        >
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              value={values.name}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, name: event.target.value }))
              }
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              placeholder="Your full name"
              aria-required="true"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, email: event.target.value }))
              }
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              placeholder="you@company.com"
              aria-required="true"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              value={values.message}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, message: event.target.value }))
              }
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              placeholder="Tell us about your project goals."
              aria-required="true"
            />
          </div>

          {error ? <p className="text-sm text-rose-500">{error}</p> : null}
          {success ? (
            <p className="text-sm text-emerald-500">
              Thanks! Your message was sent successfully.
            </p>
          ) : null}

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Submitting..." : "Send Message"}
          </Button>
        </motion.form>
      </div>
    </section>
  );
}
