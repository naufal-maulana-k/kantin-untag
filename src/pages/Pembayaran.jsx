import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import NavbarDesktop from '../components/NavbarDesktop';
import { formatRupiah } from '../data/kantinData';
import { useCartOrder } from '../context/CartOrderContext';

export default function Pembayaran() {
  const navigate = useNavigate();
  const { currentOrder, completePayment } = useCartOrder();

  const [remainingSeconds, setRemainingSeconds] = useState(14 * 60 + 32);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = String(Math.floor(remainingSeconds / 60)).padStart(2, '0');
  const seconds = String(remainingSeconds % 60).padStart(2, '0');
  const countdownText = `${minutes}:${seconds}`;

  const totalBayar =
    currentOrder && currentOrder.totalBayar ? currentOrder.totalBayar : 26760;
  const kiosName = (currentOrder && currentOrder.kios) || 'Kantin 2';
  const orderId = (currentOrder && currentOrder.orderId) || '#PS014';

  const handleFinishOrder = () => {
    completePayment();
    navigate('/pesanan');
  };

  const handleCancel = () => {
    if (window.confirm(`Yakin ingin membatalkan pesanan ${orderId}?`)) {
      navigate('/lanjut-checkout');
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f4f5] flex flex-col">
      <NavbarDesktop />

      {/* Mobile Sticky Top Bar */}
      <header className="md:hidden sticky top-0 z-30 bg-white px-4 py-3.5 flex items-center gap-3.5 border-b border-gray-100">
        <Link
          to="/checkout"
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
        <h1 className="text-[18px] font-bold text-gray-900">Pembayaran</h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 md:px-6 pt-4 md:py-8 pb-36 md:pb-12 space-y-5">
        {/* Desktop Breadcrumb & Heading */}
        <div className="hidden md:block">
          <Link
            to="/checkout"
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
            <span>Kembali ke Checkout</span>
          </Link>
          <h1 className="text-[24px] font-extrabold text-gray-900">
            Pembayaran QRIS
          </h1>
        </div>

        {/* Banner Status Menunggu Pembayaran */}
        <section className="bg-[#fdf2d6] border border-[#f5e1b2] rounded-2xl p-3.5 md:p-4 flex items-start gap-3 shadow-sm">
          <div className="text-[#8a5a10] mt-0.5 shrink-0">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="9" />
              <path strokeLinecap="round" d="M12 7v5l3 2" />
            </svg>
          </div>
          <div className="text-[12.5px] md:text-[13.5px] leading-relaxed text-[#7a4f0e]">
            <h2 className="font-bold text-[13.5px] md:text-[14.5px] text-[#7a4f0e]">
              Menunggu Pembayaran
            </h2>
            <p className="mt-0.5">
              Mohon selesaikan pembayaran dalam{' '}
              <strong className="font-bold">{countdownText}</strong> pesanan
              akan diproses begitu pembayaran kami terima.
            </p>
          </div>
        </section>

        {/* Side-by-Side QRIS & Instructions on Desktop */}
        <div className="md:grid md:grid-cols-12 md:gap-6 items-start space-y-5 md:space-y-0">
          {/* Card QRIS */}
          <section className="md:col-span-6 bg-white rounded-[22px] p-6 md:p-8 shadow-md border border-gray-200/80 flex flex-col items-center text-center">
            <div className="p-2 bg-white rounded-xl">
              <svg
                className="w-[155px] h-[155px] md:w-[190px] md:h-[190px] text-black"
                viewBox="0 0 29 29"
                fill="currentColor"
                shapeRendering="crispEdges"
                aria-label="Kode QRIS Kantin 2"
              >
                <path d="M0 0h7v7H0V0zm1 1v5h5V1H1zm1 1h3v3H2V2z" />
                <path d="M22 0h7v7h-7V0zm1 1v5h5V1h-5zm1 1h3v3h-3V2z" />
                <path d="M0 22h7v7H0v-7zm1 1v5h5v-5H1zm1 1h3v3H2v-3z" />
                <path d="M9 0h2v1H9zm4 0h3v2h-2V1h-1zm5 0h2v2h-2zM8 2h2v2H8zm4 1h2v3h-2zm5 0h3v1h-3zM9 5h2v2H9zm5 1h3v2h-3zm4-1h2v3h-2zM0 8h2v2H0zm3 1h3v2H3zm4-1h3v2H7zm4 1h2v3h-2zm4-1h3v2h-3zm4 0h2v2h-2zm3 1h2v3h-2zm3-1h4v2h-4zM1 11h2v3H1zm4 1h3v2H5zm5-1h2v2h-2zm3 1h4v2h-4zm5-1h2v3h-2zm4 1h3v2h-3zm4 0h3v3h-3zM0 15h3v2H0zm4 0h2v3H4zm3 1h4v2H7zm5-1h2v3h-2zm3 1h3v2h-3zm4-1h3v2h-3zm4 1h2v3h-2zm3 0h3v2h-3zM1 18h2v2H1zm4 1h3v2H5zm4-1h2v3H9zm3 1h3v2h-3zm4-1h4v2h-4zm5 1h2v2h-2zm4-1h4v2h-4zM8 22h3v2H8zm4 0h2v3h-2zm3 1h3v2h-3zm4-1h2v2h-2zm3 0h3v3h-3zm4 1h3v2h-3zM9 25h2v4H9zm3 1h4v3h-4zm5-1h2v3h-2zm3 1h3v3h-3zm5-1h4v2h-4zm1 3h3v1h-3z" />
              </svg>
            </div>

            <p className="text-[12.5px] md:text-[13.5px] font-medium text-[#6b5555] mt-3">
              Kode QR &nbsp;•&nbsp; {kiosName}
            </p>

            <p className="text-[12.5px] text-[#6b5555] mt-3">Total Bayar</p>
            <div className="text-[20px] md:text-[24px] font-extrabold text-gray-900 mt-0.5">
              {formatRupiah(totalBayar)}
            </div>
          </section>

          {/* Instruksi + Desktop Actions */}
          <div className="md:col-span-6 md:bg-white md:rounded-[22px] md:p-6 md:shadow-sm md:border md:border-gray-100 flex flex-col justify-between">
            <div>
              <h2 className="hidden md:block text-[16px] font-bold text-gray-900 mb-3">
                Cara Pembayaran
              </h2>
              <ol className="text-[12px] md:text-[13.5px] text-[#6b5555] space-y-2 list-decimal list-inside px-1 md:px-0 leading-relaxed">
                <li>Buka aplikasi bank atau dompet digital Anda.</li>
                <li>Pindai kode QRIS di atas, lalu konfirmasi jumlahnya.</li>
                <li>Kembali ke sini; status pesanan diperbarui otomatis.</li>
              </ol>
            </div>

            {/* Desktop Action Buttons */}
            <div className="hidden md:block mt-8 pt-6 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setShowSuccessModal(true)}
                className="w-full btn-red-gradient hover:opacity-95 active:scale-[0.99] text-white font-bold text-[14.5px] py-3.5 rounded-xl shadow-md shadow-red-800/20 transition"
              >
                Cek status
              </button>

              <button
                type="button"
                onClick={handleCancel}
                className="w-full mt-3 py-2 text-[13.5px] font-semibold text-[#b80c0c] hover:underline transition"
              >
                Batalkan pesanan
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Sticky Bottom Actions */}
      <footer className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 pt-3.5 pb-4 shadow-[0_-4px_16px_rgba(0,0,0,0.05)] z-30">
        <button
          type="button"
          onClick={() => setShowSuccessModal(true)}
          className="w-full btn-red-gradient hover:opacity-95 active:scale-[0.99] text-white font-bold text-[14px] py-3.5 rounded-xl shadow-md shadow-red-800/20 transition"
        >
          Cek status
        </button>

        <button
          type="button"
          onClick={handleCancel}
          className="w-full mt-2.5 py-1.5 text-[13.5px] font-semibold text-[#b80c0c] hover:underline transition"
        >
          Batalkan pesanan
        </button>
      </footer>

      {/* Modal Status Pembayaran Berhasil */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] flex items-center justify-center p-5">
          <div className="bg-white rounded-3xl p-6 md:p-8 w-full max-w-sm text-center shadow-2xl">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-3">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="text-[18px] md:text-[20px] font-bold text-gray-900">
              Pembayaran Diterima!
            </h3>
            <p className="text-[12.5px] md:text-[13.5px] text-gray-500 mt-1.5 leading-relaxed">
              Pesanan <strong className="text-gray-800">{orderId}</strong> di{' '}
              <strong className="text-gray-800">{kiosName}</strong> sedang
              disiapkan.
            </p>
            <button
              type="button"
              onClick={handleFinishOrder}
              className="w-full mt-5 btn-red-gradient hover:opacity-95 text-white font-bold text-[13.5px] md:text-[14px] py-3 rounded-xl shadow-sm transition"
            >
              Lihat Pesanan Saya
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
