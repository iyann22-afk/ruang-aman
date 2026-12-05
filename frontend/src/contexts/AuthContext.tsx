import { Session, User } from '@supabase/supabase-js';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { supabase } from '../lib/supabase';
import { AdminProfile } from '../types/index';
import { apiClient } from '../services/apiClient';

interface UserProfile {
  id: string;
  auth_user_id: string;
  full_name: string | null;
  avatar_url: string | null;
}

export interface SignOutResult {
  serverRevoked: boolean;
  error?: string;
}

export interface VerifyAdminLoginResult {
  ok: boolean;
  admin?: AdminProfile;
  errorCode?: 'inactive' | 'not_registered' | 'verify_error';
}

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  loading: boolean;
  isAdmin: boolean;
  admin: AdminProfile | null;
  adminLoading: boolean;
  profile: UserProfile | null;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<SignOutResult>;
  refreshAdmin: () => Promise<AdminProfile | null>;
  verifyAndInitializeAdmin: (activeSession: Session) => Promise<VerifyAdminLoginResult>;
  completePublicOAuth: (activeSession: Session) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [admin, setAdmin] = useState<AdminProfile | null>(null);
  const [adminLoading, setAdminLoading] = useState(true);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  // Sequence counter mencegah respons lama (stale) menimpa hasil verifikasi terbaru
  const verifySeqRef = useRef(0);

  // Cek apakah user adalah admin terdaftar & aktif
  const checkAdminStatus = useCallback(
    async (accessToken?: string, options?: { initSession?: boolean }): Promise<AdminProfile | null> => {
      const seq = ++verifySeqRef.current;
      setAdminLoading(true);
      try {
        let token = accessToken;
        if (!token) {
          const { data } = await supabase.auth.getSession();
          token = data.session?.access_token;
        }

        if (!token) {
          const demoToken = localStorage.getItem('ruangaman_admin_token');
          if (demoToken) {
            try {
              const profileData = await apiClient.getAdminProfile();
              if (seq !== verifySeqRef.current) return null;
              setAdmin(profileData);
              setIsAdmin(true);
              return profileData;
            } catch {
              if (seq !== verifySeqRef.current) return null;
              localStorage.removeItem('ruangaman_admin_token');
              setAdmin(null);
              setIsAdmin(false);
              return null;
            }
          }
          if (seq !== verifySeqRef.current) return null;
          setAdmin(null);
          setIsAdmin(false);
          return null;
        }

        const apiBase = import.meta.env.VITE_API_BASE_URL || '/api/v1';
        const initParam = options?.initSession ? '?init=true' : '';
        const res = await fetch(`${apiBase}/admin/auth/verify${initParam}`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (seq !== verifySeqRef.current) return null;

        if (res.ok) {
          const json = await res.json();
          const adminData: AdminProfile = {
            id: json.admin.id,
            full_name: json.admin.full_name,
            email: json.admin.email,
            role: json.admin.role,
            is_active: json.admin.is_active,
            permissions: json.admin.permissions || [],
          };
          setIsAdmin(true);
          setAdmin(adminData);
          return adminData;
        } else {
          setIsAdmin(false);
          setAdmin(null);
          return null;
        }
      } catch (err) {
        if (seq !== verifySeqRef.current) return null;
        console.warn('[AuthContext] Gagal verifikasi status admin:', err);
        setIsAdmin(false);
        setAdmin(null);
        return null;
      } finally {
        if (seq === verifySeqRef.current) {
          setAdminLoading(false);
        }
      }
    },
    []
  );

  // Sinkronisasi profil pengguna ke backend setelah login Google berhasil
  const syncUserProfile = useCallback(async (accessToken: string, authUser: User) => {
    try {
      const apiBase = import.meta.env.VITE_API_BASE_URL || '/api/v1';

      const fullName =
        authUser.user_metadata?.full_name ||
        authUser.user_metadata?.name ||
        null;
      const avatarUrl =
        authUser.user_metadata?.avatar_url ||
        authUser.user_metadata?.picture ||
        null;

      const res = await fetch(`${apiBase}/public/profile/sync`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ full_name: fullName, avatar_url: avatarUrl }),
      });

      if (res.ok) {
        const result = await res.json();
        setProfile(result.profile as UserProfile);
      }
    } catch {
      console.warn('[AuthContext] Gagal sinkronisasi profil pengguna');
    }
  }, []);

  /**
   * Dipanggil oleh AuthCallback setelah Google OAuth selesai untuk alur login petugas.
   * Memperbarui state AuthContext secara atomik SEBELUM navigasi ke /admin/dashboard,
   * sehingga AdminLayout langsung mengenali sesi valid tanpa redirect berulang.
   */
  const verifyAndInitializeAdmin = useCallback(
    async (activeSession: Session): Promise<VerifyAdminLoginResult> => {
      const seq = ++verifySeqRef.current;
      setSession(activeSession);
      setUser(activeSession.user);
      setAdminLoading(true);
      setLoading(false);

      try {
        const apiBase = import.meta.env.VITE_API_BASE_URL || '/api/v1';
        const verifyRes = await fetch(`${apiBase}/admin/auth/verify?init=true`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${activeSession.access_token}`,
          },
        });

        if (!verifyRes.ok) {
          const resJson = await verifyRes.json().catch(() => ({}));
          if (seq === verifySeqRef.current) {
            setIsAdmin(false);
            setAdmin(null);
            setAdminLoading(false);
          }

          const isInactive =
            verifyRes.status === 403 &&
            typeof resJson.message === 'string' &&
            resJson.message.toLowerCase().includes('dinonaktifkan');

          return {
            ok: false,
            errorCode: isInactive ? 'inactive' : 'not_registered',
          };
        }

        const json = await verifyRes.json();
        const adminData: AdminProfile = {
          id: json.admin.id,
          full_name: json.admin.full_name,
          email: json.admin.email,
          role: json.admin.role,
          is_active: json.admin.is_active,
          permissions: json.admin.permissions || [],
        };

        localStorage.setItem('ruangaman_admin_last_activity', Date.now().toString());
        if (seq === verifySeqRef.current) {
          setIsAdmin(true);
          setAdmin(adminData);
          setAdminLoading(false);
        }

        // Sinkronisasi profil pengguna secara non-blocking
        void syncUserProfile(activeSession.access_token, activeSession.user);

        return { ok: true, admin: adminData };
      } catch (err) {
        console.error('[AuthContext] Gagal memverifikasi admin saat callback:', err);
        if (seq === verifySeqRef.current) {
          setIsAdmin(false);
          setAdmin(null);
          setAdminLoading(false);
        }
        return { ok: false, errorCode: 'verify_error' };
      }
    },
    [syncUserProfile]
  );

  useEffect(() => {
    // Gunakan single source of truth melalui onAuthStateChange
    // (Supabase JS v2 selalu memancarkan INITIAL_SESSION saat mount)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, nextSession) => {
      const isOnAuthCallback = window.location.pathname === '/auth/callback';

      switch (event) {
        case 'TOKEN_REFRESHED': {
          // PENTING: TOKEN_REFRESHED hanya memperbarui state session dan user.
          // TIDAK boleh memanggil touchSession() dan TIDAK mereset idle timer.
          setSession(nextSession);
          setUser(nextSession?.user ?? null);
          setLoading(false);
          break;
        }

        case 'SIGNED_OUT': {
          verifySeqRef.current++;
          setSession(null);
          setUser(null);
          setIsAdmin(false);
          setAdmin(null);
          setProfile(null);
          setAdminLoading(false);
          localStorage.removeItem('ruangaman_admin_token');
          localStorage.removeItem('ruangaman_admin_last_activity');
          sessionStorage.removeItem('auth_return_to');
          setLoading(false);
          break;
        }

        case 'INITIAL_SESSION': {
          setSession(nextSession);
          setUser(nextSession?.user ?? null);

          // Jika berada di /auth/callback, biarkan AuthCallback yang mengatur
          // verifikasi & inisialisasi sesi sekali saja tanpa race condition.
          if (isOnAuthCallback) {
            setLoading(false);
            break;
          }

          if (nextSession?.access_token && nextSession.user) {
            await checkAdminStatus(nextSession.access_token, { initSession: false });
            void syncUserProfile(nextSession.access_token, nextSession.user);
          } else {
            await checkAdminStatus();
          }
          setLoading(false);
          break;
        }

        case 'SIGNED_IN': {
          setSession(nextSession);
          setUser(nextSession?.user ?? null);

          if (isOnAuthCallback) {
            setLoading(false);
            break;
          }

          if (nextSession?.access_token && nextSession.user) {
            await checkAdminStatus(nextSession.access_token, { initSession: true });
            void syncUserProfile(nextSession.access_token, nextSession.user);
          }
          setLoading(false);
          break;
        }

        case 'USER_UPDATED': {
          setSession(nextSession);
          setUser(nextSession?.user ?? null);
          if (nextSession?.access_token && nextSession.user) {
            void syncUserProfile(nextSession.access_token, nextSession.user);
          }
          setLoading(false);
          break;
        }

        default: {
          setSession(nextSession);
          setUser(nextSession?.user ?? null);
          setLoading(false);
          break;
        }
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [checkAdminStatus, syncUserProfile]);

  const signInWithGoogle = useCallback(async () => {
    const redirectTo = `${window.location.origin}/auth/callback`;
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo,
        queryParams: {
          prompt: 'select_account',
        },
      },
    });
    if (error) {
      console.error('[AuthContext] Google sign-in error:', error.message);
      throw error;
    }
  }, []);

  const signOut = useCallback(async (): Promise<SignOutResult> => {
    let serverRevoked = true;
    let serverError: string | undefined;

    try {
      await apiClient.logoutAdmin();
    } catch (err: any) {
      serverRevoked = false;
      serverError = err?.message || 'Gagal menghubungi server untuk mencabut sesi';
      console.warn('[AuthContext] Pencabutan sesi di server gagal:', serverError);
    }

    verifySeqRef.current++;
    localStorage.removeItem('ruangaman_admin_token');
    localStorage.removeItem('ruangaman_admin_last_activity');
    sessionStorage.removeItem('auth_return_to');

    try {
      await supabase.auth.signOut();
    } catch (err: any) {
      console.error('[AuthContext] Supabase sign-out error:', err.message);
    }

    setUser(null);
    setSession(null);
    setIsAdmin(false);
    setAdmin(null);
    setProfile(null);
    setAdminLoading(false);

    return { serverRevoked, error: serverError };
  }, []);

  const completePublicOAuth = useCallback(
    async (activeSession: Session): Promise<void> => {
      setSession(activeSession);
      setUser(activeSession.user);
      setLoading(false);
      // Sinkronisasi profil dan cek apakah akun juga merupakan petugas (non-blocking untuk navigasi)
      void syncUserProfile(activeSession.access_token, activeSession.user);
      void checkAdminStatus(activeSession.access_token, { initSession: true });
    },
    [checkAdminStatus, syncUserProfile]
  );

  const refreshAdmin = useCallback(async () => {
    return checkAdminStatus(undefined, { initSession: false });
  }, [checkAdminStatus]);

  const value = useMemo(
    () => ({
      user,
      session,
      loading,
      isAdmin,
      admin,
      adminLoading,
      profile,
      signInWithGoogle,
      signOut,
      refreshAdmin,
      verifyAndInitializeAdmin,
      completePublicOAuth,
    }),
    [
      user,
      session,
      loading,
      isAdmin,
      admin,
      adminLoading,
      profile,
      signInWithGoogle,
      signOut,
      refreshAdmin,
      verifyAndInitializeAdmin,
      completePublicOAuth,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider');
  }
  return context;
}
