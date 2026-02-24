# 💼 JobTracker — Aplikasi Pelacak Lamaran Kerja

Aplikasi full-stack untuk membantu pencari kerja melacak semua lamaran yang sudah dikirim, status terkini, dan memverifikasi apakah sebuah panggilan interview itu asli atau scam.

---

## 🏗️ Arsitektur

```
job-tracker/
├── backend/                   # Express.js + MongoDB
│   ├── config/
│   │   └── database.js        # Konfigurasi koneksi MongoDB
│   ├── controllers/
│   │   ├── authController.js         # Logic autentikasi
│   │   └── jobApplicationController.js # Logic CRUD lamaran
│   ├── middleware/
│   │   ├── auth.js            # Middleware JWT protect
│   │   └── errorHandler.js    # Global error handler
│   ├── models/
│   │   ├── User.js            # Schema user MongoDB
│   │   └── JobApplication.js  # Schema lamaran MongoDB
│   ├── routes/
│   │   ├── authRoutes.js      # Route autentikasi
│   │   └── applicationRoutes.js # Route CRUD lamaran
│   ├── utils/
│   │   ├── jwt.js             # Helper JWT
│   │   └── response.js        # Standardisasi response API
│   └── server.js              # Entry point Express
│
└── frontend/                  # React.js + TailwindCSS
    └── src/
        ├── atoms/             # 🔬 Atomic Design - Level 1
        │   ├── Button.jsx
        │   ├── Input.jsx
        │   ├── Select.jsx     # (termasuk Badge, Spinner, EmptyState)
        │   └── Textarea.jsx
        ├── molecules/         # 🧬 Atomic Design - Level 2
        │   ├── StatusBadge.jsx
        │   ├── StatCard.jsx
        │   ├── Modal.jsx
        │   └── ConfirmDialog.jsx
        ├── organisms/         # 🦠 Atomic Design - Level 3
        │   ├── ApplicationForm.jsx   # Form lengkap tambah/edit
        │   ├── ApplicationTable.jsx  # Tabel dengan filter, sort, pagination
        │   └── Navbar.jsx
        ├── templates/         # 📐 Atomic Design - Level 4
        │   ├── MainLayout.jsx # Layout dengan navbar
        │   └── AuthLayout.jsx # Layout split-panel untuk auth
        ├── pages/             # 📄 Atomic Design - Level 5
        │   ├── DashboardPage.jsx
        │   ├── LoginPage.jsx
        │   ├── RegisterPage.jsx
        │   └── ProfilePage.jsx
        ├── hooks/
        │   └── useApplications.js  # Custom hooks data lamaran
        ├── services/
        │   └── api.js         # Axios service layer
        ├── context/
        │   └── AuthContext.jsx # Global auth state
        └── utils/
            └── constants.js   # Konstanta + formatter functions
```

---

## 🚀 Cara Menjalankan

### Prasyarat
- Node.js >= 18
- MongoDB (lokal atau MongoDB Atlas)

### 1. Setup Backend

```bash
cd backend
cp .env.example .env
# Edit .env: isi MONGODB_URI dan JWT_SECRET

npm install
npm run dev  # atau: npm start
```

Backend berjalan di: `http://localhost:5000`

### 2. Setup Frontend

```bash
cd frontend
cp .env.example .env
# VITE_API_URL sudah default ke http://localhost:5000/api

npm install
npm run dev
```

Frontend berjalan di: `http://localhost:3000`

---

## 🔌 API Endpoints

### Autentikasi
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| POST | `/api/auth/register` | Registrasi user baru |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Data user yang login |
| PUT | `/api/auth/profile` | Update nama |
| PUT | `/api/auth/change-password` | Ubah password |

### Lamaran Kerja (Semua butuh JWT token)
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/applications` | List lamaran (dengan filter, sort, pagination) |
| GET | `/api/applications/stats` | Statistik dashboard |
| POST | `/api/applications` | Tambah lamaran baru |
| GET | `/api/applications/:id` | Detail lamaran |
| PUT | `/api/applications/:id` | Update lamaran |
| PATCH | `/api/applications/:id/status` | Quick update status |
| DELETE | `/api/applications/:id` | Hapus lamaran |

---

## ✨ Fitur Utama

- **Dashboard Statistik** — Total lamaran, ongoing, interview, offer, rejected, dan tidak direspons >30 hari
- **CRUD Lamaran** — Tambah, edit, hapus dengan form yang lengkap
- **Quick Status Update** — Klik badge status di tabel untuk ganti status langsung
- **Filter & Search** — Filter berdasarkan status, cari berdasarkan nama perusahaan/posisi
- **Sorting** — Sort berdasarkan nama perusahaan atau tanggal apply
- **Pagination** — Data dibagi per halaman
- **Sumber Lamaran** — Bedakan apply via website (dengan URL) atau email (dengan alamat email)
- **Estimasi Gaji** — Input range gaji dengan pilihan mata uang
- **Status History** — Riwayat perubahan status tersimpan otomatis
- **Proteksi JWT** — Setiap user hanya bisa akses data miliknya sendiri

---

## 🎨 Atomic Design Structure

```
Atoms → Molecules → Organisms → Templates → Pages
Button    StatusBadge  ApplicationForm  MainLayout   DashboardPage
Input     StatCard     ApplicationTable AuthLayout   LoginPage
Select    Modal        Navbar                        RegisterPage
Textarea  ConfirmDialog                              ProfilePage
```

---

## 🛡️ Keamanan

- Password di-hash dengan **bcrypt** (cost factor 12)
- Autentikasi menggunakan **JWT** dengan expiry 7 hari
- Setiap endpoint data dilindungi middleware auth
- User hanya bisa akses lamaran **milik sendiri** (query filter by userId)
- CORS dikonfigurasi hanya untuk frontend URL yang ditentukan
