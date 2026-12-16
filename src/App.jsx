import { useEffect, lazy, Suspense } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation
} from 'react-router-dom';
import { CartOrderProvider } from './context/CartOrderContext';

const Login = lazy(() => import('./pages/Login'));
const Beranda = lazy(() => import('./pages/Beranda'));
const Jelajah = lazy(() => import('./pages/Jelajah'));
const DetailKios = lazy(() => import('./pages/DetailKios'));
const Keranjang = lazy(() => import('./pages/Keranjang'));
const LanjutCheckout = lazy(() => import('./pages/LanjutCheckout'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Pembayaran = lazy(() => import('./pages/Pembayaran'));
const Pesanan = lazy(() => import('./pages/Pesanan'));

function PageLoader() {
  return (
    <div className="min-h-screen bg-[#f4f4f5] flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-[3px] border-[#fde8e8] border-t-[#d51010] animate-spin" />
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <CartOrderProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/beranda" element={<Beranda />} />
            <Route path="/jelajah" element={<Jelajah />} />
            <Route path="/detail-kios" element={<DetailKios />} />
            <Route path="/keranjang" element={<Keranjang />} />
            <Route path="/lanjut-checkout" element={<LanjutCheckout />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/pembayaran" element={<Pembayaran />} />
            <Route path="/pesanan" element={<Pesanan />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </CartOrderProvider>
  );
}
