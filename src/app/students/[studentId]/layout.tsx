import Link from "next/link";

export default function StudentDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Link href="/students" className="mb-6 inline-block underline">
        ← Voltar
      </Link>
      {children}
    </>
  );
}
