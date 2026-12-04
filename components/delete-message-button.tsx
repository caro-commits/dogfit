"use client";

import { useFormStatus } from "react-dom";

export function DeleteMessageButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      onClick={(e) => {
        if (!window.confirm("Supprimer définitivement ce message ?")) {
          e.preventDefault();
        }
      }}
      className="rounded-full border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 hover:border-red-400 hover:bg-red-50 disabled:opacity-60"
    >
      {pending ? "Suppression…" : "Supprimer"}
    </button>
  );
}
