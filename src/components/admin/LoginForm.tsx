"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "@/app/admin/actions";
import { ErrorText, Field, SubmitButton, inputClass } from "@/components/admin/controls";

const initialState: LoginState = {};

export function LoginForm() {
  const [state, formAction] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <Field id="email" label="Email">
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          defaultValue={state.email}
          className={inputClass}
        />
      </Field>
      <Field id="password" label="Password / Пароль">
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={inputClass}
        />
      </Field>

      <p role="alert" aria-live="assertive" className="min-h-6">
        <ErrorText>{state.message}</ErrorText>
      </p>

      <SubmitButton pendingLabel="Checking…">Enter / Войти</SubmitButton>
    </form>
  );
}
