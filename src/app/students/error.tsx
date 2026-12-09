"use client";

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-800">
      <p className="font-semibold">Erro ao carregar estudantes</p>
      <p className="mt-1 text-sm">{error.message}</p>
      <button onClick={() => unstable_retry()} className="mt-4 underline">
        Tentar novamente
      </button>
    </div>
  );
}
