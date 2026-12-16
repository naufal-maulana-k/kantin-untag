import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import NavbarDesktop from '../components/NavbarDesktop';
import BottomNavMobile from '../components/BottomNavMobile';
import KiosCard from '../components/KiosCard';
import { kiosPilihan } from '../data/kantinData';
import { useCartOrder } from '../context/CartOrderContext';

const CATEGORIES = [
  {
    label: 'Makanan',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 11h16M5 11a7 7 0 0114 0M4 15h16M5 15v2a2 2 0 002 2h10a2 2 0 002-2v-2"
      />
    )
  },
  {
    label: 'Mie & Bakso',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 12h16a8 8 0 01-16 0zM9 12V6m3 6V5m3 7V7M7 6l10-2"
      />
    )
  },
  {
    label: 'Ayam Penyet',
    icon: (
      <>
        <rect x="4" y="6" width="16" height="10" rx="2" />
        <path strokeLinecap="round" d="M8 19h8M7 11h10" />
      </>
    )
  },
  {
    label: 'Minuman',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 7h10v7a4 4 0 01-4 4h-2a4 4 0 01-4-4V7zM16 9h2a2 2 0 010 4h-2M6 20h10"
      />
    )
  },
  {
    label: 'Camilan',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 16c0-4.5 3.1-8 7-8s7 3.5 7 8H5zM9 9l1 7m5-7l-1 7"
      />
    )
  }
];

export default function Beranda() {
  const navigate = useNavigate();
  const { activeOrder } = useCartOrder();
  const [search, setSearch] = useState('');

  const filteredKios = useMemo(() => {
    const keyword = search.toLowerCase().trim();
    if (!keyword) return kiosPilihan;
    return kiosPilihan.filter(
      (kios) =>
        kios.nama.toLowerCase().includes(keyword) ||
        kios.menu.toLowerCase().includes(keyword)
    );
  }, [search]);

  const activeKiosShort = activeOrder
    ? (activeOrder.kios || 'Kantin 2').split(' - ')[0]
    : '';

  return (
    <div className="min-h-screen bg-[#f4f4f5] flex flex-col">
      <NavbarDesktop />

      {/* Mobile Sticky Header + Search */}
      <div className="md:hidden sticky top-0 z-20 bg-[#f4f4f5] pb-2">
        <header className="header-gradient relative px-5 pt-5 pb-12 rounded-b-[24px] overflow-hidden text-white">
          <svg
            className="absolute -right-2 bottom-[-16px] w-32 h-32 text-white/10 pointer-events-none select-none"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
          </svg>
          <h1 className="text-[26px] font-bold leading-tight relative z-10">
            Hallo...
          </h1>
          <p className="text-[13px] text-white/90 mt-1 relative z-10">
            selamat datang di kantin untag
          </p>
        </header>

        <div className="px-4 -mt-7 relative z-20">
          <div className="bg-white rounded-2xl shadow-md px-3.5 py-3 flex items-center gap-2.5 border border-gray-100">
            <svg
              className="w-5 h-5 text-gray-500 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" />
              <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nasi goreng, ayam geprek, atau Kantin 1–15"
              className="w-full text-[13px] text-gray-700 placeholder-gray-600 outline-none bg-transparent truncate"
            />
            <button
              type="button"
              onClick={() => navigate('/jelajah')}
              className="text-gray-500 hover:text-[#b80c0c] transition shrink-0"
              aria-label="Filter"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" d="M4 6h16M7 12h10M10 18h4" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto md:px-6 md:py-6 pb-24 md:pb-12">
        {/* Desktop Hero Header + Integrated Search */}
        <section className="hidden md:block mb-6">
          <div className="header-gradient relative rounded-3xl px-8 py-9 text-white overflow-hidden shadow-lg">
            <svg
              className="absolute right-4 -bottom-8 w-56 h-56 text-white/10 pointer-events-none select-none"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
            </svg>

            <div className="relative z-10 max-w-2xl">
              <h1 className="text-[32px] font-extrabold leading-tight">
                Hallo...
              </h1>
              <p className="text-[15px] text-white/90 mt-1">
                Selamat datang di Kantin Untag — pesan makanan &amp; minuman favoritmu tanpa antre lama
              </p>

              <div className="mt-5 bg-white rounded-2xl shadow-md px-4 py-3 flex items-center gap-3">
                <svg
                  className="w-5 h-5 text-gray-500 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
                </svg>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari nasi goreng, ayam geprek, atau Kantin 1–15"
                  className="w-full text-[14px] text-gray-800 placeholder-gray-600 outline-none bg-transparent"
                />
                <button
                  type="button"
                  onClick={() => navigate('/jelajah')}
                  className="inline-flex items-center gap-1.5 bg-[#f4f4f5] hover:bg-red-50 text-gray-700 hover:text-[#b80c0c] text-[13px] font-semibold px-3.5 py-1.5 rounded-xl transition shrink-0"
                  aria-label="Filter di Jelajah"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" d="M4 6h16M7 12h10M10 18h4" />
                  </svg>
                  <span>Jelajah</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Active Order Card */}
        {activeOrder && (
          <section className="mb-4 md:mb-6 px-4 md:px-0 pt-2 md:pt-0">
            <div className="bg-white rounded-2xl p-3 md:p-4 shadow-sm border border-red-100 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-[#fde8e8] text-[#b80c0c] flex items-center justify-center shrink-0">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 14h10a5 5 0 01-10 0zM15 14l3.5-7M8 9.5v-2M10.5 9.5v-2.5M13 9.5v-2"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h2 className="text-[13.5px] md:text-[15px] font-bold text-gray-900 leading-tight truncate">
                    Pesanan Aktif - {activeKiosShort}
                  </h2>
                  <p className="text-[11.5px] md:text-[13px] text-gray-700 md:text-gray-600 mt-0.5 truncate">
                    Sedang Dimasak | Estimasi 10 mnt
                  </p>
                </div>
              </div>

              <Link
                to="/pesanan?view=status"
                className="bg-[#b80c0c] hover:bg-[#990808] active:scale-95 transition text-white text-[12px] md:text-[13px] font-bold px-3.5 md:px-5 py-2 md:py-2.5 rounded-xl flex items-center gap-1.5 shrink-0 shadow-sm"
              >
                <span>Pantau</span>
                <span>&rarr;</span>
              </Link>
            </div>
          </section>
        )}

        {/* Promo Banners */}
        <section className="pt-2 md:pt-0">
          <div className="flex md:grid md:grid-cols-2 gap-3 md:gap-5 overflow-x-auto md:overflow-visible no-scrollbar px-4 md:px-0 snap-x snap-mandatory scroll-pl-4">
            <div className="banner-dark min-w-[315px] md:min-w-0 rounded-2xl p-4 md:p-6 text-white relative overflow-hidden snap-start shrink-0 shadow-md flex flex-col justify-between">
              <div className="absolute -right-5 -bottom-5 w-28 h-28 md:w-36 md:h-36 rounded-full border-[10px] border-white/5 flex items-center justify-center pointer-events-none">
                <div className="w-11 h-11 md:w-14 md:h-14 rounded-full bg-white/15 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 md:w-6 md:h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="6.5" cy="17.5" r="2.5" />
                    <circle cx="17.5" cy="17.5" r="2.5" />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 17.5h5l2-6h-5l-1-3H7M14 8.5h3l1.5 3"
                    />
                  </svg>
                </div>
              </div>

              <div>
                <div className="inline-flex items-center gap-1.5 bg-white/15 text-[10px] font-semibold tracking-wider px-2.5 py-1 rounded-full mb-3">
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path strokeLinecap="round" d="M12 7v5l3 2" />
                  </svg>
                  <span>JAM OPERASIONAL</span>
                </div>

                <h2 className="text-[19px] md:text-[21px] font-bold leading-snug pr-4">
                  Jam Buka Kantin : Senin–Jumat
                  <br />
                  08.00–16.00 WIB
                </h2>
                <p className="text-[11.5px] md:text-[13px] text-white/80 mt-1.5 mb-4">
                  Pilih Dine-in, Ambil Sendiri, atau Diantar Kurir
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => navigate('/jelajah')}
                  className="bg-white text-[#8f0808] hover:bg-red-50 text-[12px] md:text-[13px] font-bold px-4 py-2 rounded-xl shadow-sm active:scale-95 transition"
                >
                  Pesan Sekarang
                </button>
              </div>
            </div>

            <div className="banner-red min-w-[315px] md:min-w-0 rounded-2xl p-4 md:p-6 text-white relative overflow-hidden snap-start shrink-0 shadow-md flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 bg-white/20 text-[10px] font-semibold tracking-wider px-2.5 py-1 rounded-full mb-3">
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="6.5" cy="17.5" r="2.5" />
                    <circle cx="17.5" cy="17.5" r="2.5" />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 17.5h5l2-6h-5l-1-3H7"
                    />
                  </svg>
                  <span>ANTAR KAMPUS</span>
                </div>

                <h2 className="text-[19px] md:text-[21px] font-bold leading-snug pr-4">
                  Pesan Antar Kantin
                  <br />
                  Ongkir Hanya Rp2.000
                </h2>
                <p className="text-[11.5px] md:text-[13px] text-white/85 mt-1.5 mb-4">
                  Berlaku untuk pengantaran ke seluruh gedung &amp; fakultas
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => navigate('/jelajah')}
                  className="bg-white text-[#b80c0c] hover:bg-red-50 text-[12px] md:text-[13px] font-bold px-4 py-2 rounded-xl shadow-sm active:scale-95 transition"
                >
                  Pesan Sekarang
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Kategori Menu */}
        <section className="mt-5 md:mt-8">
          <div className="flex items-center justify-between px-4 md:px-0 mb-3 md:mb-4">
            <h2 className="text-[16px] md:text-[19px] font-bold text-gray-900">
              Kategori Menu
            </h2>
            <Link
              to="/jelajah"
              className="text-[12px] md:text-[13.5px] font-semibold text-[#b80c0c] hover:underline"
            >
              Semua Kategori
            </Link>
          </div>

          <div className="flex md:grid md:grid-cols-5 gap-3.5 md:gap-4 overflow-x-auto md:overflow-visible no-scrollbar px-4 md:px-0 pb-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.label}
                type="button"
                onClick={() => navigate('/jelajah')}
                className="flex flex-col md:flex-row items-center md:justify-center gap-1.5 md:gap-3 min-w-[66px] md:min-w-0 md:bg-white md:rounded-2xl md:p-4 md:shadow-sm md:border md:border-gray-100 md:hover:border-red-200 md:hover:shadow-md shrink-0 group transition"
              >
                <div className="w-14 h-14 md:w-11 md:h-11 bg-white md:bg-[#fff5f5] rounded-2xl md:rounded-xl shadow-sm md:shadow-none flex items-center justify-center text-[#9e0b0b] group-hover:bg-red-50 transition shrink-0">
                  <svg
                    className="w-7 h-7 md:w-6 md:h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    {cat.icon}
                  </svg>
                </div>
                <span className="text-[11.5px] md:text-[13.5px] font-medium md:font-semibold text-gray-700 group-hover:text-[#b80c0c] text-center whitespace-nowrap transition">
                  {cat.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Kios Pilihan Mahasiswa */}
        <section className="mt-5 md:mt-8 px-4 md:px-0">
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <h2 className="text-[16px] md:text-[19px] font-bold text-gray-900">
              Kios Pilihan Mahasiswa
            </h2>
            <Link
              to="/jelajah"
              className="hidden md:inline-block text-[13.5px] font-semibold text-[#b80c0c] hover:underline"
            >
              Lihat Semua Kios &rarr;
            </Link>
          </div>

          {filteredKios.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center text-gray-600 text-sm shadow-sm border border-gray-100">
              Tidak ada kios yang cocok dengan kata kunci &ldquo;{search}&rdquo;.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 md:gap-4">
              {filteredKios.map((kios) => (
                <KiosCard key={kios.id} kios={kios} variant="featured" />
              ))}
            </div>
          )}
        </section>
      </main>

      <BottomNavMobile />
    </div>
  );
}
