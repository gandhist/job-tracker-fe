// src/molecules/ConfirmDialog.jsx
// Molecule: Dialog konfirmasi untuk aksi destruktif (hapus, dll)

import Modal from './Modal';
import Button from '../atoms/Button';
import { AlertTriangle } from 'lucide-react';

/**
 * @param {boolean} isOpen - State buka/tutup
 * @param {function} onClose - Tutup tanpa konfirmasi
 * @param {function} onConfirm - Callback saat dikonfirmasi
 * @param {string} title - Judul dialog
 * @param {string} message - Pesan konfirmasi
 * @param {boolean} isLoading - Loading saat proses berjalan
 * @param {string} confirmLabel - Label tombol konfirmasi
 */
const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Konfirmasi',
  message,
  isLoading = false,
  confirmLabel = 'Hapus',
  variant = 'danger',
}) => (
  <Modal isOpen={isOpen} onClose={onClose} size="sm" hideCloseButton>
    <div className="p-6 text-center">
      {/* Ikon peringatan */}
      <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
        <AlertTriangle className="text-red-600" size={22} />
      </div>

      <h3 className="text-base font-semibold text-gray-900 mb-2">{title}</h3>
      {message && <p className="text-sm text-gray-500 mb-6">{message}</p>}

      <div className="flex gap-3 justify-center">
        <Button variant="secondary" onClick={onClose} disabled={isLoading}>
          Batal
        </Button>
        <Button variant={variant} onClick={onConfirm} isLoading={isLoading}>
          {confirmLabel}
        </Button>
      </div>
    </div>
  </Modal>
);

export default ConfirmDialog;
