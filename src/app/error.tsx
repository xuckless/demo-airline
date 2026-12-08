"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-sm font-semibold tracking-widest text-gold-500 uppercase">Delayed</p>
      <h1 className="mt-2 text-3xl font-semibold text-navy-900">We hit some turbulence</h1>
      <p className="mt-2 text-slate-500">Something went wrong on our side. Please try again in a moment.</p>
      <div className="mt-6 flex justify-center gap-3">
        <button type="button" onClick={() => retry()} className="rounded-lg bg-navy-900 px-4 py-2 text-white">
          Try again
        </button>
        <Link href="/" className="rounded-lg border px-4 py-2 text-navy-900">Back to home</Link>
      </div>
      {error.digest && <p className="mt-6 font-mono text-xs text-slate-400">Ref: {error.digest}</p>}
    </div>
  );
}
