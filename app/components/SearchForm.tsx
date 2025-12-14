'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import React, { useTransition } from 'react';

export default function SearchForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const q = searchParams.get('q') ?? '';

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const query = formData.get('q')?.toString().trim() ?? '';

    startTransition(() => {
      router.push(`/anime?q=${encodeURIComponent(query)}&page=1`);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8 flex gap-4">
      <input name="q" defaultValue={q} placeholder="Cari anime..." className="flex-1 px-4 py-2 rounded-lg bg-gray-900 border border-gray-700" />
      <button type="submit" disabled={isPending} className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50">
        {isPending ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
}
