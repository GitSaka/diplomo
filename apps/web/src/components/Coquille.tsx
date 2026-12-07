import Entete from "./Entete";
import Menu from "./Menu";

export default function Coquille({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      <Entete />
      <div className="flex gap-6 px-4 pt-5 pb-12 md:px-6">
        <Menu />
        <main className="flex min-w-0 flex-1 flex-col gap-8">{children}</main>
      </div>
    </div>
  );
}