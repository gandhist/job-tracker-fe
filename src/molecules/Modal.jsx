// src/molecules/Modal.jsx
// Molecule: Dialog modal yang reusable dengan backdrop dan animasi

import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import Button from '../atoms/Button';

/**
 * Modal yang dapat digunakan untuk form, konfirmasi, atau detail
 * @param {boolean} isOpen - State buka/tutup modal
 * @param {function} onClose - Fungsi untuk menutup modal
 * @param {string} title - Judul modal
 * @param {ReactNode} children - Konten modal
 * @param {string} size - Ukuran modal (sm|md|lg|xl)
 * @param {boolean} hideCloseButton - Sembunyikan tombol X
 */
const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  hideCloseButton = false,
}) => {
  const overlayRef = useRef(null);

  const SIZES = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  // Tutup modal dengan Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    // Cegah scroll body saat modal terbuka
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Tutup modal jika klik di luar area konten
  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`w-full ${SIZES[size]} bg-white rounded-2xl shadow-modal animate-scale-in flex flex-col max-h-[90vh]`}
      >
        {/* Modal header */}
        {(title || !hideCloseButton) && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
            {title && (
              <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
            )}
            {!hideCloseButton && (
              <button
                onClick={onClose}
                className="ml-auto p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                aria-label="Tutup modal"
              >
                <X size={18} />
              </button>
            )}
          </div>
        )}

        {/* Konten modal (scrollable jika panjang) */}
        <div className="overflow-y-auto flex-1">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
