import { Link, useLocation } from 'react-router-dom';
import { useCartOrder } from '../context/CartOrderContext';

export default function BottomNavMobile() {
  const { pathname } = useLocation();
  const { cartTotalQty } = useCartOrder();

  const isBeranda = pathname === '/beranda';
  const isJelajah = pathname === '/jelajah' || pathname === '/detail-kios';
  const isKeranjang = pathname === '/keranjang';
  const isPesanan = pathname === '/pesanan';

  return (
    <nav
      aria-label="Navigasi Bawah"
      className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-3 pt-2.5 pb-3 flex items-center justify-around z-30"
    >
      <Link
        to="/beranda"
        className={`flex flex-col items-center gap-1 w-16 ${
          isBeranda ? 'text-[#d51010]' : 'text-gray-500 hover:text-gray-800'
        }`}
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3l9-8z" />
        </svg>
        <span className={`text-[11px] ${isBeranda ? 'font-bold' : 'font-medium'}`}>
          Beranda
        </span>
        {isBeranda && <span className="w-1 h-1 rounded-full bg-[#d51010]" />}
      </Link>

      <Link
        to="/jelajah"
        className={`flex flex-col items-center gap-1 w-16 ${
          isJelajah ? 'text-[#d51010]' : 'text-gray-500 hover:text-gray-800'
        }`}
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth={isJelajah ? '2' : '1.8'}
          viewBox="0 0 24 24"
        >
          <circle cx="12" cy="12" r="9" />
          <polygon
            points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"
            fill={isJelajah ? 'currentColor' : 'none'}
          />
        </svg>
        <span className={`text-[11px] ${isJelajah ? 'font-bold' : 'font-medium'}`}>
          Jelajah
        </span>
        {isJelajah && <span className="w-1 h-1 rounded-full bg-[#d51010]" />}
      </Link>

      <Link
        to="/keranjang"
        className={`relative flex flex-col items-center gap-1 w-16 ${
          isKeranjang ? 'text-[#d51010]' : 'text-gray-500 hover:text-gray-800'
        }`}
      >
        <div className="relative">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h13M9 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z"
            />
          </svg>
          {cartTotalQty > 0 && (
            <span className="absolute -top-1.5 -right-2 bg-[#d51010] text-white text-[9.5px] font-bold min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center shadow-sm">
              {cartTotalQty}
            </span>
          )}
        </div>
        <span className={`text-[11px] ${isKeranjang ? 'font-bold' : 'font-medium'}`}>
          Keranjang
        </span>
        {isKeranjang && <span className="w-1 h-1 rounded-full bg-[#d51010]" />}
      </Link>

      <Link
        to="/pesanan"
        className={`flex flex-col items-center gap-1 w-16 ${
          isPesanan ? 'text-[#d51010]' : 'text-gray-500 hover:text-gray-800'
        }`}
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth={isPesanan ? '2' : '1.8'}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 5H7a2 2 0 00-2 2v12l3-2 3 2 3-2 3 2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2M9 12h6M9 16h4"
          />
        </svg>
        <span className={`text-[11px] ${isPesanan ? 'font-bold' : 'font-medium'}`}>
          Pesanan
        </span>
        {isPesanan && <span className="w-1 h-1 rounded-full bg-[#d51010]" />}
      </Link>
    </nav>
  );
}
