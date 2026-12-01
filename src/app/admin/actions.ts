"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { insertFruit, removeFruit, updateFruit } from "@/lib/admin-fruits";
import { requireAdmin } from "@/lib/auth";
import { parseFruitForm, type FruitFormState } from "@/lib/fruit-input";
import { createClient } from "@/lib/supabase/server";

// Server Actions are public POST endpoints: every one re-checks the session
// itself (requireAdmin) and never trusts that the UI hid the button.

export type LoginState = { message?: string; email?: string };
export type DeleteState = { message?: string };

// One message for every failure, so it can't be used to probe which accounts exist.
const LOGIN_DENIED = "Access denied. Доступ закрыт.";

export async function loginAction(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) {
    return { message: "Enter email and password.", email };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { message: LOGIN_DENIED, email };

  // A valid account that is not in `admins` gets no session at all.
  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (isAdmin !== true) {
    await supabase.auth.signOut();
    return { message: LOGIN_DENIED, email };
  }

  redirect("/admin");
}

export async function logoutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function createFruitAction(
  _prev: FruitFormState,
  formData: FormData,
): Promise<FruitFormState> {
  await requireAdmin();

  const parsed = parseFruitForm(formData);
  if (!parsed.ok) {
    return {
      message: "Fix the marked fields.",
      errors: parsed.errors,
      values: parsed.values,
    };
  }

  try {
    await insertFruit(parsed.data);
  } catch (error) {
    return {
      message: error instanceof Error ? error.message : "Could not add fruit.",
      values: {
        ...parsed.data,
        price: (parsed.data.priceCents / 100).toFixed(2),
        season: parsed.data.season ?? "",
      },
    };
  }

  updateTag("fruits");
  redirect("/admin");
}

/** Bound to the fruit's id in the edit page: `updateFruitAction.bind(null, id)`. */
export async function updateFruitAction(
  id: string,
  _prev: FruitFormState,
  formData: FormData,
): Promise<FruitFormState> {
  await requireAdmin();

  const parsed = parseFruitForm(formData);
  if (!parsed.ok) {
    return {
      message: "Fix the marked fields.",
      errors: parsed.errors,
      values: parsed.values,
    };
  }

  try {
    await updateFruit(id, parsed.data);
  } catch (error) {
    return {
      message: error instanceof Error ? error.message : "Could not save fruit.",
      values: {
        ...parsed.data,
        price: (parsed.data.priceCents / 100).toFixed(2),
        season: parsed.data.season ?? "",
      },
    };
  }

  updateTag("fruits");
  redirect("/admin");
}

export async function deleteFruitAction(
  _prev: DeleteState,
  formData: FormData,
): Promise<DeleteState> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  try {
    await removeFruit(id);
  } catch (error) {
    return {
      message: error instanceof Error ? error.message : "Could not delete fruit.",
    };
  }

  updateTag("fruits");
  return {};
}
