import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-page px-4 py-16 text-center sm:px-6">
      <h1 className="text-2xl font-bold">Página não encontrada</h1>
      <p className="mt-2 text-muted">O endereço acessado não existe.</p>
      <Link href="/students" className={buttonVariants({ className: "mt-6" })}>
        Ir para a lista de estudantes
      </Link>
    </main>
  );
}
