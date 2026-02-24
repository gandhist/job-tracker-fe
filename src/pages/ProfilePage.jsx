// src/pages/ProfilePage.jsx
// Halaman profil user: edit nama dan ubah password

import { useState } from 'react';
import MainLayout from '../templates/MainLayout';
import Input from '../atoms/Input';
import Button from '../atoms/Button';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/api';
import { User, Lock, Eye, EyeOff, Save } from 'lucide-react';
import toast from 'react-hot-toast';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordErrors, setPasswordErrors] = useState({});
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [showPasswords, setShowPasswords] = useState(false);

  /**
   * Update nama profil
   */
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setIsUpdatingProfile(true);
    try {
      const res = await authService.updateProfile({ name });
      updateUser({ name: res.data.data.name });
      toast.success('Profil berhasil diperbarui');
    } catch {
      toast.error('Gagal memperbarui profil');
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  /**
   * Ubah password
   */
  const handleChangePassword = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!passwordForm.currentPassword) errs.currentPassword = 'Password lama wajib diisi';
    if (!passwordForm.newPassword) errs.newPassword = 'Password baru wajib diisi';
    else if (passwordForm.newPassword.length < 6) errs.newPassword = 'Password minimal 6 karakter';
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      errs.confirmPassword = 'Konfirmasi password tidak cocok';
    }

    if (Object.keys(errs).length > 0) {
      setPasswordErrors(errs);
      return;
    }

    setIsChangingPassword(true);
    try {
      await authService.changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      toast.success('Password berhasil diubah');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setPasswordErrors({});
    } catch (error) {
      const msg = error.response?.data?.message || 'Gagal mengubah password';
      toast.error(msg);
      setPasswordErrors({ currentPassword: msg });
    } finally {
      setIsChangingPassword(false);
    }
  };

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Profil Saya</h1>
          <p className="text-gray-500 text-sm mt-1">Kelola informasi akun dan keamanan kamu</p>
        </div>

        {/* Kartu info profil */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-card p-6 mb-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-primary-600 flex items-center justify-center text-white text-xl font-bold">
              {user?.name?.charAt(0)?.toUpperCase()}
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">{user?.name}</h2>
              <p className="text-gray-500 text-sm">{user?.email}</p>
            </div>
          </div>

          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <Input
              label="Nama Lengkap"
              value={name}
              onChange={(e) => setName(e.target.value)}
              leftIcon={<User size={16} />}
              required
            />
            <Input
              label="Email"
              value={user?.email}
              disabled
              hint="Email tidak bisa diubah"
            />
            <div className="flex justify-end">
              <Button type="submit" isLoading={isUpdatingProfile} leftIcon={<Save size={15} />}>
                Simpan Profil
              </Button>
            </div>
          </form>
        </div>

        {/* Kartu ganti password */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-card p-6">
          <div className="flex items-center gap-2 mb-6">
            <Lock size={18} className="text-gray-600" />
            <h2 className="text-base font-semibold text-gray-900">Ubah Password</h2>
          </div>

          <form onSubmit={handleChangePassword} className="space-y-4">
            <Input
              label="Password Lama"
              type={showPasswords ? 'text' : 'password'}
              value={passwordForm.currentPassword}
              onChange={(e) => setPasswordForm((p) => ({ ...p, currentPassword: e.target.value }))}
              error={passwordErrors.currentPassword}
              leftIcon={<Lock size={16} />}
              rightElement={
                <button type="button" onClick={() => setShowPasswords(!showPasswords)}>
                  {showPasswords ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
              required
            />
            <Input
              label="Password Baru"
              type={showPasswords ? 'text' : 'password'}
              value={passwordForm.newPassword}
              onChange={(e) => setPasswordForm((p) => ({ ...p, newPassword: e.target.value }))}
              error={passwordErrors.newPassword}
              leftIcon={<Lock size={16} />}
              hint="Minimal 6 karakter"
              required
            />
            <Input
              label="Konfirmasi Password Baru"
              type={showPasswords ? 'text' : 'password'}
              value={passwordForm.confirmPassword}
              onChange={(e) => setPasswordForm((p) => ({ ...p, confirmPassword: e.target.value }))}
              error={passwordErrors.confirmPassword}
              leftIcon={<Lock size={16} />}
              required
            />
            <div className="flex justify-end">
              <Button type="submit" isLoading={isChangingPassword} leftIcon={<Lock size={15} />}>
                Ubah Password
              </Button>
            </div>
          </form>
        </div>
      </div>
    </MainLayout>
  );
};

export default ProfilePage;
