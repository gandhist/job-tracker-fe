// src/templates/MainLayout.jsx
// Template: Layout utama untuk halaman yang memerlukan autentikasi
// Menggabungkan Navbar dengan konten halaman

import Navbar from '../organisms/Navbar';

/**
 * Layout utama dengan navbar di atas dan konten di bawah
 * Semua halaman yang butuh login dibungkus dengan layout ini
 * @param {ReactNode} children - Konten halaman
 */
const MainLayout = ({ children }) => (
  <div className="min-h-screen bg-gray-50">
    <Navbar />
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {children}
    </main>
  </div>
);

export default MainLayout;
