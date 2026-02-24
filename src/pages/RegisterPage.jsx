// src/pages/RegisterPage.jsx
// Halaman registrasi user baru

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../templates/AuthLayout';
import Input from '../atoms/Input';
import Button from '../atoms/Button';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/api';
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Nama wajib diisi';
    if (!form.email) errs.email = 'Email wajib diisi';
    if (!form.password) errs.password = 'Password wajib diisi';
    else if (form.password.length < 6) errs.password = 'Password minimal 6 karakter';
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Password tidak cocok';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    try {
      const res = await authService.register({
        name: form.name,
        email: form.email,
        password: form.password,
      });
      const { token, user } = res.data.data;
      login(token, user);
      toast.success('Akun berhasil dibuat! Selamat bergabung 🎉');
      navigate('/dashboard');
    } catch (error) {
      const msg = error.response?.data?.message || 'Registrasi gagal. Coba lagi.';
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout title="Buat akun baru" subtitle="Mulai lacak lamaran kerjamu sekarang">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Nama Lengkap"
          placeholder="Nama Kamu"
          value={form.name}
          onChange={(e) => handleChange('name', e.target.value)}
          error={errors.name}
          leftIcon={<User size={16} />}
          required
        />
        <Input
          label="Email"
          type="email"
          placeholder="kamu@email.com"
          value={form.email}
          onChange={(e) => handleChange('email', e.target.value)}
          error={errors.email}
          leftIcon={<Mail size={16} />}
          required
          autoComplete="email"
        />
        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="Minimal 6 karakter"
          value={form.password}
          onChange={(e) => handleChange('password', e.target.value)}
          error={errors.password}
          leftIcon={<Lock size={16} />}
          rightElement={
            <button type="button" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          }
          required
        />
        <Input
          label="Konfirmasi Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="Ulangi password"
          value={form.confirmPassword}
          onChange={(e) => handleChange('confirmPassword', e.target.value)}
          error={errors.confirmPassword}
          leftIcon={<Lock size={16} />}
          required
        />

        <Button type="submit" fullWidth isLoading={isLoading} size="lg">
          Buat Akun
        </Button>

        <p className="text-center text-sm text-gray-600">
          Sudah punya akun?{' '}
          <Link to="/login" className="text-primary-600 font-medium hover:text-primary-700">
            Masuk
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default RegisterPage;
