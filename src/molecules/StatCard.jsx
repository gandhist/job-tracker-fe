// src/molecules/StatCard.jsx
// Molecule: Kartu statistik untuk dashboard
// Menggabungkan ikon, angka, dan label menjadi unit visual yang bermakna

/**
 * @param {string} title - Judul statistik
 * @param {number} value - Nilai yang ditampilkan
 * @param {ReactNode} icon - Ikon SVG/komponen
 * @param {string} colorClass - Kelas Tailwind untuk warna latar ikon
 * @param {string} iconColorClass - Kelas Tailwind untuk warna ikon
 * @param {string} description - Deskripsi tambahan opsional
 * @param {boolean} highlight - Berikan tampilan yang lebih menonjol
 */
const StatCard = ({
  title,
  value,
  icon,
  colorClass = 'bg-primary-50',
  iconColorClass = 'text-primary-600',
  description,
  highlight = false,
}) => (
  <div
    className={[
      'rounded-xl p-5 border transition-all duration-200',
      'hover:shadow-card-hover cursor-default',
      highlight
        ? 'bg-primary-600 border-primary-700 text-white shadow-lg'
        : 'bg-white border-gray-200 shadow-card',
    ].join(' ')}
  >
    <div className="flex items-start justify-between gap-3">
      <div>
        {/* Nilai utama */}
        <p className={`text-3xl font-bold tabular-nums ${highlight ? 'text-white' : 'text-gray-900'}`}>
          {value ?? '-'}
        </p>
        {/* Label */}
        <p className={`text-sm font-medium mt-1 ${highlight ? 'text-primary-100' : 'text-gray-600'}`}>
          {title}
        </p>
        {/* Deskripsi opsional */}
        {description && (
          <p className={`text-xs mt-1 ${highlight ? 'text-primary-200' : 'text-gray-400'}`}>
            {description}
          </p>
        )}
      </div>

      {/* Container ikon */}
      <div
        className={[
          'p-2.5 rounded-xl shrink-0',
          highlight ? 'bg-primary-500' : colorClass,
        ].join(' ')}
      >
        <div className={`w-5 h-5 ${highlight ? 'text-white' : iconColorClass}`}>
          {icon}
        </div>
      </div>
    </div>
  </div>
);

export default StatCard;
