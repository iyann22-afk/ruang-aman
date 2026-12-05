import { Session } from '@supabase/supabase-js';
import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

/**
 * Menunggu Supabase menyelesaikan pertukaran kode PKCE (?code=...)
 * atau hash token (#access_token=...) sebelum mengambil keputusan navigasi.
 */
async function waitForOAuthSession(timeoutMs = 10000): Promise<Session | null> {
  const { data, error } = await supabase.auth.getSession();
  if (error) {
    throw error;
  }
  if (data.session) {
    return data.session;
  }

  const searchParams = new URLSearchParams(window.location.search);
  const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
  const hasOAuthPayload =
    searchParams.has('code') ||
    hashParams.has('access_token') ||
    hashParams.has('refresh_token');

  if (!hasOAuthPayload) {
    return null;
  }

  return new Promise<Session | null>((resolve) => {
    let settled = false;

    const finish = (resolvedSession: Session | null) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      subscription.unsubscribe();
      resolve(resolvedSession);
    };

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (nextSession) {
        finish(nextSession);
      }
    });

    const timer = window.setTimeout(async () => {
      const { data: latest } = await supabase.auth.getSession();
      finish(latest.session ?? null);
    }, timeoutMs);
  });
}

/**
 * Halaman Callback OAuth Google
 * Route: /auth/callback
 */
export default function AuthCallback() {
  const navigate = useNavigate();
  const { verifyAndInitializeAdmin, completePublicOAuth } = useAuth();
  const processed = useRef(false);

  useEffect(() => {
    if (processed.current) return;
    processed.current = true;

    const handleCallback = async () => {
      const returnTo = sessionStorage.getItem('auth_return_to') || '/';
      const isAdminFlow = returnTo.startsWith('/admin');

      try {
        // Cek apakah Google / Supabase mengembalikan error (misal pengguna membatalkan login)
        const searchParams = new URLSearchParams(window.location.search);
        const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
        const oauthError = searchParams.get('error') || hashParams.get('error');
        if (oauthError) {
          sessionStorage.removeItem('auth_return_to');
          navigate(isAdminFlow ? '/admin/login?error=auth_failed' : '/', { replace: true });
          return;
        }

        // Tunggu hingga pertukaran token OAuth selesai sepenuhnya
        const activeSession = await waitForOAuthSession();

        sessionStorage.removeItem('auth_return_to');

        if (!activeSession) {
          navigate(isAdminFlow ? '/admin/login?error=auth_failed' : '/', { replace: true });
          return;
        }

        // Jika login berasal dari Portal Petugas (/admin/login)
        if (isAdminFlow) {
          const result = await verifyAndInitializeAdmin(activeSession);

          if (!result.ok) {
            await supabase.auth.signOut();
            navigate(`/admin/login?error=${result.errorCode || 'not_registered'}`, {
              replace: true,
            });
            return;
          }

          navigate(returnTo, { replace: true });
          return;
        }

        // Alur login pengguna publik biasa: sinkronisasi profil & cek status petugas secara non-blocking
        await completePublicOAuth(activeSession);
        navigate(returnTo, { replace: true });
      } catch (err) {
        console.error('[AuthCallback] Unexpected error:', err);
        sessionStorage.removeItem('auth_return_to');
        navigate(isAdminFlow ? '/admin/login?error=auth_failed' : '/', { replace: true });
      }
    };

    void handleCallback();
  }, [navigate, verifyAndInitializeAdmin, completePublicOAuth]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1E1912] via-[#2C2215] to-[#78350F] px-4">
      <div className="glass-panel-dark rounded-3xl p-8 sm:p-10 text-center text-white max-w-md w-full space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16">
          <svg
            className="animate-spin w-12 h-12 text-[#FACC15]"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        </div>
        <h2 className="text-xl font-bold">Memproses masuk…</h2>
        <p className="text-sm text-amber-200/80">
          Mohon tunggu sebentar, kami sedang menyelesaikan autentikasi Google Anda.
        </p>
      </div>
    </div>
  );
}
