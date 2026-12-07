import Link from "next/link";
import type { Formation } from "@/data/exemples";

export default function CarteFormation({ f }: { f: Formation }) {
  return (
    <Link href={`/formation/${f.slug}`} className="flex flex-col gap-2.5 text-gray-900">
      <div
        className="relative flex aspect-video items-end overflow-hidden rounded-[14px] p-3.5"
        style={{ background: f.couleur }}
      >
        <span className="max-w-[80%] font-display text-[19px] leading-tight font-bold text-white">
          {f.court}
        </span>
        <span className="absolute right-2.5 bottom-2.5 rounded-md bg-black/75 px-[7px] py-[3px] text-xs font-semibold text-white">
          {f.duree}
        </span>
        <span
          className={`absolute top-2.5 left-2.5 rounded-full px-[9px] py-1 text-xs font-bold ${
            f.gratuit ? "bg-accent text-[#3b2200]" : "bg-white text-gray-900"
          }`}
        >
          {f.prix}
        </span>
      </div>
      <div className="flex gap-2.5">
        <span className="flex size-9 flex-none items-center justify-center rounded-full bg-brand-soft text-[13px] font-bold text-brand">
          {f.initiales}
        </span>
        <div className="flex min-w-0 flex-col gap-[3px]">
          <p className="text-[15px] leading-snug font-semibold">{f.titre}</p>
          <p className="text-[13px] text-gray-600">{f.formateur}</p>
          <p className="text-[13px] text-gray-600">
            {f.apprenants} · {f.niveau}
          </p>
        </div>
      </div>
    </Link>
  );
}