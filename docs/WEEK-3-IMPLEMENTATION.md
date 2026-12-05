# LAPORAN IMPLEMENTASI MINGGU 3 (WEEK 3 IMPLEMENTATION REPORT)
## RUANGAMAN — INTEGRASI SUPABASE, GOOGLE OAUTH, RBAC, SESSION SECURITY & DEPLOYMENT VERCEL

---

## 1. IDENTITAS PROYEK & TAUTAN WEB

| Komponen | Keterangan / Tautan |
|---|---|
| **Nama Aplikasi** | **RUANGAMAN** — Platform Pelaporan & Pendampingan Kasus Perundungan dan Kekerasan di Lingkungan Pendidikan |
| **Tahap Pengembangan** | Minggu 3 — Integrasi Database Cloud, Autentikasi OAuth, Keamanan Sistem & Deployment |
| **Repository GitHub** | `https://github.com/iyann22-afk/ruang-aman` |
| **Branch Kerja** | `feat/week-3-supabase-google-vercel` |
| **Commit Terakhir** | `a333d1e` (`security: remediate vulnerable dependencies safely`) |
| **Link Web Frontend (Vercel Preview)** | `[ISI_LINK_VERCEL_PREVIEW_FRONTEND_ANDA_DI_SINI]` *(contoh format: `https://ruangaman-frontend-<hash>-iyann22-afk.vercel.app` — ambil dari dashboard Vercel project `ruangaman-frontend`)* |
| **Link Web Frontend (Target Production)** | `https://ruangaman-frontend.vercel.app` *(aktif setelah merge branch ke `main`)* |
| **Link Backend REST API (Vercel)** | `https://ruangaman-backend.vercel.app` |
| **Link Health Check API (Terverifikasi 200 OK)** | `https://ruangaman-backend.vercel.app/api/v1/health` |
| **URL Pengembangan Lokal** | Frontend: `http://localhost:5173` \| Backend: `http://localhost:4000` |

---

## 2. IKHTISAR PEKERJAAN MINGGU 3

Melanjutkan pondasi Minggu 1 (desain & user flow) dan Minggu 2 (aplikasi full-stack dengan *Mock Repository*), pada tahap **Minggu 3** sistem **RUANGAMAN** telah diintegrasikan secara penuh ke layanan cloud produksi/preview serta diperkuat keamanannya:

1. **Integrasi Supabase PostgreSQL & Storage Private:** Implementasi lapisan repository produksi (`SupabaseReportRepository`, `SupabaseCounselingRepository`, `SupabaseEducationRepository`, `SupabaseAdminRepository`, `SupabaseUserProfileRepository`) yang menggantikan *Mock Repository* secara transparan via `RepositoryFactory` (`USE_SUPABASE=true`), serta penyimpanan file bukti laporan pada bucket privat `report-evidences` dengan akses berbasis *Signed URL* berbatas waktu (1 jam).
2. **Autentikasi Google OAuth & Sinkronisasi Profil:** Penambahan alur Google OAuth melalui Supabase Auth (`/auth/callback`) dan sinkronisasi profil pengguna (`POST /api/v1/public/profile/sync`), serta penautan akun petugas sekolah ke tabel `admins`.
3. **Role-Based Access Control (RBAC) & Manajemen Petugas:** Pemisahan hak akses ketat untuk 3 peran internal (`super_admin`, `case_manager`, `counselor`), isolasi data dashboard konselor agar hanya melihat kasus yang ditugaskan kepadanya, serta halaman baru `/admin/petugas` untuk pengelolaan akun petugas.
4. **Keamanan Sesi Admin (15 Menit Idle Timeout & Fail-Closed RPC):** Pencatatan sesi aktif di tabel `admin_sessions`, pemisahan endpoint validasi read-only (`/admin/auth/verify`) dan pembaruan aktivitas (`/admin/auth/heartbeat`, `/admin/auth/init`), peringatan idle pada menit ke-13, *auto-logout* pada menit ke-15, dan pencabutan sesi persisten saat logout atau penonaktifan petugas.
5. **Logika Bisnis End-to-End (Penugasan Atomik & Konseling):** Penugasan kasus ke Guru BK secara atomik menggunakan transaksi PostgreSQL (`assign_report_with_history`), pencatatan audit trail penugasan privat (`report_assignment_histories`), perlindungan tautan rapat konseling online hingga booking terkonfirmasi, serta halaman `/admin/jadwal-konseling`.
6. **Konfigurasi Deployment Vercel & Audit Keamanan Dependency:** Penyiapan konfigurasi dual-project Vercel (`frontend/vercel.json`, `backend/vercel.json`, allowlist CORS Vercel Preview), serta remediasi menyeluruh terhadap 7 kerentanan dependency (`vitest`, `zod`, `react-router`) hingga mencapai **0 vulnerabilities** tanpa regresi.

---

## 3. ARSITEKTUR & PERUBAHAN DATABASE (MIGRATION `0002` – `0007`)

Skema PostgreSQL di Supabase diperluas melalui 6 file migrasi tambahan pada direktori `database/migrations/`:

| File Migrasi | Ringkasan Perubahan Skema & Fungsi Database |
|---|---|
| `0002_week3_additions.sql` | Membuat tabel `user_profiles` (terhubung ke `auth.users`), menambahkan kolom `reports.reporter_user_id`, penyesuaian nullable `counseling_slots.counselor_admin_id`, serta kebijakan RLS & Storage bucket. |
| `0003_admin_sessions_and_management.sql` | Membuat tabel `admin_sessions` dengan unique constraint pada `session_token_hash`, serta fungsi RPC `touch_admin_session` dan `validate_admin_session` (menggunakan row lock `FOR UPDATE` dan batas idle 15 menit). |
| `0004_counseling_slot_time_guard.sql` | Memperbarui fungsi `book_counseling_slot` agar menolak pemesanan pada slot jadwal yang sudah dimulai atau telah lewat. |
| `0005_report_assignments.sql` | Membuat tabel `report_assignment_histories` beserta indeks dan proteksi RLS untuk mencatat riwayat penugasan kasus dari `super_admin` / `case_manager` ke `counselor`. |
| `0006_atomic_report_assignment.sql` | Membuat fungsi RPC `assign_report_with_history` (`SECURITY INVOKER`, akses eksklusif `service_role`) agar pembaruan `assigned_admin_id` dan pencatatan histori penugasan berjalan secara atomik (ACID). |
| `0007_lock_assignment_admins.sql` | Memperkuat fungsi `assign_report_with_history` dengan penguncian baris admin untuk mencegah *race condition* jika status/peran petugas berubah bersamaan saat penugasan. |

---

## 4. FITUR & IMPLEMENTASI KEAMANAN MINGGU 3

### 4.1. Pembaruan Halaman Frontend (`frontend/src/pages/`)
Seluruh rute publik dan admin Minggu 1–2 tetap dipertahankan dan diperluas dengan halaman serta komponen berikut:

| Route | Komponen | Pembaruan / Fitur Baru Minggu 3 |
|---|---|---|
| `/auth/callback` | `AuthCallback.tsx` | Menangani callback login Google OAuth dari Supabase Auth, sinkronisasi profil pengguna (`POST /public/profile/sync`), verifikasi status admin, dan pengalihan ke dashboard atau halaman tujuan. |
| `/admin/login` | `LoginAdmin.tsx` | Login Google OAuth untuk petugas terdaftar, penanganan parameter notice/peringatan sesi (`?notice=logged_out`, `?warning=revoke_failed`, timeout idle), serta pembatasan demo login hanya untuk environment non-production (`ENABLE_DEMO_AUTH`). |
| `/admin/dashboard` | `DashboardAdmin.tsx` | Data ringkasan langsung dari Supabase dengan isolasi peran: `counselor` hanya menerima statistik dan daftar kasus yang memiliki `assigned_admin_id` miliknya sendiri. |
| `/admin/laporan/:id` | `DetailLaporan.tsx` | Akses lampiran bukti privat via Signed URL sementara (`/evidences/:evidenceId/url`), panel penugasan laporan ke Guru BK (`PATCH /reports/:id/assign`), dan linimasa audit riwayat penugasan privat (`GET /reports/:id/assignment-history`). |
| `/admin/petugas` | `ManajemenPetugas.tsx` | *(Baru — Khusus `super_admin`)* Melihat daftar petugas, mendaftarkan petugas baru, mengubah role (`super_admin`, `case_manager`, `counselor`), serta mengaktifkan/menonaktifkan akun petugas (sekaligus mencabut sesi aktifnya). |
| `/admin/jadwal-konseling` | `JadwalKonseling.tsx` | *(Baru — Admin/Konselor)* Mengelola dan membuat slot jadwal konseling tatap muka (*offline*) maupun daring (*online*). `counselor` hanya mengelola jadwalnya sendiri, sedangkan `super_admin` dan `case_manager` dapat memilih Guru BK target. |
| `/pendampingan` | `Pendampingan.tsx` | Daftar jadwal konseling publik menyembunyikan `meeting_link` (`null`) sampai pemesanan berhasil dibuat, lalu mengembalikan tautan rapat daring hanya kepada pemesan yang berhasil melakukan booking. |

### 4.2. Matriks Hak Akses RBAC (`backend/src/routes/v1/admin.routes.ts`)

| Fitur / Endpoint | `super_admin` | `case_manager` | `counselor` |
|---|---|---|---|
| Ringkasan Dashboard & Daftar Kasus | Semua kasus | Semua kasus | Hanya kasus yang ditugaskan ke dirinya (`assigned_admin_id`) |
| Ubah Status & Catatan Kasus | Ya | Ya | Ya (khusus kasus miliknya) |
| Penugasan Kasus ke Guru BK & Lihat Histori Penugasan | Ya | Ya | Tidak |
| Lihat Audit Trail Global (`/status-history`) | Ya | Ya | Tidak |
| Kelola Jadwal Konseling (`/counseling-slots`) | Semua Guru BK | Semua Guru BK | Hanya slot miliknya sendiri |
| Manajemen Petugas (`/petugas`) | Ya | Tidak | Tidak |

### 4.3. Keamanan Sesi & Audit Dependency
- **Session Idle Timeout 15 Menit (`AdminLayout.tsx`, `AuthContext.tsx`, `session.service.ts`):**
  - Peringatan muncul pada menit ke-13 (`WARNING_TIMEOUT_MS = 13 * 60 * 1000`), dan logout otomatis berjalan pada menit ke-15 (`IDLE_TIMEOUT_MS = 15 * 60 * 1000`).
  - Pembaruan aktivitas ke backend melalui `POST /api/v1/admin/auth/heartbeat` di-throttle maksimal 1x per menit saat ada interaksi pengguna.
  - Event `TOKEN_REFRESHED` dari Supabase Auth tidak memperpanjang waktu idle atau memanggil `touchSession()`.
  - Validasi RPC `touch_admin_session` dan `validate_admin_session` menerapkan prinsip *fail-closed* pada mode Supabase/production.
- **Remediasi Kerentanan Dependency (Commit `a333d1e`):**
  - `vitest`: `^3.0.5` → `^5.1.2` (mengatasi 2 *Critical* & 1 *Moderate* pada `tinypool`, `vitest`, `@vitest/mocker`).
  - `zod` (backend & frontend): `^3.24.2` → `^4.6.7` menggunakan entrypoint kompatibilitas `zod/v3` (mengatasi 2 *High* `GHSA-mrhx-c7xc-m3w5`).
  - `react-router-dom` `^6.28.2` → `react-router` `^7.18.7` + `@hookform/resolvers` `^7.0.9` (mengatasi 2 *Moderate* pada `react-router` / `react-router-dom`).

---

## 5. DAFTAR ENDPOINT API BARU MINGGU 3

Selain endpoint Minggu 2 yang dipertahankan di `/api/v1`, berikut endpoint baru yang ditambahkan pada Minggu 3:

| Method | Endpoint | Wewenang | Deskripsi |
|---|---|---|---|
| `POST` | `/api/v1/public/profile/sync` | Supabase Bearer Token | Sinkronisasi data profil pengguna Google (`full_name`, `avatar_url`) ke tabel `user_profiles`. |
| `POST` | `/api/v1/admin/auth/init` | Admin Auth | Inisialisasi sesi aktif admin saat proses login awal (`SIGNED_IN`). |
| `GET` | `/api/v1/admin/auth/verify` | Admin Auth | Verifikasi status admin & validasi sesi secara *read-only* (inisialisasi opsional via `?init=true`). |
| `POST` | `/api/v1/admin/auth/heartbeat` | Admin Auth | Memperbarui `last_activity_at` sesi aktif ketika pengguna berinteraksi di panel admin. |
| `POST` | `/api/v1/admin/auth/logout` | Admin Auth | Mencabut sesi aktif di tabel `admin_sessions` secara persisten. |
| `PATCH` | `/api/v1/admin/reports/:id/assign` | `super_admin`, `case_manager` | Menugaskan kasus ke Guru BK secara atomik dan mencatat histori penugasan. |
| `GET` | `/api/v1/admin/reports/:id/assignment-history` | `super_admin`, `case_manager` | Mengambil riwayat audit penugasan internal suatu laporan. |
| `GET` | `/api/v1/admin/reports/:id/evidences/:evidenceId/url` | Admin Auth (sesuai akses kasus) | Menghasilkan Signed URL sementara (1 jam) untuk mengakses file bukti di bucket `report-evidences`. |
| `GET` | `/api/v1/admin/counseling-slots` | `super_admin`, `case_manager`, `counselor` | Mengambil daftar jadwal konseling untuk panel pengelolaan admin/konselor. |
| `POST` | `/api/v1/admin/counseling-slots` | `super_admin`, `case_manager`, `counselor` | Membuat slot jadwal konseling baru (`offline` / `online`). |
| `GET` | `/api/v1/admin/counseling-counselors` | `super_admin`, `case_manager` | Mengambil daftar Guru BK aktif untuk dropdown pemilihan penjadwalan/penugasan. |
| `GET` | `/api/v1/admin/petugas` | `super_admin` | Melihat seluruh daftar akun petugas (`admins`). |
| `POST` | `/api/v1/admin/petugas` | `super_admin` | Menambahkan akun petugas baru beserta peran (*role*). |
| `PATCH` | `/api/v1/admin/petugas/:id/role` | `super_admin` | Mengubah peran petugas. |
| `PATCH` | `/api/v1/admin/petugas/:id/status` | `super_admin` | Mengaktifkan atau menonaktifkan petugas dan mencabut sesi aktifnya. |

---

## 6. HASIL PENGUJIAN, BUILD & AUDIT KEAMANAN TERBARU

Seluruh verifikasi dijalankan ulang setelah perubahan terakhir (commit `a333d1e`):

### 6.1. Backend Automated Testing (`npm test --prefix backend`)
Pengujian menggunakan **Vitest v5.1.2** + **Supertest**:
```text
Test Files  10 passed (10)
     Tests  158 passed (158)
```
Cakupan 10 file pengujian:
1. `health.test.ts` — Health check API
2. `public.test.ts` — Pelaporan publik, tracking, edukasi, konseling
3. `admin.test.ts` — Login, dashboard, manajemen laporan, status history, profil
4. `cors.test.ts` — Kebijakan CORS lokal & origin Vercel Preview
5. `repository-factory.test.ts` — Switching Mock vs Supabase repository
6. `hardening.test.ts` — Proteksi produksi, blokir demo login di production, keamanan storage
7. `access-control-and-sessions.test.ts` — RBAC 3 peran, Google auth linking, idle timeout 15 menit, heartbeat, pencabutan sesi, fail-closed RPC
8. `counseling-slot.test.ts` — Validasi slot konseling & guard waktu slot
9. `report-assignment-and-business-logic.test.ts` — Logika penugasan kasus, privasi link meeting online, histori penugasan
10. `atomic-assignment.test.ts` — Pengujian transaksi atomik penugasan laporan & penguncian baris admin

### 6.2. Verifikasi Build
- **Backend Build (`npm run build --prefix backend`):** `tsc` selesai tanpa error TypeScript (exit code `0`).
- **Frontend Type Check & Build (`tsc -b && vite build`):** `vite v6.4.6` memproses `1913 modules` dan menghasilkan bundle produksi pada `frontend/dist/` tanpa error (exit code `0`).

### 6.3. Audit Keamanan Dependency (`npm audit`)
- **Root (`/`):** `found 0 vulnerabilities`
- **Backend (`/backend`):** `found 0 vulnerabilities` *(turun dari 4 kerentanan)*
- **Frontend (`/frontend`):** `found 0 vulnerabilities` *(turun dari 3 kerentanan)*

### 6.4. Verifikasi Endpoint Deployment
- `GET https://ruangaman-backend.vercel.app/api/v1/health` → **HTTP 200 OK** (`{"success":true,"message":"RUANGAMAN API is running","version":"1.0.0"}`).

---

## 7. LAMPIRAN DOKUMENTASI / SCREENSHOT PENGUJIAN

> [!NOTE]
> Bagian di bawah ini disiapkan sebagai tempat penempatan tangkapan layar (*screenshot*) hasil uji coba langsung di browser dan dashboard layanan cloud. Ganti kotak placeholder dengan gambar *screenshot* asli Anda.

### Gambar 3.1 — Halaman Beranda Website RUANGAMAN (Vercel Preview)
- **URL yang diakses:** `[ISI_LINK_VERCEL_PREVIEW_FRONTEND_ANDA]/`
- **Yang ditampilkan:** Tampilan halaman utama (`Beranda`) pada browser melalui link deployment Vercel, menampilkan navigasi, animasi hero, tombol Buat Laporan/Lacak, dan tombol Login Google.

```text
[ TEMPEL SCREENSHOT HALAMAN BERANDA WEB (VERCEL) DI SINI ]
```

---

### Gambar 3.2 — Pengujian Formulir Buat Laporan & Penyimpanan ke Supabase
- **URL yang diakses:** `[ISI_LINK_VERCEL_PREVIEW_FRONTEND_ANDA]/lapor`
- **Yang ditampilkan:** Pengiriman laporan (mode anonim/teridentifikasi) lengkap dengan unggah lampiran bukti hingga muncul halaman sukses berisi Kode Pelacakan unik (`RA-2026-XXXXXX`).

```text
[ TEMPEL SCREENSHOT HASIL SUBMIT LAPORAN & KODE TRACKING DI SINI ]
```

---

### Gambar 3.3 — Pengujian Lacak Laporan Publik (`Zero-Authentication Tracking`)
- **URL yang diakses:** `[ISI_LINK_VERCEL_PREVIEW_FRONTEND_ANDA]/lacak`
- **Yang ditampilkan:** Hasil pelacakan menggunakan kode unik yang menampilkan status progres dan catatan publik dari petugas tanpa membocorkan identitas pelapor.

```text
[ TEMPEL SCREENSHOT HALAMAN LACAK LAPORAN DI SINI ]
```

---

### Gambar 3.4 — Pengujian Autentikasi Google OAuth & Login Admin
- **URL yang diakses:** `[ISI_LINK_VERCEL_PREVIEW_FRONTEND_ANDA]/admin/login`
- **Yang ditampilkan:** Portal login petugas menggunakan tombol **Masuk dengan Google** serta proses autentikasi akun Google yang terhubung dengan Supabase Auth.

```text
[ TEMPEL SCREENSHOT LOGIN ADMIN / GOOGLE OAUTH DI SINI ]
```

---

### Gambar 3.5 — Dashboard Admin & Isolasi Data Berbasis Role (RBAC)
- **URL yang diakses:** `[ISI_LINK_VERCEL_PREVIEW_FRONTEND_ANDA]/admin/dashboard`
- **Yang ditampilkan:** Ringkasan statistik kasus dari database Supabase, daftar laporan terbaru, serta indikator sesi aktif petugas (`super_admin` / `case_manager` / `counselor`).

```text
[ TEMPEL SCREENSHOT DASHBOARD ADMIN DI SINI ]
```

---

### Gambar 3.6 — Detail Laporan, Penugasan Kasus ke Guru BK & Signed URL Bukti
- **URL yang diakses:** `[ISI_LINK_VERCEL_PREVIEW_FRONTEND_ANDA]/admin/laporan/:id`
- **Yang ditampilkan:** Halaman detail kasus yang memuat formulir penugasan Guru BK, riwayat audit penugasan privat, pembaruan status, serta lampiran bukti yang dibuka melalui Signed URL Supabase Storage (`report-evidences`).

```text
[ TEMPEL SCREENSHOT DETAIL LAPORAN & PENUGASAN KASUS DI SINI ]
```

---

### Gambar 3.7 — Manajemen Petugas (`Super Admin`) & Jadwal Konseling BK
- **URL yang diakses:** `[ISI_LINK_VERCEL_PREVIEW_FRONTEND_ANDA]/admin/petugas` dan `/admin/jadwal-konseling`
- **Yang ditampilkan:** Tabel manajemen akun petugas (pengaturan role dan status aktif/nonaktif) serta pengelolaan slot jadwal konseling Guru BK.

```text
[ TEMPEL SCREENSHOT MANAJEMEN PETUGAS / JADWAL KONSELING DI SINI ]
```

---

### Gambar 3.8 — Database Supabase (Tabel & Storage Bucket `report-evidences`)
- **URL yang diakses:** Supabase Dashboard (`Table Editor` & `Storage`)
- **Yang ditampilkan:** Data laporan/admin/sesi yang tersimpan permanen di tabel PostgreSQL Supabase serta bucket privat `report-evidences`.

```text
[ TEMPEL SCREENSHOT SUPABASE TABLE EDITOR & STORAGE BUCKET DI SINI ]
```

---

### Gambar 3.9 — Vercel Deployment & Backend API Health Check
- **URL yang diakses:** Vercel Dashboard & `https://ruangaman-backend.vercel.app/api/v1/health`
- **Yang ditampilkan:** Status deployment project Frontend dan Backend di Vercel (Preview/Production) beserta respons JSON `200 OK` dari endpoint `/api/v1/health`.

```text
[ TEMPEL SCREENSHOT VERCEL DEPLOYMENT & API HEALTH CHECK DI SINI ]
```

---

### Gambar 3.10 — Hasil Pengujian Otomatis Backend (`158/158 Passed`) & `npm audit` (`0 Vulnerabilities`)
- **Perintah:** `npm test --prefix backend` dan `npm audit`
- **Yang ditampilkan:** Tangkapan layar terminal yang menunjukkan seluruh 10 file pengujian (158 test) lulus dan hasil audit keamanan dependency bersih (`0 vulnerabilities`).

```text
[ TEMPEL SCREENSHOT TERMINAL HASIL TEST 158 PASSED & NPM AUDIT 0 VULN DI SINI ]
```

---

## 8. KESIMPULAN MINGGU 3

Pada akhir Minggu 3, aplikasi **RUANGAMAN** telah bertransisi penuh dari purwarupa lokal (*mock in-memory*) menjadi sistem web full-stack terintegrasi berbasis cloud dengan:
1. **Persistensi Data & File Cloud** melalui Supabase PostgreSQL (9+ tabel inti & audit) dan Supabase Storage privat (`report-evidences`).
2. **Autentikasi & Otorisasi Kuat** menggunakan Google OAuth, RBAC 3 tingkat (`super_admin`, `case_manager`, `counselor`), dan keamanan sesi idle 15 menit yang *fail-closed*.
3. **Kualitas & Keamanan Terverifikasi** melalui 158 automated tests (100% lulus), kompilasi build frontend & backend bersih, deployment Vercel aktif untuk API backend serta preview frontend, dan **0 kerentanan dependency**.
