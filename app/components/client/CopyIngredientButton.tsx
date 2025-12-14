'use client';
import { useState, FC } from 'react';

// Definisikan tipe untuk props
interface CopyIngredientsButtonProps {
  ingredientsText: string;
}

// Gunakan FC (Functional Component) untuk menambahkan tipe pada komponen
const CopyIngredientsButton: FC<CopyIngredientsButtonProps> = ({ ingredientsText }) => {
  // TANTANGAN 3: Menggunakan state untuk interaksi
  // Tipe boolean inferensi sudah benar, tapi bisa juga eksplisit: useState<boolean>(false);
  const [isCopied, setIsCopied] = useState(false);

  // Tipe untuk event handler tidak wajib, tapi direkomendasikan untuk akurasi
  const handleCopy = () => {
    // Logika untuk menyalin teks ke clipboard (pastikan ini berjalan di lingkungan browser)
    if (navigator.clipboard) {
        navigator.clipboard.writeText(ingredientsText);
    } else {
        // Fallback untuk lingkungan non-browser atau testing jika perlu
        console.error("Clipboard API tidak tersedia.");
    }

    // Mengubah state dan mengatur timeout
    setIsCopied(true);
    setTimeout(() => {
      setIsCopied(false);
    }, 2000); // Tombol kembali normal setelah 2 detik
  };

  return (
    <button 
      onClick={handleCopy} 
      disabled={isCopied}
      style={{ 
        padding: '10px 20px', 
        backgroundColor: isCopied ? 'green' : 'blue', 
        color: 'white', 
        border: 'none', 
        cursor: 'pointer' 
      }}
    >
      {isCopied ? 'Bahan Tersalin!' : 'Copy Ingredients'}
    </button>
  );
}

export default CopyIngredientsButton;