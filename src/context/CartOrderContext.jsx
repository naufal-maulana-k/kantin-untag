import { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';

const STORAGE_KEYS = {
  CART: 'kantinUntagCart',
  CHECKOUT: 'kantinUntagCheckout',
  ORDER: 'kantinUntagOrder',
  HISTORY: 'kantinUntagHistory'
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function normalizeCartItem(item) {
  return {
    ...item,
    kios:
      item.kios === 'Kantin 2'
        ? 'Kantin 2 - Ayam Geprek'
        : item.kios || 'Kantin 2 - Ayam Geprek',
    selected: item.selected !== undefined ? item.selected : true
  };
}

const CartOrderContext = createContext(null);

export function CartOrderProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const stored = readStorage(STORAGE_KEYS.CART, []);
    return Array.isArray(stored) ? stored.map(normalizeCartItem) : [];
  });

  const [checkoutItems, setCheckoutItems] = useState(() => {
    const stored = readStorage(STORAGE_KEYS.CHECKOUT, null);
    return Array.isArray(stored) ? stored.map(normalizeCartItem) : null;
  });

  const [currentOrder, setCurrentOrder] = useState(() =>
    readStorage(STORAGE_KEYS.ORDER, null)
  );

  const [orderHistory, setOrderHistory] = useState(() => {
    const stored = readStorage(STORAGE_KEYS.HISTORY, []);
    return Array.isArray(stored) ? stored : [];
  });

  // Sinkronisasi otomatis ke localStorage
  useEffect(() => {
    if (cartItems.length > 0) {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cartItems));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CART);
    }
  }, [cartItems]);

  useEffect(() => {
    if (checkoutItems && checkoutItems.length > 0) {
      localStorage.setItem(STORAGE_KEYS.CHECKOUT, JSON.stringify(checkoutItems));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CHECKOUT);
    }
  }, [checkoutItems]);

  useEffect(() => {
    if (currentOrder) {
      localStorage.setItem(STORAGE_KEYS.ORDER, JSON.stringify(currentOrder));
    } else {
      localStorage.removeItem(STORAGE_KEYS.ORDER);
    }
  }, [currentOrder]);

  useEffect(() => {
    if (orderHistory.length > 0) {
      localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(orderHistory));
    } else {
      localStorage.removeItem(STORAGE_KEYS.HISTORY);
    }
  }, [orderHistory]);

  const addToCart = useCallback((item) => {
    setCartItems((prev) => [...prev, normalizeCartItem(item)]);
  }, []);

  const toggleCartItem = useCallback((index) => {
    setCartItems((prev) =>
      prev.map((item, idx) =>
        idx === index ? { ...item, selected: !item.selected } : item
      )
    );
  }, []);

  const toggleCartGroup = useCallback((kiosName) => {
    setCartItems((prev) => {
      const groupItems = prev.filter((i) => i.kios === kiosName);
      const nextState = !groupItems.every((i) => i.selected);
      return prev.map((i) =>
        i.kios === kiosName ? { ...i, selected: nextState } : i
      );
    });
  }, []);

  const toggleSelectAllCart = useCallback(() => {
    setCartItems((prev) => {
      if (prev.length === 0) return prev;
      const nextState = !prev.every((i) => i.selected);
      return prev.map((i) => ({ ...i, selected: nextState }));
    });
  }, []);

  const changeCartQty = useCallback((index, delta) => {
    setCartItems((prev) => {
      const target = prev[index];
      if (!target) return prev;
      const nextQty = target.qty + delta;
      if (nextQty <= 0) {
        return prev.filter((_, idx) => idx !== index);
      }
      return prev.map((item, idx) =>
        idx === index ? { ...item, qty: nextQty } : item
      );
    });
  }, []);

  const removeCartItem = useCallback((index) => {
    setCartItems((prev) => prev.filter((_, idx) => idx !== index));
  }, []);

  const proceedToLanjutCheckout = useCallback(() => {
    const selected = cartItems.filter((i) => i.selected);
    if (selected.length === 0) return false;
    setCheckoutItems(selected);
    return true;
  }, [cartItems]);

  const syncCheckoutAndCart = useCallback((nextItems) => {
    const normalized = nextItems.map(normalizeCartItem);
    setCheckoutItems(normalized);
    setCartItems(normalized);
  }, []);

  const saveOrderDetails = useCallback((orderObj) => {
    setCurrentOrder(orderObj);
  }, []);

  const activeCheckoutItems = useMemo(() => {
    if (checkoutItems && checkoutItems.length > 0) return checkoutItems;
    return cartItems;
  }, [checkoutItems, cartItems]);

  const completePayment = useCallback(() => {
    const order = currentOrder || {};
    const newEntry = {
      orderId: order.orderId || '#PS014',
      kios: order.kios || 'Kantin 2 - Ayam Geprek',
      waktuAmbil: order.waktuAmbil || 'Secepatnya',
      caraTerima: order.caraTerima || 'Ambil Di Kios',
      metodeBayar: order.metodeBayar || 'QRIS',
      totalBayar: order.totalBayar || 0,
      status: 'Sedang Disiapkan',
      tanggal: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      items: activeCheckoutItems
    };

    setOrderHistory((prev) => [newEntry, ...prev]);
    setCartItems([]);
    setCheckoutItems(null);
  }, [currentOrder, activeCheckoutItems]);

  const cancelOrderInHistory = useCallback((index) => {
    setOrderHistory((prev) =>
      prev.map((order, idx) =>
        idx === index ? { ...order, status: 'Dibatalkan' } : order
      )
    );
  }, []);

  const clearAllHistory = useCallback(() => {
    setOrderHistory([]);
  }, []);

  const cartTotalQty = useMemo(
    () => cartItems.reduce((sum, item) => sum + (item.qty || 1), 0),
    [cartItems]
  );

  const cartTotalPrice = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) => sum + item.hargaSatuan * (item.qty || 1),
        0
      ),
    [cartItems]
  );

  const activeOrder = useMemo(
    () => orderHistory.find((o) => o.status === 'Sedang Disiapkan') || null,
    [orderHistory]
  );

  const value = useMemo(
    () => ({
      cartItems,
      checkoutItems,
      activeCheckoutItems,
      currentOrder,
      orderHistory,
      cartTotalQty,
      cartTotalPrice,
      activeOrder,
      addToCart,
      toggleCartItem,
      toggleCartGroup,
      toggleSelectAllCart,
      changeCartQty,
      removeCartItem,
      proceedToLanjutCheckout,
      syncCheckoutAndCart,
      saveOrderDetails,
      completePayment,
      cancelOrderInHistory,
      clearAllHistory
    }),
    [
      cartItems,
      checkoutItems,
      activeCheckoutItems,
      currentOrder,
      orderHistory,
      cartTotalQty,
      cartTotalPrice,
      activeOrder,
      addToCart,
      toggleCartItem,
      toggleCartGroup,
      toggleSelectAllCart,
      changeCartQty,
      removeCartItem,
      proceedToLanjutCheckout,
      syncCheckoutAndCart,
      saveOrderDetails,
      completePayment,
      cancelOrderInHistory,
      clearAllHistory
    ]
  );

  return (
    <CartOrderContext.Provider value={value}>
      {children}
    </CartOrderContext.Provider>
  );
}

export function useCartOrder() {
  const ctx = useContext(CartOrderContext);
  if (!ctx) {
    throw new Error('useCartOrder must be used within a CartOrderProvider');
  }
  return ctx;
}
