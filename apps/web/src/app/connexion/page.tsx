import { seConnecter, creerCompte } from "./actions";

const champ =
  "w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-emerald-700";
const bouton =
  "w-full rounded-lg bg-emerald-800 px-4 py-2 font-medium text-white hover:bg-emerald-900";

export default function PageConnexion() {
  return (
    <main className="mx-auto grid min-h-screen max-w-4xl gap-8 p-6 md:grid-cols-2 md:items-center">
      <section className="space-y-4 rounded-2xl border border-gray-200 p-6">
        <h1 className="text-2xl font-semibold">Se connecter</h1>
        <form action={seConnecter} className="space-y-3">
          <input name="email" type="email" placeholder="Email" required className={champ} />
          <input name="password" type="password" placeholder="Mot de passe" required className={champ} />
          <button type="submit" className={bouton}>Se connecter</button>
        </form>
      </section>

      <section className="space-y-4 rounded-2xl border border-gray-200 p-6">
        <h2 className="text-2xl font-semibold">Créer un compte</h2>
        <form action={creerCompte} className="space-y-3">
          <input name="nom" type="text" placeholder="Nom complet" required className={champ} />
          <input name="email" type="email" placeholder="Email" required className={champ} />
          <input name="password" type="password" placeholder="Mot de passe (6 caractères min.)" required minLength={6} className={champ} />
          <button type="submit" className={bouton}>Créer mon compte</button>
        </form>
      </section>
    </main>
  );
}