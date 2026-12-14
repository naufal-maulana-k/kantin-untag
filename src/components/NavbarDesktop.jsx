import { Link, useLocation } from 'react-router-dom';
import { useCartOrder } from '../context/CartOrderContext';

export default function NavbarDesktop() {
  const { pathname } = useLocation();
  const { cartTotalQty } = useCartOrder();

  const navItems = [
    {
      label: 'Beranda',
      to: '/beranda',
      isActive: pathname === '/beranda'
    },
    {
      label: 'Jelajah',
      to: '/jelajah',
      isActive: pathname === '/jelajah' || pathname === '/detail-kios'
    },
    {
      label: 'Pesanan',
      to: '/pesanan',
      isActive: pathname === '/pesanan'
    }
  ];

  const isCartActive =
    pathname === '/keranjang' ||
    pathname === '/lanjut-checkout' ||
    pathname === '/checkout' ||
    pathname === '/pembayaran';

  return (
    <header className="hidden md:flex sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200/80 shadow-sm">
      <div className="max-w-6xl w-full mx-auto px-6 h-16 flex items-center justify-between gap-6">
        {/* Brand Logo */}
        <Link to="/beranda" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-[#d51010] to-[#860000] text-white flex items-center justify-center shadow-sm group-hover:scale-[1.03] transition">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
            </svg>
          </div>
          <div>
            <div className="text-[16px] font-extrabold text-gray-900 leading-tight">
              Kantin Untag
            </div>
            <div className="text-[11px] font-medium text-gray-500 leading-tight">
              UNTAG Surabaya
            </div>
          </div>
        </Link>

        {/* Center Navigation */}
        <nav className="flex items-center gap-2" aria-label="Navigasi Utama">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`px-4 py-2 rounded-xl text-[14px] transition ${
                item.isActive
                  ? 'bg-[#fde8e8] text-[#b80c0c] font-bold'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 font-medium'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Action: Keranjang with Live Badge */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/keranjang"
            className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[13.5px] font-semibold transition border ${
              isCartActive
                ? 'bg-[#b80c0c] text-white border-[#b80c0c] shadow-sm'
                : 'bg-white text-gray-800 border-gray-200 hover:border-[#b80c0c] hover:text-[#b80c0c]'
            }`}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h13M9 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z"
              />
            </svg>
            <span>Keranjang</span>
            {cartTotalQty > 0 && (
              <span
                className={`min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-bold flex items-center justify-center ${
                  isCartActive
                    ? 'bg-white text-[#b80c0c]'
                    : 'bg-[#d51010] text-white'
                }`}
              >
                {cartTotalQty}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
