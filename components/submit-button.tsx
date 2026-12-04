"use client";

import { useFormStatus } from "react-dom";
import { Button } from "./button";

// Désactive le bouton pendant l'envoi pour éviter les doubles soumissions
// (double clic, ou second clic pendant que le serveur répond).
export function SubmitButton({
  children,
  pendingLabel = "Envoi en cours…",
}: {
  children: React.ReactNode;
  pendingLabel?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="disabled:opacity-60">
      {pending ? pendingLabel : children}
    </Button>
  );
}
