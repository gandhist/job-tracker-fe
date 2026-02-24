// src/pages/DashboardPage.jsx
// Halaman utama: Dashboard + Tabel Lamaran Kerja
// Menggabungkan semua organism menjadi halaman yang fungsional

import { useState } from 'react';
import MainLayout from '../templates/MainLayout';
import StatCard from '../molecules/StatCard';
import ApplicationTable from '../organisms/ApplicationTable';
import ApplicationForm from '../organisms/ApplicationForm';
import Modal from '../molecules/Modal';
import ConfirmDialog from '../molecules/ConfirmDialog';
import Button from '../atoms/Button';
import { Spinner } from '../atoms/Select';
import { useApplications, useApplicationStats } from '../hooks/useApplications';
import {
  Plus, Briefcase, Clock, MessageSquare, AlertCircle, CheckCircle,
  TrendingUp, XCircle
} from 'lucide-react';
import toast from 'react-hot-toast';

const DashboardPage = () => {
  // State untuk modal form tambah/edit
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // State untuk dialog konfirmasi hapus
  const [deletingApplication, setDeletingApplication] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Data dan operasi lamaran
  const {
    applications, isLoading, pagination, filters, sortConfig,
    handleFilterChange, handleSort,
    createApplication, updateApplication, deleteApplication, updateApplicationStatus,
  } = useApplications();

  // Data statistik
  const { stats, isLoading: isLoadingStats } = useApplicationStats();

  /**
   * Buka form tambah baru
   */
  const handleOpenCreateForm = () => {
    setEditingApplication(null);
    setIsFormOpen(true);
  };

  /**
   * Buka form edit
   */
  const handleEdit = (application) => {
    setEditingApplication(application);
    setIsFormOpen(true);
  };

  /**
   * Buka dialog konfirmasi hapus
   */
  const handleDeleteConfirm = (application) => {
    setDeletingApplication(application);
  };

  /**
   * Submit form tambah atau edit
   */
  const handleFormSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      if (editingApplication) {
        await updateApplication(editingApplication._id, data);
      } else {
        await createApplication(data);
      }
      setIsFormOpen(false);
      setEditingApplication(null);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Terjadi kesalahan');
    } finally {
      setIsSubmitting(false);
    }
  };

  /**
   * Eksekusi hapus setelah dikonfirmasi
   */
  const handleDelete = async () => {
    if (!deletingApplication) return;
    setIsDeleting(true);
    try {
      await deleteApplication(deletingApplication._id);
      setDeletingApplication(null);
    } catch {
      toast.error('Gagal menghapus lamaran');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <MainLayout>
      {/* Header halaman */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Lamaran Kerja</h1>
          <p className="text-gray-500 text-sm mt-1">Pantau semua lamaran kerjamu dalam satu tempat</p>
        </div>
        <Button
          onClick={handleOpenCreateForm}
          leftIcon={<Plus size={16} />}
          size="md"
        >
          Tambah Lamaran
        </Button>
      </div>

      {/* ===== Seksi Statistik ===== */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {isLoadingStats ? (
          <div className="col-span-full flex justify-center py-8">
            <Spinner />
          </div>
        ) : (
          <>
            <StatCard
              title="Total Lamaran"
              value={stats?.total}
              icon={<Briefcase />}
              colorClass="bg-gray-100"
              iconColorClass="text-gray-600"
              highlight
            />
            <StatCard
              title="On Going"
              value={stats?.ongoing}
              icon={<Clock />}
              colorClass="bg-blue-50"
              iconColorClass="text-blue-600"
              description="Aktif diproses"
            />
            <StatCard
              title="Interview"
              value={stats?.interview}
              icon={<MessageSquare />}
              colorClass="bg-green-50"
              iconColorClass="text-green-600"
              description="Diminta interview"
            />
            <StatCard
              title="Offer"
              value={stats?.offer}
              icon={<CheckCircle />}
              colorClass="bg-purple-50"
              iconColorClass="text-purple-600"
              description="Mendapat tawaran"
            />
            <StatCard
              title="Ditolak"
              value={stats?.rejected}
              icon={<XCircle />}
              colorClass="bg-red-50"
              iconColorClass="text-red-600"
            />
            <StatCard
              title="Tdk Respond"
              value={stats?.unresponsive}
              icon={<AlertCircle />}
              colorClass="bg-orange-50"
              iconColorClass="text-orange-600"
              description="> 30 hari"
            />
          </>
        )}
      </div>

      {/* Informasi peringatan lamaran tidak direspons */}
      {stats?.unresponsive > 0 && (
        <div className="mb-6 p-4 bg-orange-50 border border-orange-200 rounded-xl flex items-start gap-3 animate-fade-in">
          <AlertCircle size={18} className="text-orange-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-orange-800">
              {stats.unresponsive} lamaran belum mendapat respons selama lebih dari 30 hari
            </p>
            <p className="text-xs text-orange-600 mt-0.5">
              Pertimbangkan untuk follow-up atau withdraw lamaran tersebut
            </p>
          </div>
        </div>
      )}

      {/* ===== Tabel Lamaran ===== */}
      <ApplicationTable
        applications={applications}
        isLoading={isLoading}
        filters={filters}
        onFilterChange={handleFilterChange}
        sortConfig={sortConfig}
        onSort={handleSort}
        onEdit={handleEdit}
        onDelete={handleDeleteConfirm}
        onStatusChange={updateApplicationStatus}
        pagination={pagination}
        onPageChange={(page) => handleFilterChange({ page })}
      />

      {/* ===== Modal Form Tambah/Edit ===== */}
      <Modal
        isOpen={isFormOpen}
        onClose={() => !isSubmitting && setIsFormOpen(false)}
        title={editingApplication ? 'Edit Lamaran' : 'Tambah Lamaran Baru'}
        size="lg"
      >
        <ApplicationForm
          initialData={editingApplication}
          onSubmit={handleFormSubmit}
          onCancel={() => setIsFormOpen(false)}
          isLoading={isSubmitting}
        />
      </Modal>

      {/* ===== Dialog Konfirmasi Hapus ===== */}
      <ConfirmDialog
        isOpen={!!deletingApplication}
        onClose={() => !isDeleting && setDeletingApplication(null)}
        onConfirm={handleDelete}
        isLoading={isDeleting}
        title="Hapus Lamaran?"
        message={`Yakin ingin menghapus lamaran ke "${deletingApplication?.companyName}"? Tindakan ini tidak bisa dibatalkan.`}
        confirmLabel="Ya, Hapus"
      />
    </MainLayout>
  );
};

export default DashboardPage;
