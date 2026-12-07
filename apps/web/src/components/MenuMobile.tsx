"use client";

import { useState } from "react";
import { LiensMenu } from "./Menu";
import Link from "next/link";

export default function MenuMobile() {
  const [ouvert, setOuvert] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="Ouvrir le menu"
        onClick={() => setOuvert(true)}
        className="flex size-11 items-center justify-center rounded-full hover:bg-gray-100"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {ouvert && (
        <div className="fixed inset-0 z-50 flex">
          <div className="w-72 max-w-[85%] overflow-y-auto bg-white p-3 shadow-xl">
            <div className="mb-2 flex justify-end">
              <button
                type="button"
                aria-label="Fermer le menu"
                onClick={() => setOuvert(false)}
                className="flex size-11 items-center justify-center rounded-full hover:bg-gray-100"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
                       <LiensMenu onNavigate={() => setOuvert(false)} />
            <Link
              href="/studio"
              onClick={() => setOuvert(false)}
              className="mt-4 flex min-h-11 items-center justify-center rounded-full border border-gray-300 px-[18px] text-sm font-semibold hover:bg-gray-50"
            >
              Devenir formateur
            </Link>
          </div>
          <button
            type="button"
            aria-label="Fermer le menu"
            onClick={() => setOuvert(false)}
            className="flex-1 bg-black/40"
          />
        </div>
      )}
    </div>
  );
}