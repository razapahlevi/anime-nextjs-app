import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAnimeDetail } from '@/lib/anime';

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function AnimeDetailPage({ params }: PageProps) {
  // 🔹 WAJIB: unwrap params (Next.js terbaru)
  const { id } = await params;

  const numericId = Number(id);

  // 🔹 Validasi ID
  if (!Number.isInteger(numericId) || numericId <= 0) {
    notFound();
  }

  // 🔹 Fetch detail anime
  let anime;
  try {
    anime = await getAnimeDetail(String(numericId));
  } catch (error) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white px-6 py-10">
      {/* Back */}
      <Link href="/anime" className="inline-block mb-6 text-indigo-400 hover:underline">
        ← Back to list
      </Link>

      <div className="grid gap-8 md:grid-cols-3">
        {/* Poster */}
        <div className="relative w-full max-w-sm mx-auto md:mx-0">
          <Image src={anime.images.jpg.image_url} alt={anime.title} width={400} height={600} className="rounded-xl object-cover" priority />
        </div>

        {/* Detail */}
        <div className="md:col-span-2">
          <h1 className="text-3xl font-bold mb-4">{anime.title}</h1>

          <p className="text-yellow-400 mb-4">⭐ {anime.score ?? 'N/A'}</p>

          <p className="text-gray-300 leading-relaxed">{anime.synopsis ?? 'No synopsis available.'}</p>
        </div>
      </div>
    </main>
  );
}
