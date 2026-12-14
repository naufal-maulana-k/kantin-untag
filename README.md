# Kantin Untag

Aplikasi web responsif modern untuk pemesanan makanan dan minuman di lingkungan Kantin Universitas 17 Agustus 1945 (UNTAG) Surabaya. Dibangun menggunakan **React**, **Vite**, **Tailwind CSS**, dan **React Router DOM** dengan state global yang tersinkronisasi penuh ke `localStorage`.

## Fitur Utama

- **Desain Responsif Mobile & Desktop**:
  - **Mobile (`< 768px`)**: Layout full-width natural dengan sticky header, Bottom Navigation Bar + live badge keranjang, bottom sheet filter, dan bottom sheet detail pesanan.
  - **Desktop (`>= 768px`)**: Sticky Top Navigation Bar dengan live badge keranjang, split-screen login, grid kios & menu multi-kolom, sidebar filter permanen di halaman Jelajah, centered dialog modal untuk Detail Pesanan, serta layout 2 kolom pada Keranjang, Lanjut Checkout, Checkout, Pembayaran, dan Status Pesanan.
- **Alur Pemesanan Lengkap**:
  - Login (`/`) → Beranda (`/beranda`) → Jelajah (`/jelajah`) → Detail Kios (`/detail-kios`) → Keranjang (`/keranjang`) → Lanjut Checkout (`/lanjut-checkout`) → Checkout (`/checkout`) → Pembayaran QRIS (`/pembayaran`) → Pesanan (`/pesanan` & `/pesanan?view=status`).
- **Interaksi & Persistensi**:
  - Pencarian live, quick chips, filter multi-kriteria & reset filter, varian wajib + tambahan lauk + catatan, snackbar Undo hapus item, countdown QRIS live, empty state Keranjang & Pesanan, serta kartu Pesanan Aktif di Beranda.

## Struktur Folder

```text
kantin-untag/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
├── assets/
│   ├── images/
│   │   ├── kios/
│   │   └── menu/
│   └── icons/
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── data/
│   │   └── kantinData.js
│   ├── context/
│   │   └── CartOrderContext.jsx
│   ├── components/
│   │   ├── NavbarDesktop.jsx
│   │   ├── BottomNavMobile.jsx
│   │   ├── KiosCard.jsx
│   │   ├── FilterPanel.jsx
│   │   └── OrderDetailModal.jsx
│   └── pages/
│       ├── Login.jsx
│       ├── Beranda.jsx
│       ├── Jelajah.jsx
│       ├── DetailKios.jsx
│       ├── Keranjang.jsx
│       ├── LanjutCheckout.jsx
│       ├── Checkout.jsx
│       ├── Pembayaran.jsx
│       └── Pesanan.jsx
└── README.md
```

## Menjalankan Proyek Secara Lokal

```bash
# Install dependencies
npm install

# Jalankan server pengembangan (Vite)
npm run dev

# Build untuk produksi
npm run build

# Preview hasil build produksi
npm run preview
```

## Deployment (Vercel)

File `vercel.json` sudah dikonfigurasi dengan SPA rewrite ke `/index.html` sehingga seluruh rute React Router tetap berjalan normal tanpa error 404 saat diakses langsung atau di-refresh di Vercel.
