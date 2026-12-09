import Link from "next/link";
import FormulaireAuth from "./FormulaireAuth";

export default function PageConnexion() {
  return (
    <div className="flex min-h-screen flex-wrap">
      <section className="flex flex-[1_1_420px] flex-col justify-between gap-10 bg-brand-dark p-8 text-white md:p-12">
        <Link href="/" className="flex items-center gap-2.5 text-white">
          <span className="flex size-9 items-center justify-center rounded-[10px] bg-accent">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#3b2200" aria-hidden="true">
              <path d="M7 4v16l13-8z" />
            </svg>
          </span>
          <span className="font-display text-[21px] font-bold">Diplomo</span>
        </Link>

        <div className="flex max-w-[460px] flex-col gap-4">
          <h2 className="text-[38px] leading-[1.15] font-bold">
            Ta progression te suit partout, sur le web et sur ton téléphone.
          </h2>
          <p className="text-base leading-relaxed text-[#cfe7e0]">
            Un seul compte pour tes formations, tes examens et tes attestations.
          </p>
        </div>

        <p className="text-[13px] text-[#9cc5ba]">
          Paiements sécurisés par FedaPay · Mobile Money et carte
        </p>
      </section>

      <main className="flex flex-[1_1_420px] items-center justify-center px-6 py-12">
        <FormulaireAuth />
      </main>
    </div>
  );
}