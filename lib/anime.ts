import { Anime } from '@/types/anime';

interface GetAnimeParams {
  page: number;
  q: string;
}

export async function getAnimeList({ page, q }: GetAnimeParams): Promise<Anime[]> {
  const url = new URL('https://api.jikan.moe/v4/anime');
  url.searchParams.set('page', String(page));
  if (q) url.searchParams.set('q', q);

  const res = await fetch(url.toString(), {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch anime list');
  }

  const json = await res.json();
  return json.data;
}

export async function getAnimeDetail(id: string) {
  const res = await fetch(`https://api.jikan.moe/v4/anime/${id}`, {
    next: { revalidate: 60 },
  })

  console.log("DETAIL FETCH STATUS:", res.status, "ID:", id)

  if (!res.ok) {
    throw new Error(`Fetch failed: ${res.status}`)
  }

  const json = await res.json()
  return json.data
}


