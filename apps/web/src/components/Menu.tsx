"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const principal = [
  { href: "/", label: "Accueil" },
  { href: "/explorer", label: "Explorer" },
  { href: "/bibliotheque", label: "Ma bibliothèque" },
  { href: "/examens", label: "Mes examens" },
  { href: "/attestations", label: "Mes attestations" },
];

const categories = [
  "Informatique",
  "Business et marketing",
  "Bureautique",
  "Langues",
  "Développement personnel",
];

const base = "flex min-h-11 items-center rounded-xl px-3.5 text-sm font-medium";

export function LiensMenu({ onNavigate }: { onNavigate?: () => void }) {
  const chemin = usePathname();

  return (
    <nav aria-label="Menu principal" className="flex flex-col gap-0.5">
      {principal.map(({ href, label }) => {
        const actif = href === "/" ? chemin === "/" : chemin.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={`${base} ${actif ? "bg-brand-soft text-brand" : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"}`}
          >
            {label}
          </Link>
        );
      })}

      <p className="px-3.5 pt-4 pb-1.5 text-xs font-semibold tracking-wider text-gray-500 uppercase">
        Catégories
      </p>

      {categories.map((c) => (
        <Link
          key={c}
          href={`/explorer?categorie=${encodeURIComponent(c)}`}
          onClick={onNavigate}
          className={`${base} text-gray-700 hover:bg-gray-100 hover:text-gray-900`}
        >
          {c}
        </Link>
      ))}
    </nav>
  );
}

export default function Menu() {
  return (
    <aside className="sticky top-[69px] hidden max-h-[calc(100vh-69px)] w-60 flex-none self-start overflow-y-auto md:block">
      <LiensMenu />
    </aside>
  );
}