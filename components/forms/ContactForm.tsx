"use client";

import { useFormState, useFormStatus } from "react-dom";
import { submitContact, type ContactState } from "@/app/(public)/contact/actions";
import { Icon } from "@/components/ui/Icon";

const initial: ContactState = { ok: false };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red px-6 py-3 font-semibold text-white shadow-cta transition hover:bg-red-700 disabled:opacity-60"
    >
      {pending ? "Sending…" : "Send Message"}
      {!pending && <Icon name="send" className="h-4 w-4" />}
    </button>
  );
}

export function ContactForm() {
  const [state, formAction] = useFormState(submitContact, initial);
  const e = state.errors ?? {};

  if (state.ok) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-success/30 bg-success/5 p-8 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success">
          <Icon name="check" className="h-6 w-6" />
        </span>
        <p className="text-lg font-semibold text-ink-900">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      {state.message && (
        <div className="rounded-xl border border-brand-red/30 bg-brand-red/5 p-3 text-sm text-brand-red">
          {state.message}
        </div>
      )}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div>
        <label htmlFor="name" className="label">Name <span className="text-brand-red">*</span></label>
        <input id="name" name="name" className="input" autoComplete="name" />
        {e.name && <p className="mt-1 text-xs font-medium text-brand-red">{e.name}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="label">Email <span className="text-brand-red">*</span></label>
          <input id="email" name="email" type="email" className="input" autoComplete="email" />
          {e.email && <p className="mt-1 text-xs font-medium text-brand-red">{e.email}</p>}
        </div>
        <div>
          <label htmlFor="cphone" className="label">Phone</label>
          <input id="cphone" name="phone" type="tel" className="input" autoComplete="tel" />
          {e.phone && <p className="mt-1 text-xs font-medium text-brand-red">{e.phone}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="message" className="label">Message <span className="text-brand-red">*</span></label>
        <textarea id="message" name="message" rows={5} className="input resize-none" />
        {e.message && <p className="mt-1 text-xs font-medium text-brand-red">{e.message}</p>}
      </div>
      <SubmitButton />
    </form>
  );
}
