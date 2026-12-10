import Link from "next/link";
import MenuMobile from "./MenuMobile";
import { Suspense } from "react";
import ZoneUtilisateur from "./ZoneUtilisateur";

export default function Entete() {
  return (
   <header className="sticky top-0 z-30 flex flex-wrap items-center gap-4 border-b border-gray-200 bg-white px-4 py-3 md:px-6">
      <MenuMobile />
      <Link href="/" className="flex items-center gap-2.5 text-gray-900">
        <span className="flex size-9 items-center justify-center rounded-[10px] bg-brand">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
            <path d="M7 4v16l13-8z" />
          </svg>
        </span>
        <span className="font-display text-[21px] font-bold">Diplomo</span>
      </Link>

      <form role="search" className="order-last mx-auto flex w-full max-w-2xl min-w-0 md:order-none md:w-auto md:flex-[1_1_320px]">
        <label htmlFor="q" className="sr-only">Rechercher</label>
        <input
          id="q"
          name="q"
          placeholder="Rechercher une formation, un formateur…"
          className="h-11 min-w-0 flex-1 rounded-l-full border border-gray-300 px-[18px] text-sm outline-none focus:border-brand"
        />
        <button
          type="submit"
          aria-label="Rechercher"
          className="flex h-11 items-center rounded-r-full border border-l-0 border-gray-300 bg-gray-50 px-4 hover:bg-gray-100"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
        </button>
      </form>

      <div className="ml-auto flex items-center gap-2">
        <Link
          href="/studio"
          className="hidden sm:inline-flex min-h-11 items-center rounded-full border border-gray-300 px-[18px] text-sm font-semibold hover:bg-gray-50"
        >
          Devenir formateur
        </Link>
                <Suspense fallback={<span className="block h-11 w-28" />}>
          <ZoneUtilisateur />
        </Suspense>
      </div>
    </header>
  );
}