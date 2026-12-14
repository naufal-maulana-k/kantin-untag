import { useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation
} from 'react-router-dom';
import { CartOrderProvider } from './context/CartOrderContext';
import Login from './pages/Login';
import Beranda from './pages/Beranda';
import Jelajah from './pages/Jelajah';
import DetailKios from './pages/DetailKios';
import Keranjang from './pages/Keranjang';
import LanjutCheckout from './pages/LanjutCheckout';
import Checkout from './pages/Checkout';
import Pembayaran from './pages/Pembayaran';
import Pesanan from './pages/Pesanan';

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
      </BrowserRouter>
    </CartOrderProvider>
  );
}
