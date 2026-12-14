import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import NavbarDesktop from '../components/NavbarDesktop';
import BottomNavMobile from '../components/BottomNavMobile';
import { SERVICE_FEE, TAX_RATE, formatRupiah } from '../data/kantinData';
import { useCartOrder } from '../context/CartOrderContext';

export default function Pesanan() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { orderHistory, cancelOrderInHistory, clearAllHistory } =
    useCartOrder();

  const [currentView, setCurrentView] = useState('riwayat');
  const [selectedOrderIndex, setSelectedOrderIndex] = useState(null);

  useEffect(() => {
    if (searchParams.get('view') === 'status') {
      const activeIdx = orderHistory.findIndex(
        (o) => o.status === 'Sedang Disiapkan'
      );
      if (activeIdx !== -1) {
        setSelectedOrderIndex(activeIdx);
        setCurrentView('status');
      }
    }
  }, [searchParams, orderHistory]);

  const openStatus = (index) => {
    setSelectedOrderIndex(index);
    setCurrentView('status');
  };

  const backToHistory = () => {
    setCurrentView('riwayat');
    setSelectedOrderIndex(null);
    if (searchParams.get('view')) {
      setSearchParams({});
    }
  };

  const handleCancelActiveOrder = (index) => {
    if (!window.confirm('Yakin ingin membatalkan pesanan ini?')) return;
    cancelOrderInHistory(index);
    backToHistory();
  };

  const handleClearAllHistory = () => {
    if (!window.confirm('Hapus semua riwayat pesanan?')) return;
    clearAllHistory();
    backToHistory();
  };

  const selectedOrder =
    currentView === 'status' &&
    selectedOrderIndex !== null &&
    orderHistory[selectedOrderIndex]
      ? orderHistory[selectedOrderIndex]
      : null;

  return (
    <div className="min-h-screen bg-[#f4f4f5] flex flex-col">
      <NavbarDesktop />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 md:px-6 pt-6 md:py-8 pb-24 md:pb-12 flex flex-col">
        {orderHistory.length === 0 ? (
          <>
            <h1 className="text-[20px] md:text-[24px] font-bold text-gray-900 mb-4">
              Pesanan
            </h1>
            <div className="flex-1 flex items-center justify-center py-8">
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
                      d="M9 5H7a2 2 0 00-2 2v12l3-2 3 2 3-2 3 2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2M9 12h6M9 16h4"
                    />
                  </svg>
                </div>
                <h2 className="text-[18px] md:text-[20px] font-bold text-gray-900">
                  Belum Ada Riwayat Pesanan
                </h2>
                <p className="text-[13px] md:text-[14px] text-gray-500 leading-relaxed mt-2 mb-7 max-w-[280px] mx-auto">
                  Kamu belum pernah memesan makanan atau minuman dari Kantin
                  1–15.
                  <br />
                  Yuk, pesan menu favoritmu sekarang!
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
            </div>
          </>
        ) : selectedOrder ? (
          (() => {
            const shortKios = (selectedOrder.kios || 'Kantin 2').split(' - ')[0];
            const items = selectedOrder.items || [];
            const subtotal = items.reduce(
              (sum, i) => sum + i.hargaSatuan * i.qty,
              0
            );
            const tax = Math.round(subtotal * TAX_RATE);
            const total = selectedOrder.totalBayar || subtotal + SERVICE_FEE + tax;
            const timeMatch = (selectedOrder.tanggal || '').match(
              /\d{2}[.:]\d{2}/
            );
            const paidTime = timeMatch
              ? timeMatch[0].replace('.', ':')
              : '12:04';

            return (
              <div>
                <div className="flex items-center gap-2.5 mb-4 md:mb-5">
                  <button
                    type="button"
                    onClick={backToHistory}
                    className="text-gray-800 hover:text-[#b80c0c] p-1 -ml-1 transition"
                    aria-label="Kembali ke Riwayat Pesanan"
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
                  <h1 className="text-[20px] md:text-[24px] font-bold text-gray-900">
                    Status Pesanan
                  </h1>
                </div>

                <section className="bg-white rounded-2xl p-4 md:p-5 shadow-sm border border-gray-100 mb-4 md:mb-6">
                  <p className="text-[12px] md:text-[13px] font-medium text-gray-400">
                    Pesanan {selectedOrder.orderId || '#PS014'} &nbsp;{shortKios}
                  </p>
                  <h2 className="text-[24px] md:text-[28px] font-extrabold text-gray-900 mt-1 leading-tight">
                    Siap ± 5 menit
                  </h2>
                  <p className="text-[12.5px] md:text-[13.5px] text-gray-400 mt-1.5">
                    {selectedOrder.caraTerima === 'Antar Ke Meja'
                      ? 'Diantar ke meja, kami kabari saat pesanan siap'
                      : 'Ambil di kios, kami kabari saat pesanan siap'}
                  </p>
                </section>

                {/* Desktop 2-Column Layout: Timeline Left, Breakdown + Actions Right */}
                <div className="md:grid md:grid-cols-12 md:gap-6 items-start space-y-4 md:space-y-0">
                  <section className="md:col-span-7 bg-white rounded-2xl p-5 md:p-6 shadow-md border border-gray-200/70">
                    <div className="relative">
                      <div className="flex items-start gap-3.5 relative pb-6">
                        <div className="absolute left-[11px] top-6 bottom-0 w-[2px] bg-[#a60808]" />
                        <div className="w-6 h-6 rounded-full bg-[#a60808] shrink-0 relative z-10 mt-0.5" />
                        <div>
                          <div className="text-[13.5px] md:text-[14.5px] font-bold text-gray-900">
                            Pembayaran Diterima
                          </div>
                          <div className="text-[12px] text-[#7a6464] mt-0.5">
                            {paidTime} • selesai
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3.5 relative pb-6">
                        <div className="absolute left-[11px] top-6 bottom-0 border-l-2 border-dashed border-gray-300" />
                        <div className="w-6 h-6 rounded-full bg-[#f5c2c2] border-[1.5px] border-[#b80c0c] flex items-center justify-center shrink-0 relative z-10 mt-0.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#b80c0c]" />
                        </div>
                        <div>
                          <div className="text-[13.5px] md:text-[14.5px] font-bold text-[#a60808]">
                            Sedang Disiapkan
                          </div>
                          <div className="text-[12px] text-[#7a6464] mt-0.5">
                            Tahap saat ini
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3.5 relative pb-6">
                        <div className="absolute left-[11px] top-6 bottom-0 border-l-2 border-dashed border-gray-300" />
                        <div className="w-6 h-6 rounded-full bg-white border border-gray-400 shrink-0 relative z-10 mt-0.5" />
                        <div>
                          <div className="text-[13.5px] md:text-[14.5px] font-bold text-gray-500">
                            Siap Diambil
                          </div>
                          <div className="text-[12px] text-[#7a6464] mt-0.5">
                            Menunggu
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3.5 relative">
                        <div className="w-6 h-6 rounded-full bg-white border border-gray-400 shrink-0 relative z-10 mt-0.5" />
                        <div>
                          <div className="text-[13.5px] md:text-[14.5px] font-bold text-gray-500">
                            Selesai
                          </div>
                          <div className="text-[12px] text-[#7a6464] mt-0.5">
                            Menunggu
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  <div className="md:col-span-5 space-y-4">
                    <section className="bg-white rounded-2xl p-4 md:p-5 shadow-sm border border-gray-100 space-y-2.5">
                      <h3 className="text-[14.5px] font-bold text-gray-900 pb-2 border-b border-gray-100">
                        Rincian Pesanan
                      </h3>
                      {items.map((i, idx) => (
                        <div
                          key={`${i.menuId}-${idx}`}
                          className="flex items-center justify-between gap-2 text-[13px] text-gray-500"
                        >
                          <span className="truncate">
                            {i.qty} x {i.nama}
                          </span>
                          <span className="font-medium text-gray-600 shrink-0">
                            {formatRupiah(i.hargaSatuan * i.qty)}
                          </span>
                        </div>
                      ))}
                      <div className="flex items-center justify-between text-[13px] text-gray-500">
                        <span>Biaya Layanan Kantin</span>
                        <span className="font-medium text-gray-600">
                          {formatRupiah(SERVICE_FEE)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[13px] text-gray-500">
                        <span>Biaya PPN 12%</span>
                        <span className="font-medium text-gray-600">
                          {formatRupiah(tax)}
                        </span>
                      </div>
                      <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[14.5px] font-bold text-gray-900">
                        <span>Total</span>
                        <span className="text-[#c90e0e]">
                          {formatRupiah(total)}
                        </span>
                      </div>
                    </section>

                    <div className="grid grid-cols-2 md:grid-cols-1 gap-3 items-center">
                      <button
                        type="button"
                        onClick={backToHistory}
                        className="bg-white border border-[#b80c0c] text-[#b80c0c] hover:bg-red-50 active:scale-[0.98] transition text-[13.5px] font-semibold py-3 px-4 rounded-xl shadow-sm"
                      >
                        Riwayat pesanan
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleCancelActiveOrder(selectedOrderIndex)
                        }
                        className="text-[#b80c0c] hover:underline active:scale-[0.98] transition text-[13.5px] font-semibold py-3 px-4 text-center"
                      >
                        Batalkan pesanan
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()
        ) : (
          <div>
            <div className="flex items-center justify-between gap-2 mb-4 md:mb-6">
              <h1 className="text-[20px] md:text-[24px] font-bold text-gray-900">
                Riwayat Pesanan
              </h1>
              <button
                type="button"
                onClick={handleClearAllHistory}
                className="text-[12px] md:text-[13px] font-medium text-gray-400 hover:text-[#b80c0c] transition shrink-0"
              >
                Hapus Riwayat
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {orderHistory.map((order, idx) => {
                const shortKios = (order.kios || 'Kantin 2').split(' - ')[0];
                const menuSummary =
                  order.items && order.items.length > 0
                    ? order.items.map((i) => i.nama).join(' + ')
                    : 'Paket Makanan Kantin';
                const isActive = order.status === 'Sedang Disiapkan';

                return (
                  <article
                    key={`${order.orderId}-${idx}`}
                    onClick={() => isActive && openStatus(idx)}
                    className={`bg-white rounded-2xl p-4 md:p-5 shadow-md border transition ${
                      isActive
                        ? 'border-red-100 cursor-pointer hover:border-red-300'
                        : 'border-gray-200/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[12px] text-[#6b5555] font-medium truncate">
                        {order.tanggal || 'Hari ini'} &nbsp;
                        {order.orderId || '#PS014'}
                      </p>

                      {order.status === 'Dibatalkan' ? (
                        <span className="inline-flex items-center gap-1 bg-[#f8c8c8] text-[#b91c1c] text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0">
                          <span>✕</span>
                          <span>Dibatalkan</span>
                        </span>
                      ) : isActive ? (
                        <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0">
                          <span>•</span>
                          <span>Diproses</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 bg-[#bbf7d0] text-[#15803d] text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0">
                          <span>✓</span>
                          <span>Selesai</span>
                        </span>
                      )}
                    </div>

                    <h2 className="text-[15px] md:text-[16px] font-bold text-gray-900 mt-1.5">
                      {shortKios}
                    </h2>
                    <p className="text-[12.5px] text-[#6b5555] mt-0.5 truncate">
                      {menuSummary}
                    </p>

                    <div className="flex items-center justify-between gap-2 mt-3.5">
                      <span className="text-[15px] font-extrabold text-gray-900">
                        {formatRupiah(order.totalBayar || 0)}
                      </span>

                      {isActive ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openStatus(idx);
                          }}
                          className="bg-[#c90e0e] hover:bg-[#a60b0b] text-white active:scale-95 transition text-[12.5px] font-semibold px-3.5 py-1.5 rounded-lg shadow-sm shrink-0"
                        >
                          Pantau Status
                        </button>
                      ) : (
                        <Link
                          to="/detail-kios"
                          className="border border-[#b80c0c] text-[#b80c0c] hover:bg-[#b80c0c] hover:text-white active:scale-95 transition text-[12.5px] font-semibold px-3.5 py-1.5 rounded-lg shrink-0"
                        >
                          Pesan Lagi
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </main>

      <BottomNavMobile />
    </div>
  );
}
