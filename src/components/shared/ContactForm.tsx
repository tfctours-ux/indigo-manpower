"use client";

import { Loader2, Send } from "lucide-react";
import { useState } from "react";
import { ContactFormNotice } from "@/components/shared/ContactFormNotice";
import { UserTypeSelector } from "@/components/shared/UserTypeSelector";
import { Button } from "@/components/ui/Button";
import { countriesServed, jobCategories } from "@/lib/constants";
import type { ContactFormPayload } from "@/types";

const initialPayload: ContactFormPayload = {
  name: "",
  email: "",
  phone: "",
  userType: "employer",
  country: "",
  category: "",
  message: "",
  consent: false,
};

type FormStatus = "idle" | "loading" | "success" | "error";

interface ApiResponse {
  success: boolean;
  message?: string;
  error?: string;
}

function inputClassName() {
  return "w-full rounded-xl border border-[--color-border] bg-white px-4 py-3 font-dm-sans text-sm text-charcoal placeholder:text-warm-gray/60 transition-all duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 dark:bg-[#1C1C1C] dark:text-offwhite dark:placeholder:text-white/30";
}

function labelClassName() {
  return "mb-2 block font-dm-sans text-sm font-semibold text-charcoal dark:text-offwhite";
}

export function ContactForm() {
  const [payload, setPayload] = useState<ContactFormPayload>(initialPayload);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [notice, setNotice] = useState("");

  function updateField<K extends keyof ContactFormPayload>(
    field: K,
    value: ContactFormPayload[K],
  ) {
    setPayload((current) => ({ ...current, [field]: value }));
  }

  async function submitInquiry() {
    setStatus("loading");
    setNotice("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as ApiResponse;

      if (!response.ok || !result.success) {
        throw new Error(result.error ?? "Unable to send your message.");
      }

      setPayload(initialPayload);
      setStatus("success");
      setNotice("Thank you! We'll be in touch within 24 hours.");
    } catch (error) {
      setStatus("error");
      setNotice(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please retry.",
      );
    }
  }

  return (
    <div className="rounded-[2rem] border border-[--color-border] bg-white p-6 shadow-md dark:bg-[#1C1C1C] md:p-8">
      <div>
        <p className="font-bebas text-sm uppercase tracking-[0.28em] text-primary">
          Send Us a Message
        </p>
        <h2 className="mt-2 text-4xl leading-tight text-charcoal dark:text-offwhite">
          Tell us how we can help.
        </h2>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <label>
          <span className={labelClassName()}>Full Name*</span>
          <input
            value={payload.name}
            onChange={(event) => updateField("name", event.target.value)}
            className={inputClassName()}
            placeholder="Your full name"
            type="text"
            required
            aria-required="true"
          />
        </label>
        <label>
          <span className={labelClassName()}>Email Address*</span>
          <input
            value={payload.email}
            onChange={(event) => updateField("email", event.target.value)}
            className={inputClassName()}
            placeholder="name@example.com"
            type="email"
            required
            aria-required="true"
          />
        </label>
        <label>
          <span className={labelClassName()}>Phone Number</span>
          <input
            value={payload.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            className={inputClassName()}
            placeholder="+92 300 0000000"
            type="tel"
          />
        </label>
        <label>
          <span className={labelClassName()}>Country of Interest</span>
          <select
            value={payload.country}
            onChange={(event) => updateField("country", event.target.value)}
            className={inputClassName()}
          >
            <option value="">Select country</option>
            {countriesServed.map((country) => (
              <option key={country.slug} value={country.name}>
                {country.name}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
        </label>
      </div>

      <UserTypeSelector
        value={payload.userType}
        onChange={(value) => updateField("userType", value)}
      />

      <label className="mt-5 block">
        <span className={labelClassName()}>Job Category</span>
        <select
          value={payload.category}
          onChange={(event) => updateField("category", event.target.value)}
          className={inputClassName()}
        >
          <option value="">Select category</option>
          {jobCategories.map((category) => (
            <option key={category.title} value={category.title}>
              {category.title}
            </option>
          ))}
        </select>
      </label>

      <label className="mt-5 block">
        <span className={labelClassName()}>Message*</span>
        <textarea
          value={payload.message}
          onChange={(event) => updateField("message", event.target.value)}
          className="w-full min-h-[140px] resize-none rounded-xl border border-[--color-border] bg-white px-4 py-3 font-dm-sans text-sm text-charcoal placeholder:text-warm-gray/60 transition-all duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 dark:bg-[#1C1C1C] dark:text-offwhite dark:placeholder:text-white/30"
          placeholder="Tell us about your hiring requirement or overseas job inquiry."
          rows={4}
          required
          aria-required="true"
        />
      </label>

      <label className="mt-5 flex items-start gap-3 text-sm leading-relaxed text-warm-gray dark:text-white/70">
        <input
          type="checkbox"
          checked={payload.consent}
          onChange={(event) => updateField("consent", event.target.checked)}
          required
          aria-required="true"
          className="mt-0.5 h-5 w-5 shrink-0 accent-primary"
        />
        I agree to be contacted by IndiGo Manpower Promoters regarding my inquiry.
      </label>

      {notice && status !== "idle" && status !== "loading" ? (
        <ContactFormNotice message={notice} status={status} />
      ) : null}

      <Button
        type="button"
        icon={status === "loading" ? Loader2 : Send}
        disabled={status === "loading"}
        onClick={submitInquiry}
        size="lg"
        className="mt-6 w-full"
      >
        {status === "loading" ? "Sending..." : "Send Message"}
      </Button>
    </div>
  );
}
