import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import NavbarDesktop from '../components/NavbarDesktop';
import { formatRupiah } from '../data/kantinData';
import { useCartOrder } from '../context/CartOrderContext';

function formatSubtitle(item) {
  const parts = [];
  if (item.varian) {
    parts.push(item.varian.split(' (')[0]);
  }
  if (item.addons && item.addons.length > 0) {
    item.addons.forEach((a) => parts.push(a.nama));
  }
  let text = parts.join(' + ');
  if (item.catatan) {
    text += text ? ` • "${item.catatan}"` : `"${item.catatan}"`;
  }
  return text || 'Original';
}

function CheckboxBox({ checked }) {
  return checked ? (
    <span className="w-[20px] h-[20px] rounded-[5px] bg-[#c90e0e] flex items-center justify-center shrink-0 transition">
      <svg
        className="w-3.5 h-3.5 text-white"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </span>
  ) : (
    <span className="w-[20px] h-[20px] rounded-[5px] border border-gray-300 bg-gray-100 flex items-center justify-center shrink-0 transition" />
  );
}

export default function Keranjang() {
  const navigate = useNavigate();
  const {
    cartItems,
    toggleCartItem,
    toggleCartGroup,
    toggleSelectAllCart,
    changeCartQty,
    removeCartItem,
    proceedToLanjutCheckout
  } = useCartOrder();

  const [editModeGroups, setEditModeGroups] = useState({});

  const groupedCart = useMemo(() => {
    const groups = {};
    cartItems.forEach((item, index) => {
      if (!groups[item.kios]) groups[item.kios] = [];
      groups[item.kios].push({ ...item, _idx: index });
    });
    return Object.entries(groups);
  }, [cartItems]);

  const allSelected =
    cartItems.length > 0 && cartItems.every((i) => i.selected);
  const selectedItems = cartItems.filter((i) => i.selected);
  const selectedCount = selectedItems.reduce((sum, i) => sum + i.qty, 0);
  const selectedTotal = selectedItems.reduce(
    (sum, item) => sum + item.hargaSatuan * item.qty,
    0
  );

  const handleCheckout = () => {
    if (proceedToLanjutCheckout()) {
      navigate('/lanjut-checkout');
    }
  };

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/beranda');
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f4f5] flex flex-col">
      <NavbarDesktop />

      {/* Mobile Sticky Top Bar */}
      <header className="md:hidden sticky top-0 z-30 bg-white px-4 py-3.5 flex items-center gap-3.5 border-b border-gray-100">
        <button
          type="button"
          onClick={handleBack}
          className="text-gray-900 hover:text-[#c90e0e] transition p-1 -ml-1"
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
        </button>
        <h1 className="text-[18px] font-bold text-gray-900">Keranjang</h1>
      </header>

      {/* Main Content */}
      <main
        className={`flex-1 w-full max-w-6xl mx-auto px-4 md:px-6 pt-4 md:py-8 pb-28 md:pb-12 ${
          cartItems.length === 0 ? 'flex items-center justify-center' : ''
        }`}
      >
        {cartItems.length === 0 ? (
          <div className="w-full max-w-md bg-white rounded-[24px] px-6 py-10 text-center shadow-sm border border-gray-100">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#fde2e2] text-[#c90e0e] flex items-center justify-center mb-5">
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h13M9 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z"
                />
              </svg>
            </div>

            <h2 className="text-[18px] md:text-[20px] font-bold text-gray-900">
              Keranjang Kantin Masih Kosong
            </h2>
            <p className="text-[13px] md:text-[14px] text-gray-500 leading-relaxed mt-2 mb-7 max-w-[280px] mx-auto">
              Belum ada menu dari Kantin 1–15 yang kamu pilih.
              <br />
              Yuk, cari makanan favoritmu sekarang!
            </p>

            <Link
              to="/jelajah"
              className="w-full bg-[#d51010] hover:bg-[#b80d0d] active:scale-[0.98] transition text-white font-bold text-[14px] py-3.5 px-5 rounded-xl shadow-md shadow-red-600/20 flex items-center justify-center gap-2"
            >
              <svg
                className="w-4 h-4 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 9l1.5-5h15L21 9M4 9v10a1 1 0 001 1h14a1 1 0 001-1V9M9 20v-6h6v6"
                />
              </svg>
              <span>Jelajahi Kios Kantin</span>
            </Link>
          </div>
        ) : (
          <div>
            {/* Desktop Heading */}
            <div className="hidden md:flex items-center justify-between mb-6">
              <h1 className="text-[24px] font-extrabold text-gray-900">
                Keranjang Belanja
              </h1>
              <Link
                to="/jelajah"
                className="text-[13.5px] font-semibold text-[#b80c0c] hover:underline"
              >
                + Tambah menu dari kios lain
              </Link>
            </div>

            <div className="md:grid md:grid-cols-12 md:gap-6 items-start">
              {/* Left Column (~65%): Cart Groups */}
              <div className="md:col-span-8 space-y-4">
                {/* Desktop Select All Card */}
                <div className="hidden md:flex items-center justify-between bg-white rounded-2xl px-5 py-3.5 shadow-sm border border-gray-100">
                  <button
                    type="button"
                    onClick={toggleSelectAllCart}
                    className="flex items-center gap-2.5 text-[14px] font-semibold text-gray-800 hover:text-[#b80c0c] transition"
                  >
                    <CheckboxBox checked={allSelected} />
                    <span>Pilih Semua ({cartItems.length} jenis menu)</span>
                  </button>
                </div>

                {groupedCart.map(([kiosName, items]) => {
                  const allInGroupSelected = items.every((i) => i.selected);
                  const isEditing = !!editModeGroups[kiosName];

                  return (
                    <section
                      key={kiosName}
                      className="bg-white rounded-2xl p-4 md:p-5 shadow-sm border border-gray-100"
                    >
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-gray-100">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <button
                            type="button"
                            onClick={() => toggleCartGroup(kiosName)}
                            className="focus:outline-none"
                            aria-label={`Pilih semua di ${kiosName}`}
                          >
                            <CheckboxBox checked={allInGroupSelected} />
                          </button>
                          <Link
                            to="/detail-kios"
                            className="flex items-center gap-1 min-w-0 group"
                          >
                            <h2 className="text-[14.5px] md:text-[15.5px] font-bold text-gray-900 truncate group-hover:text-[#c90e0e] transition">
                              {kiosName}
                            </h2>
                            <svg
                              className="w-4 h-4 text-gray-400 shrink-0"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M9 5l7 7-7 7"
                              />
                            </svg>
                          </Link>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setEditModeGroups((prev) => ({
                              ...prev,
                              [kiosName]: !prev[kiosName]
                            }))
                          }
                          className={`text-[12.5px] shrink-0 transition ${
                            isEditing
                              ? 'text-[#c90e0e] font-semibold'
                              : 'text-gray-500 hover:text-gray-800 font-medium'
                          }`}
                        >
                          {isEditing ? 'Selesai' : 'Ubah'}
                        </button>
                      </div>

                      <div>
                        {items.map((item, pos) => (
                          <div
                            key={`${item.menuId}-${item._idx}`}
                            className={`${
                              pos > 0
                                ? 'border-t border-gray-100 pt-4 mt-4'
                                : 'pt-4'
                            } flex items-start gap-3`}
                          >
                            <button
                              type="button"
                              onClick={() => toggleCartItem(item._idx)}
                              className="mt-1 focus:outline-none"
                              aria-label={`Pilih ${item.nama}`}
                            >
                              <CheckboxBox checked={item.selected} />
                            </button>

                            <img
                              src={item.gambar}
                              alt={item.nama}
                              className="w-[68px] h-[68px] md:w-[76px] md:h-[76px] rounded-xl object-cover shrink-0 bg-gray-100 border border-gray-100"
                            />

                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <h3 className="text-[14px] md:text-[15px] font-bold text-gray-900 leading-snug">
                                  {item.nama}
                                </h3>
                                {isEditing && (
                                  <button
                                    type="button"
                                    onClick={() => removeCartItem(item._idx)}
                                    className="text-[11.5px] font-semibold text-[#c90e0e] bg-red-50 px-2 py-0.5 rounded-md hover:bg-red-100 shrink-0"
                                  >
                                    Hapus
                                  </button>
                                )}
                              </div>

                              <p className="text-[12px] text-[#7a6464] mt-0.5 truncate">
                                {formatSubtitle(item)}
                              </p>

                              <div className="flex items-center justify-between gap-2 mt-3">
                                <span className="text-[15px] font-bold text-[#c90e0e]">
                                  {formatRupiah(item.hargaSatuan * item.qty)}
                                </span>

                                <div className="inline-flex items-center border border-gray-200 rounded-lg bg-white overflow-hidden">
                                  <button
                                    type="button"
                                    onClick={() => changeCartQty(item._idx, -1)}
                                    className="w-7 h-7 flex items-center justify-center text-[#c90e0e] font-bold text-[15px] hover:bg-red-50 active:bg-red-100 transition"
                                    aria-label="Kurangi"
                                  >
                                    −
                                  </button>
                                  <span className="w-7 text-center text-[13px] font-bold text-gray-900">
                                    {item.qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => changeCartQty(item._idx, 1)}
                                    className="w-7 h-7 flex items-center justify-center text-[#c90e0e] font-bold text-[15px] hover:bg-red-50 active:bg-red-100 transition"
                                    aria-label="Tambah"
                                  >
                                    +
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>

              {/* Right Column (~35%): Desktop Sticky Checkout Summary */}
              <aside className="hidden md:block md:col-span-4 sticky top-24">
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                  <h2 className="text-[16px] font-bold text-gray-900 pb-3 border-b border-gray-100">
                    Ringkasan Belanja
                  </h2>
                  <div className="py-4 space-y-2.5 text-[13.5px]">
                    <div className="flex items-center justify-between text-[#6b5555]">
                      <span>Total Item Dipilih</span>
                      <span className="font-semibold text-gray-900">
                        {selectedCount} Item
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                      <span className="text-[15px] font-bold text-gray-900">
                        Total Harga
                      </span>
                      <span className="text-[20px] font-extrabold text-[#c90e0e]">
                        {formatRupiah(selectedTotal)}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={selectedTotal === 0}
                    onClick={handleCheckout}
                    className="w-full checkout-btn-gradient hover:opacity-95 active:scale-[0.98] disabled:opacity-45 text-white font-bold text-[14.5px] px-6 py-3.5 rounded-xl shadow-md shadow-red-700/20 transition flex items-center justify-center gap-2"
                  >
                    <span>Lanjut Checkout</span>
                    <span>&rarr;</span>
                  </button>
                </div>
              </aside>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Sticky Bottom Checkout Bar */}
      <footer className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3.5 shadow-[0_-4px_16px_rgba(0,0,0,0.05)] z-30 flex items-center justify-between gap-4">
        <div className="flex flex-col">
          <button
            type="button"
            onClick={toggleSelectAllCart}
            className="flex items-center gap-2 text-left group mb-1"
          >
            <span
              className={`w-[18px] h-[18px] rounded-[5px] flex items-center justify-center transition ${
                allSelected
                  ? 'border-[#c90e0e] bg-[#c90e0e]'
                  : 'border border-gray-300 bg-gray-100'
              }`}
            >
              {allSelected && (
                <svg
                  className="w-3 h-3 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              )}
            </span>
            <span className="text-[12.5px] font-medium text-[#5c4848] group-hover:text-gray-900">
              Pilih Semua
            </span>
          </button>

          <div className="text-[20px] font-extrabold text-[#c90e0e] leading-tight">
            {formatRupiah(selectedTotal)}
          </div>
        </div>

        <button
          type="button"
          disabled={selectedTotal === 0}
          onClick={handleCheckout}
          className="checkout-btn-gradient hover:opacity-95 active:scale-[0.98] disabled:opacity-45 disabled:active:scale-100 text-white font-bold text-[14.5px] px-6 py-3.5 rounded-xl shadow-md shadow-red-700/20 transition flex items-center justify-center gap-2 shrink-0"
        >
          <span>Lanjut Checkout</span>
          <span>&rarr;</span>
        </button>
      </footer>
    </div>
  );
}
