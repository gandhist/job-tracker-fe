// src/utils/constants.js
// Konstanta yang digunakan di seluruh aplikasi

/**
 * Status lamaran kerja dengan label dan warna yang sesuai
 */
export const APPLICATION_STATUS = {
  submitted: {
    value: 'submitted',
    label: 'Submitted',
    color: 'bg-blue-100 text-blue-700 border-blue-200',
    dotColor: 'bg-blue-500',
  },
  review: {
    value: 'review',
    label: 'In Review',
    color: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    dotColor: 'bg-yellow-500',
  },
  interview: {
    value: 'interview',
    label: 'Interview',
    color: 'bg-green-100 text-green-700 border-green-200',
    dotColor: 'bg-green-500',
  },
  offer: {
    value: 'offer',
    label: 'Offer',
    color: 'bg-purple-100 text-purple-700 border-purple-200',
    dotColor: 'bg-purple-500',
  },
  rejected: {
    value: 'rejected',
    label: 'Rejected',
    color: 'bg-red-100 text-red-700 border-red-200',
    dotColor: 'bg-red-500',
  },
  withdrawn: {
    value: 'withdrawn',
    label: 'Withdrawn',
    color: 'bg-gray-100 text-gray-600 border-gray-200',
    dotColor: 'bg-gray-400',
  },
};

export const APPLICATION_SOURCE = {
  web: { value: 'web', label: 'Website' },
  email: { value: 'email', label: 'Email' },
};

export const WORK_TYPE = {
  onsite: { value: 'onsite', label: 'Onsite' },
  remote: { value: 'remote', label: 'Remote' },
  hybrid: { value: 'hybrid', label: 'Hybrid' },
};

/**
 * Format angka sebagai mata uang (IDR default)
 */
export const formatCurrency = (amount, currency = 'IDR') => {
  if (!amount) return '-';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format tanggal ke format lokal Indonesia
 */
export const formatDate = (date) => {
  if (!date) return '-';
  return new Date(date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

/**
 * Hitung berapa hari yang lalu
 */
export const daysAgo = (date) => {
  if (!date) return null;
  const diff = Date.now() - new Date(date).getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days === 0) return 'Hari ini';
  if (days === 1) return '1 hari yang lalu';
  return `${days} hari yang lalu`;
};

/**
 * Cek apakah deadline sudah lewat
 */
export const isDeadlinePassed = (deadline) => {
  if (!deadline) return false;
  return new Date(deadline) < new Date();
};

/**
 * Format range gaji
 */
export const formatSalaryRange = (salaryEstimate) => {
  if (!salaryEstimate) return '-';
  const { min, max, currency = 'IDR' } = salaryEstimate;
  if (!min && !max) return '-';
  if (min && max) return `${formatCurrency(min, currency)} - ${formatCurrency(max, currency)}`;
  if (min) return `≥ ${formatCurrency(min, currency)}`;
  return `≤ ${formatCurrency(max, currency)}`;
};
