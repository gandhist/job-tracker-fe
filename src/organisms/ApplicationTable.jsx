// src/organisms/ApplicationTable.jsx
// Organism: Tabel daftar lamaran kerja dengan fitur sort, filter, dan aksi CRUD

import { useState } from 'react';
import StatusBadge from '../molecules/StatusBadge';
import Button from '../atoms/Button';
import Select from '../atoms/Select';
import { EmptyState, Spinner } from '../atoms/Select';
import {
  APPLICATION_STATUS,
  WORK_TYPE,
  formatDate,
  formatSalaryRange,
  daysAgo,
  isDeadlinePassed,
} from '../utils/constants';
import {
  Pencil, Trash2, Globe, Mail, ChevronUp, ChevronDown,
  ExternalLink, Search, Briefcase, SlidersHorizontal
} from 'lucide-react';

/**
 * Row indicator untuk deadline yang sudah lewat
 */
const DeadlineIndicator = ({ deadline }) => {
  if (!deadline) return <span className="text-gray-400 text-sm">-</span>;
  const passed = isDeadlinePassed(deadline);
  return (
    <span className={`text-sm ${passed ? 'text-red-500 font-medium' : 'text-gray-600'}`}>
      {formatDate(deadline)}
      {passed && <span className="ml-1 text-xs">(lewat)</span>}
    </span>
  );
};

/**
 * Kolom sortable dengan ikon arah
 */
const SortableHeader = ({ label, field, sortBy, sortOrder, onSort }) => (
  <button
    onClick={() => onSort(field)}
    className="flex items-center gap-1 font-semibold text-gray-600 hover:text-gray-900 transition-colors group"
  >
    {label}
    <span className="text-gray-300 group-hover:text-gray-500">
      {sortBy === field ? (
        sortOrder === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />
      ) : (
        <ChevronDown size={14} className="opacity-40" />
      )}
    </span>
  </button>
);

/**
 * Organism tabel utama
 * @param {array} applications - Array data lamaran
 * @param {boolean} isLoading - State loading data
 * @param {object} filters - State filter aktif
 * @param {function} onFilterChange - Update filter
 * @param {object} sortConfig - { sortBy, sortOrder }
 * @param {function} onSort - Fungsi sort berdasarkan field
 * @param {function} onEdit - Callback edit
 * @param {function} onDelete - Callback delete
 * @param {function} onStatusChange - Quick update status
 * @param {object} pagination - { page, totalPages, total, limit }
 * @param {function} onPageChange - Fungsi pindah halaman
 */
const ApplicationTable = ({
  applications = [],
  isLoading,
  filters,
  onFilterChange,
  sortConfig,
  onSort,
  onEdit,
  onDelete,
  onStatusChange,
  pagination,
  onPageChange,
}) => {
  const [searchInput, setSearchInput] = useState(filters.search || '');
  const [showFilters, setShowFilters] = useState(false);

  // Handle search dengan debounce sederhana
  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchInput(val);
    // Delay update filter agar tidak terlalu sering query
    clearTimeout(window._searchTimeout);
    window._searchTimeout = setTimeout(() => {
      onFilterChange({ search: val, page: 1 });
    }, 400);
  };

  const statusOptions = [
    { value: '', label: 'Semua Status' },
    ...Object.values(APPLICATION_STATUS).map((s) => ({ value: s.value, label: s.label })),
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden">

      {/* ===== Filter Bar ===== */}
      <div className="px-5 py-4 border-b border-gray-100">
        <div className="flex flex-col sm:flex-row gap-3">

          {/* Search input */}
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Cari perusahaan, posisi, lokasi..."
              value={searchInput}
              onChange={handleSearchChange}
              className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-500 bg-white text-gray-900 placeholder:text-gray-400"
            />
          </div>

          <div className="flex gap-2">
            {/* Filter status */}
            <div className="w-40">
              <select
                value={filters.status || ''}
                onChange={(e) => onFilterChange({ status: e.target.value, page: 1 })}
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-500 bg-white text-gray-700"
              >
                {statusOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            {/* Tombol tambahan filter */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-3 py-2.5 rounded-lg border text-sm flex items-center gap-1.5 transition-colors ${showFilters ? 'bg-primary-50 border-primary-200 text-primary-700' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}
            >
              <SlidersHorizontal size={15} />
              Filter
            </button>
          </div>
        </div>

        {/* Panel filter tambahan */}
        {showFilters && (
          <div className="mt-3 pt-3 border-t border-gray-100 flex gap-4 flex-wrap animate-fade-in">
            <div className="w-40">
              <select
                value={filters.workType || ''}
                onChange={(e) => onFilterChange({ workType: e.target.value, page: 1 })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-100 bg-white text-gray-700"
              >
                <option value="">Semua Tipe</option>
                {Object.values(WORK_TYPE).map((w) => (
                  <option key={w.value} value={w.value}>{w.label}</option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* ===== Tabel ===== */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <SortableHeader label="Perusahaan" field="companyName" {...sortConfig} onSort={onSort} />
              </th>
              <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Posisi
              </th>
              <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">
                Lokasi
              </th>
              <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <SortableHeader label="Tanggal Apply" field="appliedDate" {...sortConfig} onSort={onSort} />
              </th>
              <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                Deadline
              </th>
              <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden xl:table-cell">
                Gaji Est.
              </th>
              <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">
                Sumber
              </th>
              <th className="text-right px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {isLoading ? (
              <tr>
                <td colSpan={9} className="py-16 text-center">
                  <div className="flex justify-center">
                    <Spinner size="lg" />
                  </div>
                </td>
              </tr>
            ) : applications.length === 0 ? (
              <tr>
                <td colSpan={9}>
                  <EmptyState
                    icon={<Briefcase size={28} />}
                    title="Belum ada lamaran"
                    description="Mulai tambahkan lamaran kerja yang sudah kamu kirimkan"
                  />
                </td>
              </tr>
            ) : (
              applications.map((app) => (
                <ApplicationRow
                  key={app._id}
                  application={app}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onStatusChange={onStatusChange}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ===== Pagination ===== */}
      {pagination && pagination.totalPages > 1 && (
        <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Menampilkan {((pagination.page - 1) * pagination.limit) + 1}–{Math.min(pagination.page * pagination.limit, pagination.total)} dari {pagination.total} lamaran
          </p>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              disabled={pagination.page === 1}
              onClick={() => onPageChange(pagination.page - 1)}
            >
              ← Sebelumnya
            </Button>
            <Button
              variant="secondary"
              size="sm"
              disabled={pagination.page === pagination.totalPages}
              onClick={() => onPageChange(pagination.page + 1)}
            >
              Berikutnya →
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * Row individual dalam tabel
 * Dipisah sebagai komponen tersendiri untuk kejelasan dan performance
 */
const ApplicationRow = ({ application: app, onEdit, onDelete, onStatusChange }) => {
  const [showStatusMenu, setShowStatusMenu] = useState(false);

  return (
    <tr className="hover:bg-gray-50/50 transition-colors group animate-fade-in">
      {/* Nama perusahaan */}
      <td className="px-5 py-4">
        <span className="font-semibold text-gray-900">{app.companyName}</span>
      </td>

      {/* Posisi */}
      <td className="px-4 py-4">
        <span className="text-gray-700">{app.position}</span>
        {app.workType && (
          <span className="ml-2 text-xs text-gray-400">({WORK_TYPE[app.workType]?.label})</span>
        )}
      </td>

      {/* Lokasi */}
      <td className="px-4 py-4 hidden md:table-cell">
        <span className="text-gray-600">{app.location || '-'}</span>
      </td>

      {/* Tanggal Apply */}
      <td className="px-4 py-4">
        <div>
          <span className="text-gray-700">{formatDate(app.appliedDate)}</span>
          <p className="text-xs text-gray-400 mt-0.5">{daysAgo(app.appliedDate)}</p>
        </div>
      </td>

      {/* Deadline */}
      <td className="px-4 py-4 hidden lg:table-cell">
        <DeadlineIndicator deadline={app.deadline} />
      </td>

      {/* Gaji estimasi */}
      <td className="px-4 py-4 hidden xl:table-cell">
        <span className="text-gray-600 text-xs">{formatSalaryRange(app.salaryEstimate)}</span>
      </td>

      {/* Status - bisa diklik untuk quick change */}
      <td className="px-4 py-4">
        <div className="relative">
          <button
            onClick={() => setShowStatusMenu(!showStatusMenu)}
            className="hover:opacity-80 transition-opacity"
          >
            <StatusBadge status={app.status} />
          </button>

          {/* Dropdown quick change status */}
          {showStatusMenu && (
            <div className="absolute z-10 top-full left-0 mt-1 bg-white rounded-xl shadow-modal border border-gray-100 py-1 min-w-36 animate-scale-in">
              {Object.values(APPLICATION_STATUS).map((s) => (
                <button
                  key={s.value}
                  onClick={() => {
                    onStatusChange(app._id, s.value);
                    setShowStatusMenu(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2 ${app.status === s.value ? 'font-medium' : ''}`}
                >
                  <span className={`w-2 h-2 rounded-full ${s.dotColor}`} />
                  {s.label}
                  {app.status === s.value && <span className="ml-auto text-primary-600">✓</span>}
                </button>
              ))}
            </div>
          )}
        </div>
      </td>

      {/* Sumber lamaran */}
      <td className="px-4 py-4 hidden md:table-cell">
        {app.source?.type === 'web' ? (
          <a
            href={app.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-primary-600 hover:text-primary-700 text-xs"
          >
            <Globe size={13} /> Website <ExternalLink size={11} />
          </a>
        ) : (
          <span className="flex items-center gap-1 text-gray-600 text-xs">
            <Mail size={13} /> {app.source?.emailAddress}
          </span>
        )}
      </td>

      {/* Aksi */}
      <td className="px-5 py-4">
        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(app)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-primary-600 hover:bg-primary-50 transition-colors"
            title="Edit lamaran"
          >
            <Pencil size={15} />
          </button>
          <button
            onClick={() => onDelete(app)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
            title="Hapus lamaran"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default ApplicationTable;
