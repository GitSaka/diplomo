import Link from "next/link";
import { Suspense } from "react";
import StudioNav from "./StudioNav";
import StudioProfil from "./StudioProfil";

export default function StudioCoquille({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="flex flex-col gap-3 bg-brand-dark px-4 py-4 md:sticky md:top-0 md:h-screen md:w-[260px] md:flex-none md:gap-2 md:self-start md:overflow-y-auto md:px-3.5 md:py-5">
        <div className="flex items-center justify-between">
          <Link href="/" className="font-display text-xl font-bold text-white">
            Diplomo Studio
          </Link>
          <Link href="/" className="text-xs font-semibold text-[#9cc5ba] md:hidden">
            Voir le site
          </Link>
        </div>
        <div className="hidden md:block">
          <Suspense fallback={<div className="h-[62px]" />}>
            <StudioProfil />
          </Suspense>
        </div>
        <StudioNav />
      </aside>

      <main className="flex min-w-0 flex-1 flex-col gap-6 px-4 pt-6 pb-24 md:p-7">
        {children}
      </main>
    </div>
  );
}