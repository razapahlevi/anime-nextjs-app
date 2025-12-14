// app/resep/[slug]/page.tsx
// Pastikan file data/recipes.json juga diubah ke format TypeScript (misalnya recipes.ts)
// atau buatlah interface yang sesuai untuk datanya.

import recipes from '../../../data/recipes.json';
import CopyIngredientsButton from '../../components/client/CopyIngredientButton';
import Link from 'next/link';

// Definisikan tipe untuk struktur data resep
interface Recipe {
  slug: string;
  title: string;
  description: string;
  ingredients: string[];
  // Tambahkan properti lain jika ada (misalnya: steps: string[];)
}

// Definisikan tipe untuk props yang diterima oleh fungsi Server Component (Page)
interface RecipeDetailPageProps {
  params: {
    slug: string;
  };
}

// Fungsi untuk mencari data berdasarkan slug
// Tipe kembalian adalah Recipe atau undefined jika tidak ditemukan
function getRecipeBySlug(slug: string): Recipe | undefined {
  // Asumsi 'recipes' sudah di-cast atau didefinisikan sebagai Recipe[]
  return (recipes as Recipe[]).find((recipe) => recipe.slug === slug);
}

// Komponen Page menerima props 'params' dari Next.js
export default async function RecipeDetailPage({ params }: RecipeDetailPageProps) {
  // TANTANGAN 2: Mengambil parameter slug
  const { slug } = await params;

  const recipe = getRecipeBySlug(slug);

  if (!recipe) {
    // Penggunaan 'notFound()' dari next/navigation adalah cara yang lebih baik
    // daripada hanya mengembalikan pesan "Resep tidak ditemukan".
    // notFound();
    return (
      <main style={{ padding: '20px' }}>
        <h1>Resep tidak ditemukan.</h1>
      </main>
    );
  }

  // Menggabungkan bahan-bahan menjadi satu string untuk tombol copy
  const ingredientsText: string = recipe.ingredients.join('\n');

  return (
    <main style={{ padding: '20px' }}>
      <h1>{recipe.title}</h1>
      <p>{recipe.description}</p>

      <h2>Bahan-bahan:</h2>
      <ul>
        {recipe.ingredients.map((item, index) => (
          // Jika data resep selalu stabil, index boleh digunakan.
          // Idealnya, gunakan ID unik jika tersedia.
          <li key={index}>{item}</li>
        ))}
      </ul>

      {/* TANTANGAN 3: Integrasi Client Component */}
      {/* Pastikan 'CopyIngredientsButton' juga sudah berupa file TSX */}
      <CopyIngredientsButton ingredientsText={ingredientsText} />

      <p style={{ marginTop: '20px' }}>
        <Link href="/">← Kembali ke Daftar Resep</Link>
      </p>
    </main>
  );
}
