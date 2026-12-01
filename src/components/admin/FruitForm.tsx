"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
  ErrorText,
  Field,
  SubmitButton,
  inputClass,
  quietButtonClass,
} from "@/components/admin/controls";
import type { FruitFormState, FruitFormValues } from "@/lib/fruit-input";
import type { Fruit } from "@/types/fruit";

type FruitAction = (
  prev: FruitFormState,
  formData: FormData,
) => Promise<FruitFormState>;

const EMPTY: FruitFormValues = {
  name: "",
  description: "",
  origin: "",
  price: "",
  unit: "each",
  inStock: true,
  season: "",
};

function valuesFor(fruit?: Fruit): FruitFormValues {
  if (!fruit) return EMPTY;
  return {
    name: fruit.name,
    description: fruit.description,
    origin: fruit.origin,
    price: (fruit.priceCents / 100).toFixed(2),
    unit: fruit.unit,
    inStock: fruit.inStock,
    season: fruit.season ?? "",
  };
}

export function FruitForm({
  action,
  fruit,
  submitLabel,
}: {
  action: FruitAction;
  /** Present when editing; omitted when adding. */
  fruit?: Fruit;
  submitLabel: string;
}) {
  const [state, formAction] = useActionState<FruitFormState, FormData>(action, {});
  // After a failed submit, re-fill from what was typed (React resets the form).
  const values = state.values ?? valuesFor(fruit);
  const errors = state.errors ?? {};
  const describedBy = (field: string, hasError: boolean) =>
    hasError ? `${field}-error` : undefined;

  return (
    <form action={formAction} className="max-w-2xl space-y-5" noValidate>
      <Field id="name" label="Name / Название" error={errors.name}>
        <input
          id="name"
          name="name"
          type="text"
          required
          maxLength={80}
          defaultValue={values.name}
          aria-invalid={!!errors.name}
          aria-describedby={describedBy("name", !!errors.name)}
          className={inputClass}
        />
      </Field>

      <Field id="origin" label="Origin / Происхождение" error={errors.origin}>
        <input
          id="origin"
          name="origin"
          type="text"
          required
          maxLength={80}
          defaultValue={values.origin}
          aria-invalid={!!errors.origin}
          aria-describedby={describedBy("origin", !!errors.origin)}
          className={inputClass}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="price"
          label="Price, USD / Цена"
          hint="e.g. 8.99"
          error={errors.price}
        >
          <input
            id="price"
            name="price"
            type="text"
            inputMode="decimal"
            required
            defaultValue={values.price}
            aria-invalid={!!errors.price}
            aria-describedby={describedBy("price", !!errors.price)}
            className={inputClass}
          />
        </Field>

        <Field id="unit" label="Sold by / Единица" error={errors.unit}>
          <select
            id="unit"
            name="unit"
            defaultValue={values.unit}
            aria-invalid={!!errors.unit}
            aria-describedby={describedBy("unit", !!errors.unit)}
            className={inputClass}
          >
            <option value="each">Each</option>
            <option value="lb">Per lb</option>
          </select>
        </Field>
      </div>

      <Field
        id="season"
        label="Season / Сезон (optional)"
        error={errors.season}
      >
        <input
          id="season"
          name="season"
          type="text"
          maxLength={80}
          defaultValue={values.season}
          aria-invalid={!!errors.season}
          aria-describedby={describedBy("season", !!errors.season)}
          className={inputClass}
        />
      </Field>

      <Field
        id="description"
        label="Description / Описание"
        error={errors.description}
      >
        <textarea
          id="description"
          name="description"
          rows={5}
          maxLength={1000}
          defaultValue={values.description}
          aria-invalid={!!errors.description}
          aria-describedby={describedBy("description", !!errors.description)}
          className={inputClass}
        />
      </Field>

      <label className="flex items-center gap-3 text-sm font-bold tracking-widest uppercase">
        <input
          type="checkbox"
          name="inStock"
          defaultChecked={values.inStock}
          className="size-6 accent-soot"
        />
        In stock / В наличии
      </label>

      <p role="alert" aria-live="assertive" className="min-h-6">
        <ErrorText>{state.message}</ErrorText>
      </p>

      <div className="flex flex-wrap gap-4">
        <SubmitButton pendingLabel="Saving…">{submitLabel}</SubmitButton>
        <Link href="/admin" className={quietButtonClass}>
          Cancel / Отмена
        </Link>
      </div>
    </form>
  );
}
