import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import {
  CheckCircle2,
  KeyRound,
  LogOut,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { apiClient } from '../../services/apiClient.js';
import { AdminProfile } from '../../types/index.js';
import { useAuth } from '../../contexts/AuthContext.js';

export const ProfilAdmin: React.FC = () => {
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient
      .getAdminProfile()
      .then((data) => setProfile(data))
      .catch((err) => console.error('Failed to get profile', err))
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = async () => {
    try {
      const res = await signOut();
      if (res && !res.serverRevoked) {
        navigate('/admin/login?warning=revoke_failed');
      } else {
        navigate('/admin/login?notice=logged_out');
      }
    } catch {
      navigate('/admin/login');
    }
  };

  if (loading) {
    return (
      <div className="h-64 glass-panel rounded-3xl animate-pulse"></div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-black text-[#271F16] tracking-tight">Profil Petugas Satgas</h1>
        <p className="text-xs text-stone-500 mt-1">
          Informasi kredensial wewenang penanganan kekerasan dan perlindungan siswa.
        </p>
      </div>

      <div className="rounded-3xl glass-panel p-6 sm:p-8 space-y-8">
        {/* Profile Card Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 pb-6 border-b border-amber-900/10">
          <div className="w-16 h-16 rounded-2xl btn-warm-gold flex items-center justify-center font-black text-2xl shadow-lg">
            {profile?.full_name?.charAt(0) || 'A'}
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-extrabold text-[#271F16]">{profile?.full_name}</h2>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                Akun Aktif
              </span>
            </div>
            <p className="text-xs text-stone-500 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#D97706]" />
              <span>{profile?.email}</span>
            </p>
            <p className="text-xs font-extrabold text-[#B45309] uppercase tracking-wider pt-0.5">
              Role Wewenang: {profile?.role}
            </p>
          </div>
        </div>

        {/* Permissions Grid */}
        <div className="space-y-3">
          <h3 className="text-sm font-extrabold text-[#271F16] uppercase tracking-wider flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-[#D97706]" />
            <span>Hak Akses Terverifikasi Sistem</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            {profile?.permissions?.map((perm) => (
              <div
                key={perm}
                className="p-3 rounded-xl glass-subcard flex items-center gap-2 text-[#271F16] font-semibold font-mono"
              >
                <CheckCircle2 className="w-4 h-4 text-[#D97706] shrink-0" />
                <span>{perm}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Security Notice */}
        <div className="p-4 rounded-2xl bg-yellow-100/65 border border-yellow-300/80 text-xs text-amber-950 flex items-start gap-2.5">
          <ShieldCheck className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-extrabold">Perlindungan Sesi Aktif (Supabase Auth &amp; Idle Timeout):</p>
            <p className="leading-relaxed text-stone-700">
              Sesi petugas Anda dilindungi validasi server-side, enkripsi token, dan penutupan sesi otomatis setelah 15 menit tanpa interaksi.
            </p>
          </div>
        </div>

        {/* Logout Button */}
        <div className="pt-4 border-t border-amber-900/10 flex justify-end">
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-xs text-white bg-rose-600 hover:bg-rose-700 transition-colors shadow-xs cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar Sesi Petugas</span>
          </button>
        </div>
      </div>
    </div>
  );
};
