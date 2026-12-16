import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import NavbarDesktop from '../components/NavbarDesktop';
import BottomNavMobile from '../components/BottomNavMobile';
import OrderDetailModal from '../components/OrderDetailModal';
import { menus, MENU_CATEGORIES, formatRupiah } from '../data/kantinData';
import { useCartOrder } from '../context/CartOrderContext';

export default function DetailKios() {
  const { cartTotalQty, cartTotalPrice, addToCart } = useCartOrder();
  const [activeCategory, setActiveCategory] = useState('Paket Geprek');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedMenu, setSelectedMenu] = useState(null);

  const filteredMenus = useMemo(() => {
    const keyword = searchKeyword.toLowerCase().trim();
    return menus.filter((item) => {
      const matchCategory = keyword ? true : item.kategori === activeCategory;
      const matchSearch =
        item.nama.toLowerCase().includes(keyword) ||
        item.deskripsi.toLowerCase().includes(keyword);
      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchKeyword]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Kantin 2 - Ayam Geprek',
        text: 'Pesan makanan di Kantin 2 Untag!'
      });
    } else {
      alert('Tautan Kantin 2 - Ayam Geprek disalin!');
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f4f5] flex flex-col">
      <NavbarDesktop />

      {/* Mobile Sticky Top App Bar */}
      <header className="md:hidden sticky top-0 z-30 bg-white px-4 py-3 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            to="/jelajah"
            className="text-gray-800 hover:text-[#c90e0e] transition p-1 -ml-1"
            aria-label="Kembali"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </Link>
          <div className="min-w-0">
            <h1 className="text-[16px] font-bold text-gray-900 leading-tight truncate">
              Kantin 2 - Ayam Geprek
            </h1>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="text-[11.5px] text-gray-700 font-medium">
                Buka sekarang
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-gray-700 shrink-0">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((prev) => {
                if (prev) setSearchKeyword('');
                return !prev;
              });
            }}
            className="hover:text-[#c90e0e] transition p-1"
            aria-label="Cari menu"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" />
              <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
            </svg>
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="hover:text-[#c90e0e] transition p-1"
            aria-label="Bagikan"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Inline Search Bar */}
      {searchOpen && (
        <div className="md:hidden bg-white px-4 py-2.5 border-b border-gray-100">
          <input
            type="text"
            autoFocus
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            placeholder="Cari menu di Kantin 2..."
            className="w-full bg-gray-100 rounded-xl px-3.5 py-2 text-[13px] text-gray-800 placeholder-gray-400 outline-none focus:ring-2 focus:ring-red-100"
          />
        </div>
      )}

      {/* Main Content */}
      <main
        className={`flex-1 w-full max-w-6xl mx-auto md:px-6 md:py-6 ${
          cartTotalQty > 0 ? 'pb-40 md:pb-28' : 'pb-24 md:pb-12'
        }`}
      >
        {/* Desktop Breadcrumb & Top Actions */}
        <div className="hidden md:flex items-center justify-between mb-4">
          <Link
            to="/jelajah"
            className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-gray-600 hover:text-[#b80c0c] transition"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <span>Kembali ke Jelajah Kios</span>
          </Link>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 bg-white border border-gray-200 hover:border-red-200 hover:text-[#b80c0c] text-gray-700 text-[13px] font-semibold px-3.5 py-2 rounded-xl shadow-sm transition"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" />
            </svg>
            <span>Bagikan Kios</span>
          </button>
        </div>

        {/* Card Profil Kios */}
        <section className="p-4 pb-3 md:p-0 md:mb-6">
          <div className="bg-white rounded-2xl md:rounded-3xl shadow-sm overflow-hidden border border-gray-100 md:grid md:grid-cols-12">
            <div className="relative h-[185px] md:h-[260px] md:col-span-5 bg-gray-900">
              <img
                src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=640&q=75&fm=webp"
                alt="Kantin 2 Ayam Geprek"
                width="640"
                height="360"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

              <span className="absolute top-3 left-3 bg-[#c90e0e] text-white text-[11.5px] font-bold px-3 py-1 rounded-full shadow">
                Kantin 2
              </span>

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 bg-black/55 backdrop-blur-sm text-white text-[11px] font-medium px-2.5 py-1 rounded-lg">
                  <svg
                    className="w-3.5 h-3.5 text-amber-400 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path strokeLinecap="round" d="M12 7v5l3 2" />
                  </svg>
                  <span>Buka 08.00–16.00 WIB</span>
                </div>

                <div className="inline-flex items-center gap-1 bg-black/55 backdrop-blur-sm text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg">
                  <span className="text-amber-400">★</span>
                  <span>4.9</span>
                  <span className="text-white/80 font-normal">
                    (250+ ulasan)
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 md:p-7 md:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-[19px] md:text-[26px] font-bold text-gray-900">
                    Kantin 2 - Ayam Geprek
                  </h2>
                  <span className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11.5px] md:text-[12.5px] font-semibold px-2.5 py-0.5 md:px-3 md:py-1 rounded-md shrink-0">
                    Buka
                  </span>
                </div>

                <p className="hidden md:block text-[14px] text-gray-600 mt-2">
                  Spesialis ayam geprek sambal korek &amp; sambal bawang level 1–5, keju mozarella leleh, penyetan, serta minuman segar jumbo favorit mahasiswa Untag.
                </p>

                <div className="border-t border-gray-100 my-3 md:my-4" />

                <div className="flex items-center gap-1.5 text-[12.5px] md:text-[13.5px] text-gray-600">
                  <svg
                    className="w-4 h-4 text-[#c90e0e] shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z"
                    />
                    <circle cx="12" cy="11" r="2" />
                  </svg>
                  <span className="font-medium text-gray-800">Kantin Untag</span>
                  <span className="text-gray-600">•</span>
                  <span className="text-gray-600">5-10 mnt estimasi saji</span>
                </div>
              </div>

              <div className="mt-3 md:mt-5 bg-[#fff5f5] border border-[#fde2e2] rounded-xl px-3.5 py-2.5 flex items-center gap-2 text-[#b80c0c] text-[12px] md:text-[13px] font-semibold">
                <svg
                  className="w-4 h-4 shrink-0"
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
                <span>Ongkir Rp2.000 ke seluruh area Untag</span>
              </div>
            </div>
          </div>
        </section>

        {/* Sticky Tab Kategori Menu + Desktop Search */}
        <section className="bg-white border-y md:border md:rounded-2xl border-gray-100 sticky top-[57px] md:top-16 z-20 md:shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between px-5 md:px-6 gap-2">
            <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
              {MENU_CATEGORIES.map((category) => {
                const isActive = activeCategory === category && !searchKeyword.trim();
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setActiveCategory(category);
                      setSearchKeyword('');
                    }}
                    className={`py-3.5 text-[13.5px] md:text-[14px] border-b-2 whitespace-nowrap transition ${
                      isActive
                        ? 'font-semibold text-[#c90e0e] border-[#c90e0e]'
                        : 'font-medium text-gray-600 border-transparent hover:text-gray-900'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Desktop Inline Menu Search */}
            <div className="hidden md:flex items-center bg-[#f4f4f5] rounded-xl px-3 py-1.5 w-64 border border-gray-200/70 focus-within:border-[#c90e0e] focus-within:bg-white transition">
              <svg
                className="w-4 h-4 text-gray-400 mr-2 shrink-0"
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
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                placeholder="Cari menu di Kantin 2..."
                className="w-full text-[13px] text-gray-800 placeholder-gray-400 outline-none bg-transparent"
              />
            </div>
          </div>
        </section>

        {/* Daftar Menu */}
        <section className="px-4 md:px-0 pt-4 md:pt-6">
          <h3 className="text-[16px] md:text-[18px] font-bold text-gray-900 mb-3 md:mb-4">
            {searchKeyword.trim()
              ? `Hasil Pencarian "${searchKeyword}"`
              : 'Daftar Menu Favorit'}
          </h3>

          {filteredMenus.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center text-gray-600 text-sm border border-gray-100">
              Menu tidak ditemukan.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 md:gap-4">
              {filteredMenus.map((item) => (
                <article
                  key={item.id}
                  onClick={() => setSelectedMenu(item)}
                  className="bg-white rounded-2xl p-3.5 md:p-4 shadow-sm border border-gray-100 flex justify-between gap-3.5 cursor-pointer hover:border-red-200 hover:shadow-md transition"
                >
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <h4 className="text-[14.5px] md:text-[15.5px] font-bold text-gray-900 leading-snug">
                        {item.nama}
                      </h4>
                      <p className="text-[12px] md:text-[13px] text-gray-700 md:text-gray-600 mt-1">
                        {item.deskripsi}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-3.5">
                      <span className="text-[14.5px] md:text-[15.5px] font-bold text-[#b80c0c]">
                        {formatRupiah(item.harga)}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedMenu(item);
                        }}
                        className="border border-[#c90e0e] text-[#c90e0e] hover:bg-[#c90e0e] hover:text-white text-[12px] font-semibold px-3.5 py-1.5 rounded-lg transition active:scale-95"
                      >
                        + Tambah
                      </button>
                    </div>
                  </div>

                  <img
                    src={item.gambar}
                    alt={item.nama}
                    width="96"
                    height="96"
                    loading="lazy"
                    decoding="async"
                    className="w-[82px] h-[82px] md:w-[96px] md:h-[96px] rounded-xl object-cover shrink-0 bg-gray-100 self-center"
                  />
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Floating Cart Bar */}
      {cartTotalQty > 0 && (
        <div className="fixed bottom-[74px] md:bottom-6 left-3 right-3 md:left-1/2 md:right-auto md:-translate-x-1/2 md:w-full md:max-w-xl z-30">
          <div className="bg-[#292626] text-white rounded-2xl p-2.5 pl-3 md:p-3 md:pl-4 shadow-2xl flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#b80c0c] flex items-center justify-center shrink-0">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 8h12l-1 12H7L6 8z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 8V6a3 3 0 016 0v2"
                  />
                </svg>
              </div>
              <div className="min-w-0">
                <div className="text-[13.5px] md:text-[14.5px] font-bold leading-tight truncate">
                  {cartTotalQty} Item • {formatRupiah(cartTotalPrice)}
                </div>
                <div className="text-[11.5px] text-gray-400 mt-0.5">
                  Kantin 2
                </div>
              </div>
            </div>

            <Link
              to="/keranjang"
              className="bg-[#d51010] hover:bg-[#b80d0d] active:scale-95 transition text-white text-[12.5px] md:text-[13.5px] font-bold px-3.5 md:px-5 py-2.5 rounded-xl flex items-center gap-1.5 shrink-0"
            >
              <span>Lihat Keranjang</span>
              <span>&rarr;</span>
            </Link>
          </div>
        </div>
      )}

      {/* Order Detail Modal (Bottom Sheet on Mobile, Centered Dialog on Desktop) */}
      <OrderDetailModal
        menu={selectedMenu}
        onClose={() => setSelectedMenu(null)}
        onAddToCart={addToCart}
      />

      <BottomNavMobile />
    </div>
  );
}
