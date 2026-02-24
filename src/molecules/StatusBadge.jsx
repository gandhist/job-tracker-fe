// src/molecules/StatusBadge.jsx
// Molecule: Badge yang menampilkan status lamaran dengan warna yang sesuai

import { Badge } from '../atoms/Select';
import { APPLICATION_STATUS } from '../utils/constants';

/**
 * Menampilkan badge status lamaran dengan warna yang sudah dikonfigurasi
 * @param {string} status - Nilai status (submitted|review|interview|offer|rejected|withdrawn)
 * @param {boolean} showDot - Tampilkan titik berwarna di depan label
 */
const StatusBadge = ({ status, showDot = true }) => {
  const config = APPLICATION_STATUS[status];

  if (!config) return null;

  return (
    <Badge className={config.color} dot={showDot}>
      {config.label}
    </Badge>
  );
};

export default StatusBadge;
