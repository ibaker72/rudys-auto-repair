"use client";

import { useActionState } from "react";
import { cn } from "@/lib/utils";
import { submitBooking } from "@/app/actions/booking";

interface ContactFormProps {
  serviceOptions: { value: string; label: string }[];
}

const inputClasses =
  "w-full rounded-lg border border-[#E8E4DE] bg-white px-4 py-2.5 text-sm text-[#1C1C1E] placeholder:text-zinc-400 transition-colors focus:border-[#FF6B35] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/20";

const labelClasses = "block text-sm font-medium text-[#1C1C1E]";

export function ContactForm({ serviceOptions }: ContactFormProps) {
  const [state, formAction, isPending] = useActionState(submitBooking, {
    success: false,
    message: "",
  });

  if (state.success && state.message) {
    return (
      <div className="mt-6 rounded-lg border border-green-200 bg-green-50 p-6 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
          <svg
            className="h-6 w-6 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 12.75l6 6 9-13.5"
            />
          </svg>
        </div>
        <p className="mt-4 text-lg font-semibold text-green-800">
          Request Received!
        </p>
        <p className="mt-2 text-sm text-green-700">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="mt-6 space-y-5">
      {/* Honeypot — hidden from real users */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {state.message && !state.success && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {state.message}
        </div>
      )}

      {/* Name */}
      <div>
        <label htmlFor="name" className={labelClasses}>
          Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className={cn(
            inputClasses,
            state.errors?.name && "border-red-400 focus:border-red-400 focus:ring-red-400/20"
          )}
          placeholder="Your full name"
        />
        {state.errors?.name && (
          <p className="mt-1 text-xs text-red-600">{state.errors.name}</p>
        )}
      </div>

      {/* Phone & Email */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className={labelClasses}>
            Phone *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            className={cn(
              inputClasses,
              state.errors?.phone && "border-red-400 focus:border-red-400 focus:ring-red-400/20"
            )}
            placeholder="(713) 555-0000"
          />
          {state.errors?.phone && (
            <p className="mt-1 text-xs text-red-600">{state.errors.phone}</p>
          )}
        </div>
        <div>
          <label htmlFor="email" className={labelClasses}>
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className={cn(
              inputClasses,
              state.errors?.email && "border-red-400 focus:border-red-400 focus:ring-red-400/20"
            )}
            placeholder="you@email.com"
          />
          {state.errors?.email && (
            <p className="mt-1 text-xs text-red-600">{state.errors.email}</p>
          )}
        </div>
      </div>

      {/* Vehicle */}
      <div>
        <label htmlFor="vehicle" className={labelClasses}>
          Vehicle (Year / Make / Model)
        </label>
        <input
          type="text"
          id="vehicle"
          name="vehicle"
          className={inputClasses}
          placeholder="e.g. 2020 Honda Civic"
        />
      </div>

      {/* Service Needed & Preferred Date */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="service" className={labelClasses}>
            Service Needed
          </label>
          <select id="service" name="service" className={inputClasses}>
            <option value="">Select a service</option>
            {serviceOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="preferredDate" className={labelClasses}>
            Preferred Date
          </label>
          <input
            type="date"
            id="preferredDate"
            name="preferredDate"
            className={inputClasses}
          />
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className={labelClasses}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className={cn(inputClasses, "resize-y")}
          placeholder="Describe the issue or what service you need..."
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isPending}
        className={cn(
          "btn-primary w-full",
          isPending && "opacity-70 cursor-not-allowed"
        )}
      >
        {isPending ? "Submitting..." : "Request Appointment"}
      </button>
    </form>
  );
}
