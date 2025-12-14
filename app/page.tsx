import Link from 'next/link';

// Data diimport langsung, ini adalah Static Data Fetching (SSG)
// Karena ini adalah server component, data diambil pada build time
// import recipes from '../data/recipes.json';

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-950 text-white">
      <h1 className="text-4xl font-bold mb-4">Anime App</h1>
      <p className="text-gray-400 mb-6">Fetch data anime</p>
      <Link href='/anime' className="px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 transition-all">
        Lihat daftar anime
      </Link>
    </main>
  );
}
