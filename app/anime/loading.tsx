export default function LoadingAnime() {
  return (
    <main className="min-h-screen bg-gray-950 px-6 py-10">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-gray-800 h-75 rounded-xl" />
            <div className="bg-gray-800 mt-4 h-4 rounded" />
            <div className="bg-gray-800 mt-2 h-4 rounded w-1/2" />
          </div>
        ))}
      </div>
    </main>
  );
}
