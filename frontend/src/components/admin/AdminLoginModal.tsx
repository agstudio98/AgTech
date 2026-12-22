import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ShieldAlert } from 'lucide-react';
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom';
import logoImg from '../../assets/images/Logo.png';
import { loginAdminApi, loginAdminWithGoogleApi } from '../../services/api';

const GOOGLE_CLIENT_ID = '179075373398-m4luve9oitf58ldl8ldu1ff84mk993b2.apps.googleusercontent.com';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessLogin: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onSuccessLogin
}) => {
  if (!isOpen) return null;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await loginAdminApi(email, password);
      if (res && res.token) {
        localStorage.setItem('agtech_admin_session', 'true');
        onSuccessLogin();
        onClose();
        navigate('/admin');
        return;
      }
    } catch (err: any) {
      setError(err?.message || 'No se pudo conectar con el servidor.');
      setLoading(false);
    }
  };

  const handleGoogleLogin = async (credential?: string) => {
    if (!credential) return setError('Google no devolvió una credencial válida.');
    setError('');
    setLoading(true);
    try {
      const res = await loginAdminWithGoogleApi(credential);
      if (!res?.token) throw new Error('No se pudo verificar la sesión.');
      localStorage.setItem('agtech_admin_session', 'true');
      onSuccessLogin();
      onClose();
      navigate('/admin');
    } catch (err: any) {
      setError(err?.message || 'No se pudo iniciar sesión con Google.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md glass-dark rounded-3xl p-6 sm:p-8 text-white shadow-2xl border border-white/15 z-10 text-left"
        >
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-[#0052FF]/20 border border-[#0052FF]/30 p-1 flex items-center justify-center shadow-lg shadow-[#0052FF]/30">
              <img src={logoImg} alt="AG Tech Logo" className="w-full h-full object-cover rounded-full" />
            </div>
            <div>
              <h3 className="font-extrabold text-xl">Acceso Administrador</h3>
              <p className="text-xs text-slate-400">Dashboard Operativo AG Tech</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Correo Electrónico
              </label>
              <input
                type="email"
                required
                placeholder="usuario@agtech.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-900/80 border border-slate-700 text-xs text-white focus:border-[#0052FF] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Contraseña
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-900/80 border border-slate-700 text-xs text-white focus:border-[#0052FF] focus:outline-none"
              />
            </div>

            {error && (
              <p className="text-xs text-red-400 bg-red-500/10 p-2.5 rounded-xl border border-red-500/20 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 shrink-0" /> {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-[#0052FF] hover:bg-[#0043D6] font-bold text-xs shadow-lg shadow-[#0052FF]/30 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              <span>{loading ? 'Verificando...' : 'Ingresar al Panel'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
          {import.meta.env.VITE_APK_BUILD !== 'true' && (
          <div className="mt-4 flex justify-center">
            <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
              <GoogleLogin onSuccess={(response) => handleGoogleLogin(response.credential)} onError={() => setError('No se pudo abrir Google.')} />
            </GoogleOAuthProvider>
          </div>
        )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
