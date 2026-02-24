// src/templates/AuthLayout.jsx
// Template: Layout untuk halaman autentikasi (login, register)
// Tampilan dengan split panel - form di kiri, ilustrasi di kanan

import { Briefcase } from 'lucide-react';

/**
 * Layout dua panel untuk halaman auth
 * Memberikan tampilan yang bersih dan fokus pada form
 */
const AuthLayout = ({ children, title, subtitle }) => (
  <div className="min-h-screen flex">
    {/* Panel kiri: Form */}
    <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 py-12 bg-white">
      {/* Brand */}
      <div className="flex items-center gap-2.5 mb-10">
        <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center">
          <Briefcase size={18} className="text-white" />
        </div>
        <span className="text-xl font-bold text-gray-900">JobTracker</span>
      </div>

      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        {subtitle && <p className="text-gray-500 mt-1.5">{subtitle}</p>}
      </div>

      {/* Konten form dari halaman */}
      {children}
    </div>

    {/* Panel kanan: Ilustrasi & nilai jual (hanya tampil di layar besar) */}
    <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-primary-600 to-primary-900 flex-col justify-center px-16 relative overflow-hidden">
      {/* Dekoratif background circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="relative z-10">
        <div className="text-5xl mb-6">📋</div>
        <h2 className="text-3xl font-bold text-white mb-4">
          Lacak lamaranmu,<br />raih karirmu
        </h2>
        <p className="text-primary-100 text-lg leading-relaxed mb-10">
          Jangan sampai lupa sudah apply ke mana saja. Monitor semua lamaran kerja kamu dalam satu tempat.
        </p>

        {/* Feature points */}
        <div className="space-y-4">
          {[
            { emoji: '✅', text: 'Catat perusahaan dan posisi yang dilamar' },
            { emoji: '📊', text: 'Pantau status dari setiap lamaran' },
            { emoji: '🔔', text: 'Deteksi lamaran yang belum direspons' },
            { emoji: '🛡️', text: 'Verifikasi saat dihubungi untuk interview' },
          ].map((feat, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="text-xl shrink-0">{feat.emoji}</span>
              <p className="text-primary-100">{feat.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default AuthLayout;
