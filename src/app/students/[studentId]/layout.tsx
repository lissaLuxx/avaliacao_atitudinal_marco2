import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function StudentDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Link
        href="/students"
        className={buttonVariants({ variant: "secondary", size: "sm", className: "mb-6" })}
      >
        ← Voltar
      </Link>
      {children}
    </>
  );
}
