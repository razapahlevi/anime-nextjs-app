'use client';

import { useRouter, useSearchParams } from 'next/navigation';

interface Props {
  page: number;
}

export default function Pagination({ page }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const q = searchParams.get('q') ?? '';

  function goTo(nextPage: number) {
    router.push(`/anime?page=${nextPage}&q=${encodeURIComponent(q)}`);
  }

  return (
    <div className="flex justify-center gap-4 mt-10">
      <button onClick={() => goTo(page - 1)} disabled={page <= 1} className="px-4 py-2 bg-gray-800 rounded disabled:opacity-50">
        Prev
      </button>

      <span className="px-4 py-2">Page {page}</span>

      <button onClick={() => goTo(page + 1)} className="px-4 py-2 bg-gray-800 rounded">
        Next
      </button>
    </div>
  );
}
