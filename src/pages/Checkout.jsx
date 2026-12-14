import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import NavbarDesktop from '../components/NavbarDesktop';
import { SERVICE_FEE, TAX_RATE, formatRupiah } from '../data/kantinData';
import { useCartOrder } from '../context/CartOrderContext';

function RadioCircle({ checked }) {
  return (
    <span
      className={`w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center shrink-0 ${
        checked ? 'border-[#b80c0c]' : 'border-gray-300'
      }`}
    >
      {checked && <span className="w-2.5 h-2.5 rounded-full bg-[#b80c0c]" />}
    </span>
  );
}

export default function Checkout() {
  const navigate = useNavigate();
  const { activeCheckoutItems, saveOrderDetails } = useCartOrder();

  const [waktuAmbil, setWaktuAmbil] = useState('Secepatnya (5 - 10 mnt)');
  const [pickupTime, setPickupTime] = useState('12:30');
  const [caraTerima, setCaraTerima] = useState('Ambil Di Kios');
  const [metodeBayar, setMetodeBayar] = useState('QRIS');

  const totalItems = activeCheckoutItems.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = activeCheckoutItems.reduce(
    (sum, i) => sum + i.hargaSatuan * i.qty,
    0
  );
  const tax = Math.round(subtotal * TAX_RATE);
  const grandTotal = subtotal > 0 ? subtotal + SERVICE_FEE + tax : 0;

  const handleSubmit = () => {
    saveOrderDetails({
      orderId: '#PS014',
      kios: 'Kantin 2',
      waktuAmbil:
        waktuAmbil === 'Pilih Jam Ambil' ? `Jam ${pickupTime}` : waktuAmbil,
      caraTerima,
      metodeBayar,
      totalBayar: grandTotal
    });
    navigate('/pembayaran');
  };

  const summaryCard = (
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
            <span className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border border-[#8f7878] text-[9px] text-[#8f7878]">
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
            <span className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border border-[#8f7878] text-[9px] text-[#8f7878]">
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
        onClick={handleSubmit}
        className="hidden md:flex mt-5 w-full checkout-btn-gradient hover:opacity-95 active:scale-[0.98] text-white font-bold text-[14.5px] px-5 py-3.5 rounded-xl shadow-md shadow-red-700/20 transition items-center justify-center gap-2"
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
      <header className="md:hidden sticky top-0 z-30 bg-white px-4 py-3.5 flex items-center gap-3.5 border-b border-gray-100">
        <Link
          to="/lanjut-checkout"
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
        <h1 className="text-[18px] font-bold text-gray-900">Checkout</h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-6 pt-4 md:py-8 pb-28 md:pb-12">
        {/* Desktop Breadcrumb & Heading */}
        <div className="hidden md:block mb-6">
          <Link
            to="/lanjut-checkout"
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
            <span>Kembali ke Keranjang Saya</span>
          </Link>
          <h1 className="text-[24px] font-extrabold text-gray-900">Checkout</h1>
        </div>

        <div className="md:grid md:grid-cols-12 md:gap-6 items-start">
          {/* Left Column (~65%): Options */}
          <div className="md:col-span-8 space-y-5">
            {/* Grup 1: Waktu Ambil */}
            <section>
              <h2 className="text-[13.5px] md:text-[15px] font-bold text-gray-900 mb-2.5">
                Waktu Ambil
              </h2>
              <div className="space-y-2.5">
                <label
                  className={`bg-white rounded-2xl px-4 py-3.5 shadow-sm border flex items-center justify-between cursor-pointer transition ${
                    waktuAmbil === 'Secepatnya (5 - 10 mnt)'
                      ? 'border-red-200 ring-1 ring-red-100'
                      : 'border-gray-100 hover:border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="waktuAmbil"
                      value="Secepatnya (5 - 10 mnt)"
                      checked={waktuAmbil === 'Secepatnya (5 - 10 mnt)'}
                      onChange={(e) => setWaktuAmbil(e.target.value)}
                      className="sr-only"
                    />
                    <RadioCircle
                      checked={waktuAmbil === 'Secepatnya (5 - 10 mnt)'}
                    />
                    <span className="text-[13.5px] md:text-[14px] font-medium text-gray-900">
                      Secepatnya
                    </span>
                  </div>
                  <span className="text-[12.5px] text-[#6b5555]">
                    5 - 10 mnt
                  </span>
                </label>

                <label
                  className={`bg-white rounded-2xl px-4 py-3.5 shadow-sm border flex items-center justify-between cursor-pointer transition ${
                    waktuAmbil === 'Pilih Jam Ambil'
                      ? 'border-red-200 ring-1 ring-red-100'
                      : 'border-gray-100 hover:border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="waktuAmbil"
                      value="Pilih Jam Ambil"
                      checked={waktuAmbil === 'Pilih Jam Ambil'}
                      onChange={(e) => setWaktuAmbil(e.target.value)}
                      className="sr-only"
                    />
                    <RadioCircle checked={waktuAmbil === 'Pilih Jam Ambil'} />
                    <span className="text-[13.5px] md:text-[14px] font-medium text-gray-900">
                      Pilih Jam Ambil
                    </span>
                  </div>
                  <input
                    type="time"
                    value={pickupTime}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => {
                      setPickupTime(e.target.value);
                      setWaktuAmbil('Pilih Jam Ambil');
                    }}
                    className="text-[12.5px] text-[#6b5555] font-medium bg-transparent outline-none text-right cursor-pointer"
                  />
                </label>
              </div>
            </section>

            {/* Grup 2: Cara Terima */}
            <section>
              <h2 className="text-[13.5px] md:text-[15px] font-bold text-gray-900 mb-2.5">
                Cara Terima
              </h2>
              <div className="space-y-2.5">
                {['Ambil Di Kios', 'Antar Ke Meja'].map((option) => (
                  <label
                    key={option}
                    className={`bg-white rounded-2xl px-4 py-3.5 shadow-sm border flex items-center justify-between cursor-pointer transition ${
                      caraTerima === option
                        ? 'border-red-200 ring-1 ring-red-100'
                        : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="caraTerima"
                        value={option}
                        checked={caraTerima === option}
                        onChange={(e) => setCaraTerima(e.target.value)}
                        className="sr-only"
                      />
                      <RadioCircle checked={caraTerima === option} />
                      <span className="text-[13.5px] md:text-[14px] font-medium text-gray-900">
                        {option}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </section>

            {/* Grup 3: Metode Pembayaran */}
            <section>
              <h2 className="text-[13.5px] md:text-[15px] font-bold text-gray-900 mb-2.5">
                Metode Pembayaran
              </h2>
              <div className="space-y-2.5">
                {[
                  { value: 'QRIS', sub: 'Bayar Sekarang' },
                  { value: 'Tunai Di Kios', sub: 'Bayar Saat Ambil' }
                ].map((opt) => (
                  <label
                    key={opt.value}
                    className={`bg-white rounded-2xl px-4 py-3.5 shadow-sm border flex items-center justify-between cursor-pointer transition ${
                      metodeBayar === opt.value
                        ? 'border-red-200 ring-1 ring-red-100'
                        : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="metodeBayar"
                        value={opt.value}
                        checked={metodeBayar === opt.value}
                        onChange={(e) => setMetodeBayar(e.target.value)}
                        className="sr-only"
                      />
                      <RadioCircle checked={metodeBayar === opt.value} />
                      <span className="text-[13.5px] md:text-[14px] font-medium text-gray-900">
                        {opt.value}
                      </span>
                    </div>
                    <span className="text-[12.5px] text-[#6b5555]">
                      {opt.sub}
                    </span>
                  </label>
                ))}
              </div>
            </section>

            {/* Mobile Summary Card */}
            <div className="md:hidden">{summaryCard}</div>
          </div>

          {/* Right Column (~35%): Desktop Sticky Payment Summary */}
          <aside className="hidden md:block md:col-span-4 sticky top-24">
            {summaryCard}
          </aside>
        </div>
      </main>

      {/* Mobile Sticky Bottom Bar */}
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
          onClick={handleSubmit}
          className="checkout-btn-gradient hover:opacity-95 active:scale-[0.98] text-white font-bold text-[14px] px-5 py-3.5 rounded-xl shadow-md shadow-red-700/20 transition flex items-center justify-center gap-2 shrink-0"
        >
          <span>Lanjut Checkout</span>
          <span>&rarr;</span>
        </button>
      </footer>
    </div>
  );
}
