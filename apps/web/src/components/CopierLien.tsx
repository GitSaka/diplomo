"use client";

import { useState } from "react";

export default function CopierLien({ code }: { code: string }) {
  const [copie, setCopie] = useState(false);

  async function copier() {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/verifier/${code}`);
      setCopie(true);
      setTimeout(() => setCopie(false), 2000);
    } catch {
      // le navigateur a refusé l'accès au presse-papiers
    }
  }

  return (
    <button
      type="button"
      onClick={copier}
      className="inline-flex min-h-11 items-center  justify-center rounded-full border border-gray-300 px-[18px] text-sm font-semibold hover:bg-gray-50"
    >
      {copie ? "Lien copié ✓" : "Copier le lien de vérification"}
    </button>
  );
}