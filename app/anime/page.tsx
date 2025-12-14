import Image from 'next/image';
import Link from 'next/link';
import { getAnimeList } from '@/lib/anime';
import SearchForm from '@/app/components/SearchForm';
import Pagination from '@/app/components/Pagination';

interface PageProps {
  searchParams: Promise<{
    page?: string;
    q?: string;
  }>;
}

export default async function AnimePage({ searchParams }: PageProps) {
  // 🔹 WAJIB: unwrap searchParams (Next.js terbaru)
  const params = await searchParams;

  const page = Number(params.page) || 1;
  const q = params.q || '';

  // 🔹 Fetch data di server
  const animeList = await getAnimeList({
    page,
    q,
  });

  return (
    <main className="min-h-screen max-w-5xl mx-auto bg-gray-950 text-white px-6 py-10">
      {/* Title */}
      <h1 className="text-3xl font-bold mb-6">Daftar Anime</h1>

      {/* Search (Client Component) */}
      <SearchForm />

      {/* Anime Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {animeList.map((anime) => {
          // 🔴 DEBUG (boleh hapus setelah yakin)
          // console.log("MAL ID:", anime.mal_id)

          return (
            <Link key={anime.mal_id} href={`/anime/${anime.mal_id}`} className="group">
              <div
                className="bg-gray-900 rounded-xl overflow-hidden shadow 
                  transition-transform group-hover:scale-105
                  flex flex-col h-full"
              >
                {/* Image */}
                <div className="relative w-full h-75 shrink-0">
                  <Image src={anime.images.jpg.image_url} alt={anime.title} fill className="object-cover" sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw" />
                </div>

                {/* Content */}
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="text-sm font-semibold line-clamp-2 min-h-10">{anime.title}</h3>

                  <div className="mt-auto">
                    <p className="text-yellow-400 mt-2">⭐ {anime.score ?? 'N/A'}</p>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Pagination (Client Component) */}
      <Pagination page={page} />
    </main>
  );
}
