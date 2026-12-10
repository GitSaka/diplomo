"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const complet = [
  { href: "/studio", label: "Tableau de bord" },
  { href: "/studio/formations", label: "Mes formations" },
  { href: "/studio/disponibilites", label: "Disponibilités" },
  { href: "/studio/examens", label: "Examens" },
  { href: "/studio/questions", label: "Questions" },
  { href: "/studio/revenus", label: "Revenus" },
  { href: "/chaine", label: "Voir ma chaîne" },
];

const barre = [
  { href: "/studio", label: "Accueil", d: "M3 11l9-8 9 8M5 10v10h14V10" },
  { href: "/studio/formations", label: "Formations", d: "M4 5h16v11H4zM8 20h8M12 16v4" },
  { href: "/studio/examens", label: "Examens", d: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" },
  { href: "/studio/questions", label: "Questions", d: "M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12z" },
];

const plus = [
  { href: "/studio/disponibilites", label: "Disponibilités" },
  { href: "/studio/revenus", label: "Revenus" },
  { href: "/chaine", label: "Voir ma chaîne" },
  { href: "/", label: "Voir le site" },
];

function Icone({ d }: { d: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default function StudioNav() {
  const chemin = usePathname();
  const [ouvert, setOuvert] = useState(false);

  const actif = (href: string) =>
    href === "/studio" ? chemin === "/studio" : chemin.startsWith(href);
  const plusActif = plus.some((l) => l.href !== "/" && actif(l.href));

  return (
    <>
      {/* Ordinateur : menu vertical à gauche */}
      <nav aria-label="Menu du studio" className="hidden flex-col gap-0.5 md:flex">
        {complet.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`flex min-h-11 items-center rounded-xl px-3.5 text-sm font-medium ${
              actif(l.href)
                ? "bg-[#134b40] text-white"
                : "text-[#cfe7e0] hover:bg-[#134b40]/70 hover:text-white"
            }`}
          >
            {l.label}
          </Link>
        ))}
      </nav>

      {/* Mobile : barre fixe en bas */}
      <div className="md:hidden">
        {ouvert && (
          <div className="fixed inset-0 z-50 flex flex-col justify-end">
            <button
              type="button"
              aria-label="Fermer"
              onClick={() => setOuvert(false)}
              className="flex-1 bg-black/40"
            />
            <div className="flex flex-col gap-0.5 rounded-t-3xl bg-white p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
              {plus.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOuvert(false)}
                  className="flex min-h-12 items-center rounded-xl px-4 text-[15px] font-medium text-gray-800 hover:bg-gray-100"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        )}

        <nav
          aria-label="Menu du studio"
          className="fixed inset-x-0 bottom-0 z-40 flex border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)]"
        >
          {barre.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[11px] font-semibold ${
                actif(l.href) ? "text-brand" : "text-gray-500"
              }`}
            >
              <Icone d={l.d} />
              {l.label}
            </Link>
          ))}
          <button
            type="button"
            aria-expanded={ouvert}
            onClick={() => setOuvert(true)}
            className={`flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[11px] font-semibold ${
              plusActif ? "text-brand" : "text-gray-500"
            }`}
          >
            <Icone d="M5 12h.01M12 12h.01M19 12h.01" />
            Plus
          </button>
        </nav>
      </div>
    </>
  );
}