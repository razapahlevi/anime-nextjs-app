export default function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-800 bg-gray-950">
      <div className="max-w-7xl mx-auto px-6 py-6 text-center">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} · Created by <span className="font-semibold text-gray-300">LeviGoodmaN</span>
        </p>
      </div>
    </footer>
  );
}
