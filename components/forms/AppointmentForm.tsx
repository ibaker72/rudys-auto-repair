"use client";

import { useFormState, useFormStatus } from "react-dom";
import { submitAppointment, type AppointmentState } from "@/app/(public)/appointment/actions";
import { RUDYS } from "@/lib/business/rudys";
import { Icon } from "@/components/ui/Icon";

const initial: AppointmentState = { ok: false };

function Field({
  label,
  name,
  error,
  required,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="label">
        {label} {required && <span className="text-brand-red">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-xs font-medium text-brand-red">{error}</p>}
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-red px-7 py-4 text-base font-semibold text-white shadow-cta transition hover:bg-red-700 disabled:opacity-60"
    >
      {pending ? "Sending…" : "Request My Appointment"}
      {!pending && <Icon name="arrow-right" className="h-5 w-5" />}
    </button>
  );
}

export function AppointmentForm({ defaultService }: { defaultService?: string }) {
  const [state, formAction] = useFormState(submitAppointment, initial);
  const e = state.errors ?? {};

  return (
    <form action={formAction} className="space-y-8">
      {state.message && !state.ok && (
        <div className="flex items-start gap-2 rounded-xl border border-brand-red/30 bg-brand-red/5 p-4 text-sm text-brand-red">
          <Icon name="alert-triangle" className="mt-0.5 h-4 w-4 shrink-0" />
          {state.message}
        </div>
      )}

      {/* Honeypot */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      {/* Contact */}
      <fieldset className="space-y-4">
        <legend className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink-500">
          <Icon name="users" className="h-4 w-4 text-brand-red" /> Your Information
        </legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="First Name" name="firstName" error={e.firstName} required>
            <input id="firstName" name="firstName" className="input" autoComplete="given-name" />
          </Field>
          <Field label="Last Name" name="lastName" error={e.lastName} required>
            <input id="lastName" name="lastName" className="input" autoComplete="family-name" />
          </Field>
          <Field label="Phone" name="phone" error={e.phone} required>
            <input id="phone" name="phone" type="tel" className="input" autoComplete="tel" placeholder="(973) 555-0142" />
          </Field>
          <Field label="Email" name="email" error={e.email}>
            <input id="email" name="email" type="email" className="input" autoComplete="email" placeholder="you@example.com" />
          </Field>
        </div>
      </fieldset>

      {/* Vehicle */}
      <fieldset className="space-y-4">
        <legend className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink-500">
          <Icon name="car" className="h-4 w-4 text-brand-red" /> Your Vehicle
        </legend>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Year" name="vehicleYear" error={e.vehicleYear}>
            <input id="vehicleYear" name="vehicleYear" type="number" className="input" placeholder="2018" />
          </Field>
          <Field label="Make" name="vehicleMake">
            <input id="vehicleMake" name="vehicleMake" className="input" placeholder="Honda" />
          </Field>
          <Field label="Model" name="vehicleModel">
            <input id="vehicleModel" name="vehicleModel" className="input" placeholder="CR-V" />
          </Field>
          <Field label="Mileage" name="mileage" error={e.mileage}>
            <input id="mileage" name="mileage" type="number" className="input" placeholder="78000" />
          </Field>
        </div>
      </fieldset>

      {/* Service */}
      <fieldset className="space-y-4">
        <legend className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink-500">
          <Icon name="wrench" className="h-4 w-4 text-brand-red" /> What You Need
        </legend>
        <Field label="Service Needed" name="serviceSlug">
          <select id="serviceSlug" name="serviceSlug" className="input" defaultValue={defaultService ?? ""}>
            <option value="">Select a service (optional)</option>
            {RUDYS.services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Describe the issue" name="issueDescription" error={e.issueDescription}>
          <textarea
            id="issueDescription"
            name="issueDescription"
            rows={4}
            className="input resize-none"
            placeholder="Tell us what's going on — sounds, warning lights, when it happens, etc."
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Preferred Date" name="preferredDate">
            <input id="preferredDate" name="preferredDate" type="date" className="input" />
          </Field>
          <Field label="Preferred Time" name="preferredTime">
            <select id="preferredTime" name="preferredTime" className="input" defaultValue="">
              <option value="">Any time</option>
              <option>Morning</option>
              <option>Afternoon</option>
            </select>
          </Field>
          <Field label="Is it drivable?" name="drivable">
            <select id="drivable" name="drivable" className="input" defaultValue="">
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </Field>
          <Field label="Need towing?" name="needsTowing">
            <select id="needsTowing" name="needsTowing" className="input" defaultValue="">
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </Field>
        </div>
      </fieldset>

      {/* Photos note */}
      <fieldset className="space-y-3">
        <legend className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink-500">
          <Icon name="image-plus" className="h-4 w-4 text-brand-red" /> Photos / Video (optional)
        </legend>
        <div className="rounded-xl border border-dashed border-ink-300 bg-ink-50 p-5 text-sm text-ink-500">
          Have a photo or video of the issue? You can text it to us at{" "}
          <a href={`sms:+1${RUDYS.phoneRaw}`} className="font-semibold text-brand-red">
            {RUDYS.phone}
          </a>{" "}
          after submitting, or bring it when you drop off. (Secure in-form upload connects to your
          storage bucket once configured.)
        </div>
        <input id="photo" name="photo" type="file" accept="image/*,video/*" multiple className="block w-full text-sm text-ink-600 file:mr-4 file:rounded-lg file:border-0 file:bg-ink-900 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white" />
      </fieldset>

      {/* Consent */}
      <div>
        <label className="flex items-start gap-3 rounded-xl border border-ink-200 bg-white p-4 text-sm text-ink-600">
          <input type="checkbox" name="consent" value="on" className="mt-0.5 h-4 w-4 rounded border-ink-300 text-brand-red focus:ring-brand-red" />
          <span>
            I agree to be contacted by {RUDYS.name} by phone, text, or email about my request.
            Message and data rates may apply.
          </span>
        </label>
        {e.consent && <p className="mt-1 text-xs font-medium text-brand-red">{e.consent}</p>}
      </div>

      <input type="hidden" name="source" value="appointment_page" />
      <SubmitButton />
      <p className="text-center text-xs text-ink-400">
        Prefer to talk? Call us at{" "}
        <a href={`tel:+1${RUDYS.phoneRaw}`} className="font-semibold text-brand-red">
          {RUDYS.phone}
        </a>
      </p>
    </form>
  );
}
