import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import NavbarDesktop from '../components/NavbarDesktop';
import { SERVICE_FEE, TAX_RATE, formatRupiah } from '../data/kantinData';
import { useCartOrder } from '../context/CartOrderContext';

function formatSubtitle(item) {
  const parts = [];
  if (item.varian) parts.push(item.varian);
  if (item.addons && item.addons.length > 0) {
    parts.push(item.addons.map((a) => `+ ${a.nama}`).join(', '));
  }
  return parts.join(', ') || 'Original';
}

export default function LanjutCheckout() {
  const navigate = useNavigate();
  const { activeCheckoutItems, syncCheckoutAndCart } = useCartOrder();

  const [lastDeleted, setLastDeleted] = useState(null);
  const [snackbarText, setSnackbarText] = useState('');
  const snackbarTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (snackbarTimerRef.current) clearTimeout(snackbarTimerRef.current);
    };
  }, []);

  const items = activeCheckoutItems;

  const totalItems = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.hargaSatuan * i.qty, 0);
  const tax = Math.round(subtotal * TAX_RATE);
  const grandTotal = subtotal > 0 ? subtotal + SERVICE_FEE + tax : 0;

  const showSnackbar = (text) => {
    setSnackbarText(text);
    if (snackbarTimerRef.current) clearTimeout(snackbarTimerRef.current);
    snackbarTimerRef.current = setTimeout(() => {
      setSnackbarText('');
    }, 4500);
  };

  const hideSnackbar = () => {
    setSnackbarText('');
    if (snackbarTimerRef.current) clearTimeout(snackbarTimerRef.current);
  };

  const handleDeleteItem = (idx) => {
    const removed = items[idx];
    const next = items.filter((_, i) => i !== idx);
    setLastDeleted({ item: removed, index: idx });
    syncCheckoutAndCart(next);
    showSnackbar(`${removed.nama} dihapus`);
  };

  const handleUndoDelete = () => {
    if (!lastDeleted) return;
    const next = [...items];
    next.splice(lastDeleted.index, 0, lastDeleted.item);
    setLastDeleted(null);
    syncCheckoutAndCart(next);
    hideSnackbar();
  };

  const handleChangeQty = (idx, delta) => {
    const nextQty = items[idx].qty + delta;
    if (nextQty <= 0) {
      handleDeleteItem(idx);
      return;
    }
    const next = items.map((item, i) =>
      i === idx ? { ...item, qty: nextQty } : item
    );
    syncCheckoutAndCart(next);
  };

  const handleEditNote = (idx) => {
    const current = items[idx].catatan || '';
    const updated = window.prompt(`Catatan untuk ${items[idx].nama}:`, current);
    if (updated !== null) {
      const next = items.map((item, i) =>
        i === idx ? { ...item, catatan: updated.trim() } : item
      );
      syncCheckoutAndCart(next);
    }
  };

  const handleGoToCheckout = () => {
    if (items.length === 0) return;
    syncCheckoutAndCart(items);
    navigate('/checkout');
  };

  const summarySection = (
    <section className="bg-white rounded-2xl p-4 md:p-5 shadow-sm border border-gray-100">
      <h3 className="text-[15.5px] md:text-[16px] font-bold text-gray-900 pb-3 border-b border-gray-100">
        Ringkasan Pembayaran
      </h3>

      <div className="space-y-2.5 py-3 text-[13px] md:text-[13.5px]">
        <div className="flex items-center justify-between">
          <span className="text-[#6b5555]">
            Subtotal Makanan ({totalItems} menu)
          </span>
          <span className="font-semibold text-gray-900">
            {formatRupiah(subtotal)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-[#6b5555] inline-flex items-center gap-1">
            Biaya Layanan Kantin
            <span
              title="Biaya operasional aplikasi Kantin Untag"
              className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border border-[#8f7878] text-[9px] text-[#8f7878] cursor-help"
            >
              i
            </span>
          </span>
          <span className="font-semibold text-gray-900">
            {formatRupiah(SERVICE_FEE)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-[#6b5555] inline-flex items-center gap-1">
            Biaya PPN 12%
            <span
              title="Pajak Pertambahan Nilai 12% dari subtotal"
              className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border border-[#8f7878] text-[9px] text-[#8f7878] cursor-help"
            >
              i
            </span>
          </span>
          <span className="font-semibold text-gray-900">
            {formatRupiah(tax)}
          </span>
        </div>
      </div>

      <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
        <span className="text-[15px] font-bold text-gray-900">
          Total Pembayaran
        </span>
        <span className="text-[17px] md:text-[19px] font-extrabold text-[#d51010]">
          {formatRupiah(grandTotal)}
        </span>
      </div>

      <button
        type="button"
        disabled={items.length === 0}
        onClick={handleGoToCheckout}
        className="hidden md:flex mt-5 w-full checkout-btn-gradient hover:opacity-95 active:scale-[0.98] disabled:opacity-45 text-white font-bold text-[14.5px] px-5 py-3.5 rounded-xl shadow-md shadow-red-700/20 transition items-center justify-center gap-2"
      >
        <span>Lanjut Checkout</span>
        <span>&rarr;</span>
      </button>
    </section>
  );

  return (
    <div className="min-h-screen bg-[#f4f4f5] flex flex-col">
      <NavbarDesktop />

      {/* Mobile Sticky Top Bar */}
      <header className="md:hidden sticky top-0 z-30 bg-white px-4 py-3 flex items-center gap-3 border-b border-gray-100">
        <Link
          to="/keranjang"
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
        </Link>
        <div className="min-w-0">
          <h1 className="text-[17px] font-bold text-gray-900 leading-tight">
            Keranjang Saya
          </h1>
          <div className="flex items-center gap-1 mt-0.5 text-[11.5px] text-[#6b5555]">
            <svg
              className="w-3.5 h-3.5 text-[#c90e0e] shrink-0"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
            </svg>
            <span>Kantin 2 • Kantin Untag</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-6 pt-4 md:py-8 pb-36 md:pb-12">
        {/* Desktop Breadcrumb & Heading */}
        <div className="hidden md:block mb-6">
          <Link
            to="/keranjang"
            className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-gray-600 hover:text-[#b80c0c] transition mb-2"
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
            <span>Kembali ke Keranjang</span>
          </Link>
          <h1 className="text-[24px] font-extrabold text-gray-900">
            Keranjang Saya
          </h1>
        </div>

        <div className="md:grid md:grid-cols-12 md:gap-6 items-start">
          {/* Left Column (~65%) */}
          <div className="md:col-span-8 space-y-3.5 md:space-y-4">
            {/* Card Info Nomor Pesanan */}
            <section className="bg-white rounded-2xl p-4 md:p-5 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-[#b80c0c] shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M4 4h16l1 5H3l1-5zm0 7h16v9a1 1 0 01-1 1H5a1 1 0 01-1-1v-9zm5 2v6h6v-6H9z" />
                </svg>
                <h2 className="text-[15px] md:text-[16px] font-bold text-gray-900">
                  Kantin 2 - Pesanan <span className="text-[#d51010]">#PS014</span>
                </h2>
              </div>
              <p className="text-[12px] md:text-[13px] text-[#6b5555] mt-1">
                Estimasi pesanan 10-15 mnt
              </p>
            </section>

            {/* Daftar Item */}
            {items.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-gray-100">
                <p className="text-[14px] font-bold text-gray-800">
                  Keranjang Kosong
                </p>
                <p className="text-[12.5px] text-gray-500 mt-1">
                  Tambahkan menu dari Kantin 2 terlebih dahulu.
                </p>
              </div>
            ) : (
              <section className="space-y-3.5">
                {items.map((item, idx) => (
                  <article
                    key={`${item.menuId}-${idx}`}
                    className="bg-white rounded-2xl p-4 md:p-5 shadow-sm border border-gray-100"
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={item.gambar}
                        alt={item.nama}
                        className="w-[74px] h-[74px] md:w-[82px] md:h-[82px] rounded-xl object-cover shrink-0 bg-gray-100"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-[14.5px] md:text-[15.5px] font-bold text-gray-900 leading-snug">
                            {item.nama}
                          </h3>
                          <button
                            type="button"
                            onClick={() => handleDeleteItem(idx)}
                            className="text-gray-400 hover:text-[#c90e0e] transition p-0.5 shrink-0"
                            aria-label={`Hapus ${item.nama}`}
                          >
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.9"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </button>
                        </div>

                        <p className="text-[12px] md:text-[13px] text-[#6b5555] leading-relaxed mt-1">
                          {formatSubtitle(item)}
                        </p>

                        {item.catatan && (
                          <p className="text-[11.5px] md:text-[12px] text-gray-500 italic mt-1">
                            Catatan: &ldquo;{item.catatan}&rdquo;
                          </p>
                        )}

                        <button
                          type="button"
                          onClick={() => handleEditNote(idx)}
                          className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#b80c0c] hover:underline mt-2"
                        >
                          <svg
                            className="w-3.5 h-3.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                            />
                          </svg>
                          <span>Ubah catatan</span>
                        </button>
                      </div>
                    </div>

                    <div className="border-t border-gray-100 mt-3.5 pt-3 flex items-center justify-between">
                      <span className="text-[15.5px] font-bold text-[#c90e0e]">
                        {formatRupiah(item.hargaSatuan * item.qty)}
                      </span>

                      <div className="inline-flex items-center gap-2.5 bg-[#fdf2f2] border border-[#f8e1e1] rounded-xl p-1">
                        <button
                          type="button"
                          onClick={() => handleChangeQty(idx, -1)}
                          className="w-7 h-7 rounded-lg bg-white text-[#c90e0e] font-bold text-[15px] shadow-sm hover:bg-red-50 active:scale-95 transition flex items-center justify-center"
                          aria-label="Kurangi"
                        >
                          −
                        </button>
                        <span className="w-5 text-center text-[13.5px] font-bold text-gray-900">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleChangeQty(idx, 1)}
                          className="w-7 h-7 rounded-lg bg-[#d51010] text-white font-bold text-[15px] shadow-sm hover:bg-[#b80d0d] active:scale-95 transition flex items-center justify-center"
                          aria-label="Tambah"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </section>
            )}

            {/* Tombol Tambah Menu Lain */}
            <Link
              to="/detail-kios"
              className="w-full bg-white hover:bg-red-50/60 active:scale-[0.99] transition border border-[#c90e0e] text-[#c90e0e] font-bold text-[13.5px] py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-sm"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="9" />
                <path strokeLinecap="round" d="M12 8v8M8 12h8" />
              </svg>
              <span>Tambah Menu Lain dari Kantin 2</span>
            </Link>

            {/* Mobile Summary Card */}
            {items.length > 0 && <div className="md:hidden">{summarySection}</div>}
          </div>

          {/* Right Column (~35%): Desktop Sticky Payment Summary */}
          <aside className="hidden md:block md:col-span-4 sticky top-24">
            {summarySection}
          </aside>
        </div>
      </main>

      {/* Snackbar Undo Hapus Item */}
      {snackbarText && (
        <div className="fixed bottom-[84px] md:bottom-6 left-4 right-4 md:left-1/2 md:right-auto md:-translate-x-1/2 md:w-full md:max-w-md z-40 bg-[#1e1e1e] text-white rounded-xl px-3.5 py-3 shadow-xl flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <svg
                className="w-3.5 h-3.5 text-gray-300"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </div>
            <span className="text-[12.5px] font-medium truncate">
              {snackbarText}
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleUndoDelete}
              className="text-[#f04438] hover:text-red-400 text-[12px] font-bold tracking-wide uppercase"
            >
              URUNGKAN
            </button>
            <button
              type="button"
              onClick={hideSnackbar}
              className="text-gray-400 hover:text-white p-0.5"
              aria-label="Tutup"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Mobile Sticky Bottom Checkout Bar */}
      <footer className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3.5 shadow-[0_-4px_16px_rgba(0,0,0,0.05)] z-30 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-[11.5px] text-[#6b5555] font-medium">
              Total Pembayaran
            </span>
            <span className="bg-[#ece6e6] text-gray-800 text-[10.5px] font-bold px-2 py-0.5 rounded-md">
              {totalItems} Item
            </span>
          </div>
          <div className="text-[19px] font-extrabold text-[#c90e0e] leading-tight mt-0.5">
            {formatRupiah(grandTotal)}
          </div>
        </div>

        <button
          type="button"
          disabled={items.length === 0}
          onClick={handleGoToCheckout}
          className="checkout-btn-gradient hover:opacity-95 active:scale-[0.98] disabled:opacity-45 text-white font-bold text-[14px] px-5 py-3.5 rounded-xl shadow-md shadow-red-700/20 transition flex items-center justify-center gap-2 shrink-0"
        >
          <span>Lanjut Checkout</span>
          <span>&rarr;</span>
        </button>
      </footer>
    </div>
  );
}
