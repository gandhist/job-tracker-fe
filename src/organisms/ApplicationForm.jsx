// src/organisms/ApplicationForm.jsx
// Organism: Form lengkap untuk tambah/edit lamaran kerja
// Menggabungkan banyak molekul dan atom menjadi form yang utuh

import { useState, useEffect } from 'react';
import Input from '../atoms/Input';
import Select from '../atoms/Select';
import Textarea from '../atoms/Textarea';
import Button from '../atoms/Button';
import { APPLICATION_STATUS, APPLICATION_SOURCE, WORK_TYPE } from '../utils/constants';
import { Globe, Mail, Building2, MapPin, Briefcase, DollarSign, Calendar } from 'lucide-react';

// Nilai default form kosong
const DEFAULT_FORM = {
  companyName: '',
  position: '',
  location: '',
  workType: 'onsite',
  appliedDate: new Date().toISOString().split('T')[0],
  deadline: '',
  status: 'submitted',
  salaryEstimate: { min: '', max: '', currency: 'IDR' },
  sourceType: 'web',
  sourceUrl: '',
  sourceEmail: '',
  notes: '',
};

/**
 * Mengubah data lamaran dari API menjadi format form yang bisa diisi
 */
const mapApplicationToForm = (app) => ({
  companyName: app.companyName || '',
  position: app.position || '',
  location: app.location || '',
  workType: app.workType || 'onsite',
  appliedDate: app.appliedDate ? new Date(app.appliedDate).toISOString().split('T')[0] : DEFAULT_FORM.appliedDate,
  deadline: app.deadline ? new Date(app.deadline).toISOString().split('T')[0] : '',
  status: app.status || 'submitted',
  salaryEstimate: {
    min: app.salaryEstimate?.min || '',
    max: app.salaryEstimate?.max || '',
    currency: app.salaryEstimate?.currency || 'IDR',
  },
  sourceType: app.source?.type || 'web',
  sourceUrl: app.source?.url || '',
  sourceEmail: app.source?.emailAddress || '',
  notes: app.notes || '',
});

/**
 * Mengubah data form menjadi format payload untuk dikirim ke API
 */
const mapFormToPayload = (form) => ({
  companyName: form.companyName,
  position: form.position,
  location: form.location,
  workType: form.workType,
  appliedDate: form.appliedDate,
  deadline: form.deadline || null,
  status: form.status,
  salaryEstimate: {
    min: form.salaryEstimate.min ? Number(form.salaryEstimate.min) : undefined,
    max: form.salaryEstimate.max ? Number(form.salaryEstimate.max) : undefined,
    currency: form.salaryEstimate.currency,
  },
  source: {
    type: form.sourceType,
    ...(form.sourceType === 'web' ? { url: form.sourceUrl } : { emailAddress: form.sourceEmail }),
  },
  notes: form.notes,
});

/**
 * Validasi form sebelum submit
 * Mengembalikan objek errors dengan field yang tidak valid
 */
const validateForm = (form) => {
  const errors = {};
  if (!form.companyName.trim()) errors.companyName = 'Nama perusahaan wajib diisi';
  if (!form.position.trim()) errors.position = 'Posisi wajib diisi';
  if (!form.appliedDate) errors.appliedDate = 'Tanggal apply wajib diisi';
  if (form.sourceType === 'web' && !form.sourceUrl.trim()) errors.sourceUrl = 'URL website wajib diisi';
  if (form.sourceType === 'email' && !form.sourceEmail.trim()) errors.sourceEmail = 'Email tujuan wajib diisi';
  if (form.salaryEstimate.min && form.salaryEstimate.max) {
    if (Number(form.salaryEstimate.min) > Number(form.salaryEstimate.max)) {
      errors['salaryEstimate.min'] = 'Gaji minimum tidak boleh lebih besar dari maksimum';
    }
  }
  return errors;
};

/**
 * Form organism untuk tambah dan edit lamaran
 * @param {object} initialData - Data awal untuk mode edit (null untuk tambah baru)
 * @param {function} onSubmit - Callback saat form berhasil disubmit
 * @param {function} onCancel - Callback saat batal
 * @param {boolean} isLoading - Loading state saat submit
 */
const ApplicationForm = ({ initialData = null, onSubmit, onCancel, isLoading = false }) => {
  const [form, setForm] = useState(initialData ? mapApplicationToForm(initialData) : DEFAULT_FORM);
  const [errors, setErrors] = useState({});

  // Sync form jika initialData berubah (saat ganti entri di edit)
  useEffect(() => {
    setForm(initialData ? mapApplicationToForm(initialData) : DEFAULT_FORM);
    setErrors({});
  }, [initialData]);

  /**
   * Handler perubahan field umum
   */
  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    // Hapus error untuk field yang diubah
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  /**
   * Handler khusus untuk nested field salaryEstimate
   */
  const handleSalaryChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      salaryEstimate: { ...prev.salaryEstimate, [field]: value },
    }));
  };

  /**
   * Submit form: validasi dulu, lalu kirim payload ke parent
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit(mapFormToPayload(form));
  };

  const statusOptions = Object.values(APPLICATION_STATUS).map((s) => ({
    value: s.value,
    label: s.label,
  }));

  const workTypeOptions = Object.values(WORK_TYPE).map((w) => ({
    value: w.value,
    label: w.label,
  }));

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-6">

      {/* ===== Seksi: Informasi Perusahaan ===== */}
      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
          Informasi Perusahaan
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <Input
              label="Nama Perusahaan"
              required
              placeholder="contoh: Google, Tokopedia, Gojek"
              value={form.companyName}
              onChange={(e) => handleChange('companyName', e.target.value)}
              error={errors.companyName}
              leftIcon={<Building2 size={16} />}
            />
          </div>
          <Input
            label="Posisi / Jabatan"
            required
            placeholder="contoh: Backend Engineer"
            value={form.position}
            onChange={(e) => handleChange('position', e.target.value)}
            error={errors.position}
            leftIcon={<Briefcase size={16} />}
          />
          <Input
            label="Lokasi"
            placeholder="contoh: Jakarta, Remote"
            value={form.location}
            onChange={(e) => handleChange('location', e.target.value)}
            leftIcon={<MapPin size={16} />}
          />
          <Select
            label="Tipe Kerja"
            value={form.workType}
            onChange={(e) => handleChange('workType', e.target.value)}
            options={workTypeOptions}
          />
          <Select
            label="Status Lamaran"
            value={form.status}
            onChange={(e) => handleChange('status', e.target.value)}
            options={statusOptions}
          />
        </div>
      </div>

      {/* ===== Seksi: Tanggal ===== */}
      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
          Tanggal
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Tanggal Apply"
            type="date"
            required
            value={form.appliedDate}
            onChange={(e) => handleChange('appliedDate', e.target.value)}
            error={errors.appliedDate}
            leftIcon={<Calendar size={16} />}
          />
          <Input
            label="Deadline / Tanggal Pengumuman"
            type="date"
            value={form.deadline}
            onChange={(e) => handleChange('deadline', e.target.value)}
            hint="Opsional"
            leftIcon={<Calendar size={16} />}
          />
        </div>
      </div>

      {/* ===== Seksi: Estimasi Gaji ===== */}
      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
          Estimasi Gaji (Opsional)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Minimum"
            type="number"
            placeholder="contoh: 8000000"
            value={form.salaryEstimate.min}
            onChange={(e) => handleSalaryChange('min', e.target.value)}
            error={errors['salaryEstimate.min']}
            leftIcon={<DollarSign size={16} />}
          />
          <Input
            label="Maksimum"
            type="number"
            placeholder="contoh: 15000000"
            value={form.salaryEstimate.max}
            onChange={(e) => handleSalaryChange('max', e.target.value)}
            leftIcon={<DollarSign size={16} />}
          />
          <Select
            label="Mata Uang"
            value={form.salaryEstimate.currency}
            onChange={(e) => handleSalaryChange('currency', e.target.value)}
            options={[
              { value: 'IDR', label: 'IDR (Rupiah)' },
              { value: 'USD', label: 'USD (Dollar)' },
              { value: 'SGD', label: 'SGD (Singapore Dollar)' },
            ]}
          />
        </div>
      </div>

      {/* ===== Seksi: Sumber Lamaran ===== */}
      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
          Sumber Lamaran
        </h3>

        {/* Toggle Web / Email */}
        <div className="flex gap-2 mb-4">
          <button
            type="button"
            onClick={() => handleChange('sourceType', 'web')}
            className={[
              'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-all',
              form.sourceType === 'web'
                ? 'bg-primary-600 text-white border-primary-600 shadow-sm'
                : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50',
            ].join(' ')}
          >
            <Globe size={15} /> Website
          </button>
          <button
            type="button"
            onClick={() => handleChange('sourceType', 'email')}
            className={[
              'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-all',
              form.sourceType === 'email'
                ? 'bg-primary-600 text-white border-primary-600 shadow-sm'
                : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50',
            ].join(' ')}
          >
            <Mail size={15} /> Email
          </button>
        </div>

        {/* Input kondisional berdasarkan tipe sumber */}
        {form.sourceType === 'web' ? (
          <Input
            label="URL Website / Portal Rekrutmen"
            required
            type="url"
            placeholder="https://careers.company.com/job/123"
            value={form.sourceUrl}
            onChange={(e) => handleChange('sourceUrl', e.target.value)}
            error={errors.sourceUrl}
            leftIcon={<Globe size={16} />}
          />
        ) : (
          <Input
            label="Alamat Email Tujuan"
            required
            type="email"
            placeholder="recruitment@company.com"
            value={form.sourceEmail}
            onChange={(e) => handleChange('sourceEmail', e.target.value)}
            error={errors.sourceEmail}
            leftIcon={<Mail size={16} />}
          />
        )}
      </div>

      {/* ===== Seksi: Catatan ===== */}
      <Textarea
        label="Catatan"
        placeholder="Catatan tambahan, hasil interview, kontak HR, dll..."
        value={form.notes}
        onChange={(e) => handleChange('notes', e.target.value)}
        rows={3}
        hint="Opsional - maksimal 2000 karakter"
      />

      {/* ===== Tombol Aksi ===== */}
      <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Batal
        </Button>
        <Button type="submit" isLoading={isLoading}>
          {initialData ? 'Simpan Perubahan' : 'Tambah Lamaran'}
        </Button>
      </div>
    </form>
  );
};

export default ApplicationForm;
