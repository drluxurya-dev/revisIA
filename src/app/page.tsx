import Link from "next/link";

export default function Root() {
  return (
    <div className="min-h-dvh bg-slate-50 px-4 py-10 text-slate-950 dark:bg-slate-900 dark:text-slate-50">
      <div className="mx-auto flex max-w-md flex-col gap-5">
        <div className="rounded-3xl bg-white p-6 shadow-sm dark:bg-slate-950">
          <h1 className="text-2xl font-semibold tracking-tight">RevisIA</h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Micro-apprentissage quotidien assisté par IA.
          </p>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-sm dark:bg-slate-950">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Pour le MVP, démarre par l’espace “App”.
          </p>
          <Link
            href="/app"
            className="mt-4 inline-flex w-full items-center justify-center rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
          >
            Ouvrir l’application
          </Link>
          <div className="mt-3 flex gap-3">
            <Link
              href="/login"
              className="inline-flex flex-1 items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-50 dark:hover:bg-slate-900"
            >
              Connexion
            </Link>
            <Link
              href="/signup"
              className="inline-flex flex-1 items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-50 dark:hover:bg-slate-900"
            >
              Inscription
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
