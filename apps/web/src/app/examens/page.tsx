import Link from "next/link";
import Coquille from "@/components/Coquille";
import ReservationCreneaux from "@/components/ReservationCreneaux";
import { historiqueExamens } from "@/data/exemples";

export default function PageExamens() {
  return (
    <Coquille>
      <h1 className="text-[30px] font-bold">Mes examens</h1>

      <section className="flex flex-wrap items-center gap-4 rounded-[18px] border-2 border-brand bg-[#f2faf7] p-5">
        <div className="flex flex-[1_1_320px] flex-col gap-1.5">
          <p className="text-[13px] font-bold text-brand">Examen à venir · dans 4 jours</p>
          <h2 className="text-xl font-semibold">Anglais professionnel pour débutants</h2>
          <p className="text-sm text-gray-600">
            Avec Grace Mensah · lundi 14 décembre, 15 h 00 – 15 h 20 · rendez-vous en visio
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="inline-flex min-h-11 items-center rounded-full border border-gray-300 bg-white px-[18px] text-sm font-semibold hover:bg-gray-50"
          >
            Reprogrammer
          </button>
          <Link
            href="/examens/rendez-vous"
            className="inline-flex min-h-11 items-center rounded-full border border-brand bg-brand px-[18px] text-sm font-semibold text-white hover:bg-brand-dark"
          >
            Voir le rendez-vous
          </Link>
        </div>
      </section>

      <section className="flex flex-col gap-4 rounded-[18px] border border-gray-200 p-6">
        <div className="flex flex-col gap-1">
          <p className="text-[13px] font-bold text-[#b54708]">Prête pour l’examen</p>
          <h2 className="text-xl font-semibold">
            Design graphique avec Canva · réserve ton créneau
          </h2>
          <p className="text-sm text-gray-600">
            Créneaux proposés par Ines Houngbo · durée 20 min · heure de Cotonou. Vous
            vous retrouvez ensuite par appel (WhatsApp, Meet…), selon ce que le
            formateur indique.
          </p>
        </div>
        <ReservationCreneaux />
      </section>

      <section className="flex flex-col gap-2.5">
        <h2 className="text-lg font-semibold">Historique</h2>
        {historiqueExamens.map((h) => (
          <div
            key={h.titre}
            className="flex flex-wrap justify-between gap-2.5 rounded-[14px] border border-gray-200 px-[18px] py-4 text-sm"
          >
            <span>
              <strong>{h.titre}</strong> · {h.date}
            </span>
            <span className={`font-bold ${h.admis ? "text-[#05603a]" : "text-[#b42318]"}`}>
              {h.resultat}
            </span>
          </div>
        ))}
      </section>
    </Coquille>
  );
}