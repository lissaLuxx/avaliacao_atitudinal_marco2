"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-card border border-danger bg-danger-soft p-6 text-danger"
    >
      <p className="font-semibold">Erro ao carregar estudantes</p>
      <p className="mt-1 text-sm">{error.message}</p>
      <Button className="mt-4" variant="secondary" onClick={() => unstable_retry()}>
        Tentar novamente
      </Button>
    </div>
  );
}
