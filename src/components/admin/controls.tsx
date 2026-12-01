"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";

const focus =
  "focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-brick";

export const inputClass =
  "w-full border-4 border-soot bg-ash px-3 py-2 text-base text-soot " + focus;

const buttonBase =
  "inline-block border-4 px-5 py-2 text-center font-display text-lg tracking-widest uppercase disabled:cursor-wait disabled:opacity-60 " +
  focus;

export const buttonClass =
  buttonBase + " border-soot bg-soot text-ash hover:bg-ash hover:text-soot";
export const quietButtonClass =
  buttonBase + " border-soot bg-transparent text-soot hover:bg-soot hover:text-ash";
export const dangerButtonClass =
  buttonBase + " border-brick bg-brick text-ash hover:bg-ash hover:text-brick";

/**
 * Error text sits on an ash chip: brick on the concrete background is only
 * 2.8:1 (fails WCAG AA), brick on ash is 6.3:1.
 */
export function ErrorText({ children }: { children?: ReactNode }) {
  if (!children) return null;
  return (
    <span className="inline-block bg-ash px-2 py-0.5 text-sm font-bold tracking-wider text-brick uppercase">
      {children}
    </span>
  );
}

/** A labelled form control with an inline, screen-reader-announced error. */
export function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-sm font-bold tracking-widest uppercase">
        {label}
      </label>
      {children}
      {hint && <p className="text-xs tracking-wider uppercase">{hint}</p>}
      <p id={`${id}-error`} aria-live="polite" className="min-h-6">
        <ErrorText>{error}</ErrorText>
      </p>
    </div>
  );
}

/** Submit button that disables itself while its parent form's action runs. */
export function SubmitButton({
  children,
  pendingLabel = "Working…",
  className = buttonClass,
}: {
  children: ReactNode;
  pendingLabel?: string;
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={className}>
      {pending ? pendingLabel : children}
    </button>
  );
}
