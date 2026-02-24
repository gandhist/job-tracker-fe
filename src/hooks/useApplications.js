// src/hooks/useApplications.js
// Custom hook untuk semua operasi CRUD lamaran kerja
// Mengabstraksi state management, loading, dan error handling dari komponen

import { useState, useEffect, useCallback } from 'react';
import { applicationService } from '../services/api';
import toast from 'react-hot-toast';

/**
 * Hook untuk mengelola data list lamaran dengan filter, sort, pagination
 * @returns state dan fungsi untuk berinteraksi dengan data lamaran
 */
export const useApplications = () => {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [pagination, setPagination] = useState(null);
  const [filters, setFilters] = useState({
    status: '',
    search: '',
    page: 1,
    limit: 10,
  });
  const [sortConfig, setSortConfig] = useState({
    sortBy: 'appliedDate',
    sortOrder: 'desc',
  });

  /**
   * Fetch data berdasarkan filter dan sort aktif
   */
  const fetchApplications = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = { ...filters, ...sortConfig };
      const res = await applicationService.getAll(params);
      setApplications(res.data.data || []);
      setPagination(res.data.meta || null);
    } catch (error) {
      toast.error('Gagal memuat data lamaran');
      console.error('Fetch error:', error);
    } finally {
      setIsLoading(false);
    }
  }, [filters, sortConfig]);

  // Jalankan fetch saat filter atau sort berubah
  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  /**
   * Update filter dan reset ke halaman pertama
   */
  const handleFilterChange = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters, page: newFilters.page ?? 1 }));
  }, []);

  /**
   * Toggle sort: jika field sama, balik urutan; jika beda, reset ke desc
   */
  const handleSort = useCallback((field) => {
    setSortConfig((prev) => ({
      sortBy: field,
      sortOrder: prev.sortBy === field && prev.sortOrder === 'desc' ? 'asc' : 'desc',
    }));
  }, []);

  /**
   * Tambah lamaran baru
   */
  const createApplication = useCallback(async (data) => {
    const res = await applicationService.create(data);
    toast.success('Lamaran berhasil ditambahkan! 🎉');
    fetchApplications(); // Refresh list
    return res.data.data;
  }, [fetchApplications]);

  /**
   * Update data lamaran
   */
  const updateApplication = useCallback(async (id, data) => {
    const res = await applicationService.update(id, data);
    toast.success('Lamaran berhasil diperbarui');
    fetchApplications();
    return res.data.data;
  }, [fetchApplications]);

  /**
   * Hapus lamaran
   */
  const deleteApplication = useCallback(async (id) => {
    await applicationService.delete(id);
    toast.success('Lamaran berhasil dihapus');
    fetchApplications();
  }, [fetchApplications]);

  /**
   * Quick update status lamaran langsung dari tabel
   */
  const updateApplicationStatus = useCallback(async (id, status) => {
    try {
      await applicationService.updateStatus(id, { status });
      // Update local state langsung tanpa refetch untuk UX yang lebih responsif
      setApplications((prev) =>
        prev.map((app) => (app._id === id ? { ...app, status } : app))
      );
      toast.success(`Status diubah ke ${status}`);
    } catch {
      toast.error('Gagal mengubah status');
    }
  }, []);

  return {
    applications,
    isLoading,
    pagination,
    filters,
    sortConfig,
    handleFilterChange,
    handleSort,
    createApplication,
    updateApplication,
    deleteApplication,
    updateApplicationStatus,
    refetch: fetchApplications,
  };
};

/**
 * Hook untuk data statistik dashboard
 */
export const useApplicationStats = () => {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await applicationService.getStats();
      setStats(res.data.data);
    } catch {
      console.error('Failed to fetch stats');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return { stats, isLoading, refetch: fetchStats };
};
