// src/pages/LoginPage.jsx
// Halaman login dengan email/password

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../templates/AuthLayout';
import Input from '../atoms/Input';
import Button from '../atoms/Button';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/api';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.email) errs.email = 'Email wajib diisi';
    if (!form.password) errs.password = 'Password wajib diisi';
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
      const res = await authService.login(form);
      const { token, user } = res.data.data;
      login(token, user);
      toast.success(`Selamat datang, ${user.name}! 👋`);
      navigate('/dashboard');
    } catch (error) {
      const msg = error.response?.data?.message || 'Login gagal. Coba lagi.';
      toast.error(msg);
      setErrors({ password: msg });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout title="Selamat datang kembali" subtitle="Masuk ke akun JobTracker kamu">
      <form onSubmit={handleSubmit} className="space-y-4">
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
          placeholder="••••••••"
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
          autoComplete="current-password"
        />

        <div className="flex justify-end">
          <Link to="/forgot-password" className="text-sm text-primary-600 hover:text-primary-700">
            Lupa password?
          </Link>
        </div>

        <Button type="submit" fullWidth isLoading={isLoading} size="lg">
          Masuk
        </Button>

        <p className="text-center text-sm text-gray-600">
          Belum punya akun?{' '}
          <Link to="/register" className="text-primary-600 font-medium hover:text-primary-700">
            Daftar sekarang
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default LoginPage;
