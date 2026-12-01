"use client";

import { useActionState, useId, useRef, useState } from "react";
import { deleteFruitAction, type DeleteState } from "@/app/admin/actions";
import {
  ErrorText,
  SubmitButton,
  dangerButtonClass,
  quietButtonClass,
} from "@/components/admin/controls";

const initialState: DeleteState = {};

/**
 * "Delete" button that opens a confirmation modal. Uses the native <dialog>
 * element: it renders in the browser's top layer (so the table can't distort
 * it), traps focus, and closes on Escape.
 */
export function DeleteFruitButton({ id, name }: { id: string; name: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // Bumped on every open so the dialog body remounts with a clean state
  // (no stale error from a previous failed attempt).
  const [openCount, setOpenCount] = useState(0);
  const titleId = useId();

  function open() {
    setOpenCount((count) => count + 1);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        className={quietButtonClass + " px-3 py-1 text-sm"}
        aria-label={`Delete ${name}`}
        aria-haspopup="dialog"
      >
        Delete
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        // A click on the backdrop targets the <dialog> itself.
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-md border-4 border-soot bg-ash p-0 text-soot backdrop:bg-soot/75"
      >
        <DeleteDialogBody
          key={openCount}
          id={id}
          name={name}
          titleId={titleId}
          onCancel={close}
        />
      </dialog>
    </>
  );
}

function DeleteDialogBody({
  id,
  name,
  titleId,
  onCancel,
}: {
  id: string;
  name: string;
  titleId: string;
  onCancel: () => void;
}) {
  const [state, formAction] = useActionState(deleteFruitAction, initialState);

  return (
    <form action={formAction}>
      <input type="hidden" name="id" value={id} />

      <h2
        id={titleId}
        className="border-b-4 border-soot bg-soot px-5 py-3 font-display text-2xl tracking-widest text-ash uppercase"
      >
        Удалить? / Delete
      </h2>

      <div className="space-y-4 p-5">
        <p className="text-sm font-bold tracking-wider uppercase">
          Strike this entry from the inventory. Cannot be undone.
        </p>
        <p className="border-l-8 border-soot pl-4 font-display text-2xl uppercase wrap-break-word">
          {name}
        </p>

        <p role="alert" aria-live="assertive" className="min-h-6">
          <ErrorText>{state.message}</ErrorText>
        </p>

        <div className="flex flex-wrap gap-3">
          <SubmitButton pendingLabel="Deleting…" className={dangerButtonClass}>
            Confirm
          </SubmitButton>
          <button
            type="button"
            autoFocus
            onClick={onCancel}
            className={quietButtonClass}
          >
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
}
