import { useState, useEffect } from 'react';
import { formatRupiah, tambahanLauk } from '../data/kantinData';

export default function OrderDetailModal({ menu, onClose, onAddToCart }) {
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [note, setNote] = useState('');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!menu) return;
    if (menu.requiredGroup) {
      const def =
        menu.requiredGroup.options[menu.requiredGroup.defaultIndex] ||
        menu.requiredGroup.options[0];
      setSelectedVariant(def);
    } else {
      setSelectedVariant(null);
    }
    setSelectedAddons([]);
    setNote('');
    setQty(1);
  }, [menu]);

  useEffect(() => {
    if (!menu) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [menu, onClose]);

  if (!menu) return null;

  const toggleAddon = (addon) => {
    setSelectedAddons((prev) => {
      const exists = prev.some((a) => a.nama === addon.nama);
      return exists
        ? prev.filter((a) => a.nama !== addon.nama)
        : [...prev, addon];
    });
  };

  const requiredExtra = selectedVariant ? selectedVariant.price || 0 : 0;
  const addonTotal = menu.hasAddons
    ? selectedAddons.reduce((sum, a) => sum + a.harga, 0)
    : 0;
  const unitPrice = menu.harga + requiredExtra + addonTotal;
  const grandTotal = unitPrice * qty;

  const handleSubmit = () => {
    onAddToCart({
      kios: 'Kantin 2',
      menuId: menu.id,
      nama: menu.nama,
      gambar: menu.gambar,
      hargaSatuan: unitPrice,
      qty,
      varian: selectedVariant ? selectedVariant.label : '',
      addons: menu.hasAddons ? selectedAddons : [],
      catatan: note.trim()
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end md:items-center md:justify-center md:p-4">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-[1px]"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Detail Pesanan"
        className="relative bg-white rounded-t-[28px] md:rounded-3xl w-full md:max-w-lg max-h-[91vh] md:max-h-[88vh] flex flex-col shadow-2xl overflow-hidden"
      >
        {/* Drag handle (Mobile only) */}
        <div className="md:hidden pt-3 pb-1 flex justify-center shrink-0">
          <div className="w-10 h-1.5 rounded-full bg-[#e6d5d5]" />
        </div>

        {/* Header */}
        <div className="px-4 md:px-6 py-3 flex items-center justify-between border-b border-gray-100 shrink-0">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="md:hidden text-gray-800 hover:text-[#c90e0e] p-1 -ml-1 transition"
              aria-label="Tutup"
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
            <div>
              <h2 className="text-[17px] font-bold text-gray-900 leading-tight">
                Detail Pesanan
              </h2>
              <div className="flex items-center gap-1 mt-0.5 text-[12px] text-[#6b5555]">
                <svg
                  className="w-3.5 h-3.5 text-[#c90e0e]"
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
                <span>Kantin 2</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-900 p-1 rounded-lg hover:bg-gray-100 transition"
            aria-label="Tutup modal"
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-4 md:px-6 pt-4 pb-6">
          <div className="w-full h-[185px] md:h-[210px] rounded-2xl overflow-hidden bg-white border border-gray-100 mb-4 shadow-sm">
            <img
              src={menu.gambar}
              alt={menu.nama}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex items-start justify-between gap-3">
            <h3 className="text-[20px] font-bold text-gray-900 leading-snug">
              {menu.nama}
            </h3>
            <span className="text-[20px] font-bold text-[#c90e0e] shrink-0">
              {formatRupiah(menu.harga)}
            </span>
          </div>

          <p className="text-[13px] text-[#6e5c5c] leading-relaxed mt-2">
            {menu.deskripsiLengkap}
          </p>

          {/* Grup Varian Wajib */}
          {menu.requiredGroup && (
            <div>
              <hr className="border-gray-100 my-5" />
              <div className="flex items-center gap-2.5 mb-3">
                <h4 className="text-[15.5px] font-bold text-gray-900">
                  {menu.requiredGroup.title}
                </h4>
                <span className="bg-[#fde8e8] text-[#c90e0e] text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                  Wajib Pilih 1
                </span>
              </div>
              <div className="space-y-2.5">
                {menu.requiredGroup.options.map((opt) => {
                  const isChecked = selectedVariant?.label === opt.label;
                  return (
                    <label
                      key={opt.label}
                      className={`flex items-center justify-between gap-3 border rounded-2xl p-3.5 cursor-pointer transition ${
                        isChecked
                          ? 'border-[#e8b4b4] bg-[#fff5f5]'
                          : 'border-[#f2e4e4] bg-[#fff9f8] hover:border-red-200'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <input
                          type="radio"
                          name="requiredChoice"
                          checked={isChecked}
                          onChange={() => setSelectedVariant(opt)}
                          className="sr-only"
                        />
                        <span
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            isChecked ? 'border-[#d51010]' : 'border-[#a88b8b]'
                          }`}
                        >
                          {isChecked && (
                            <span className="w-2.5 h-2.5 rounded-full bg-[#d51010]" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <div className="text-[13.5px] font-semibold text-gray-900">
                            {opt.label}
                          </div>
                          <div className="text-[11.5px] text-[#7a6464] mt-0.5">
                            {opt.sub}
                          </div>
                        </div>
                      </div>
                      <span className="text-[13px] font-semibold text-[#6b5555] shrink-0">
                        {opt.price > 0 ? `+${formatRupiah(opt.price)}` : 'Rp0'}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tambahan Lauk Opsional */}
          {menu.hasAddons && (
            <div>
              <hr className="border-gray-100 my-5" />
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <h4 className="text-[15.5px] font-bold text-gray-900">
                    Tambahan Lauk
                  </h4>
                  <span className="bg-[#f0e9e9] text-[#6b5555] text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                    Opsional
                  </span>
                </div>
                <span className="text-[11.5px] text-[#7a6464]">
                  Bisa pilih lebih dari 1
                </span>
              </div>

              <div className="space-y-2.5">
                {tambahanLauk.map((addon) => {
                  const checked = selectedAddons.some(
                    (a) => a.nama === addon.nama
                  );
                  return (
                    <label
                      key={addon.nama}
                      className={`flex items-center justify-between gap-3 border rounded-2xl p-3.5 cursor-pointer transition ${
                        checked
                          ? 'border-[#e8b4b4] bg-[#fff5f5]'
                          : 'border-[#f2e4e4] bg-[#fff9f8] hover:border-red-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAddon(addon)}
                          className="w-4 h-4 rounded accent-[#d51010] cursor-pointer"
                        />
                        <span className="text-[13.5px] font-medium text-gray-900">
                          {addon.nama}
                        </span>
                      </div>
                      <span className="text-[13px] font-semibold text-[#6b5555]">
                        +{formatRupiah(addon.harga)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          <hr className="border-gray-100 my-5" />

          <div>
            <label
              htmlFor="orderNote"
              className="block text-[14.5px] font-bold text-gray-900 mb-2"
            >
              Catatan untuk Penjual (Opsional)
            </label>
            <input
              id="orderNote"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Contoh: Es sedikit, sambal dipisah..."
              className="w-full bg-[#fff9f8] border border-[#f2e4e4] rounded-xl px-3.5 py-2.5 text-[13px] text-gray-800 placeholder-gray-400 outline-none focus:border-[#d51010]"
            />
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="bg-white border-t border-gray-100 px-4 md:px-6 py-3.5 flex items-center gap-3 shrink-0 shadow-[0_-4px_16px_rgba(0,0,0,0.04)]">
          <div className="flex items-center gap-3 bg-gray-100 rounded-xl px-2.5 py-2 shrink-0">
            <button
              type="button"
              onClick={() => setQty((prev) => Math.max(1, prev - 1))}
              className="w-7 h-7 rounded-lg bg-white text-gray-700 font-bold shadow-sm hover:text-[#c90e0e] active:scale-95 transition flex items-center justify-center"
              aria-label="Kurangi jumlah"
            >
              −
            </button>
            <span className="text-[14px] font-bold text-gray-900 w-5 text-center">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => setQty((prev) => prev + 1)}
              className="w-7 h-7 rounded-lg bg-white text-[#c90e0e] font-bold shadow-sm hover:bg-red-50 active:scale-95 transition flex items-center justify-center"
              aria-label="Tambah jumlah"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="flex-1 bg-[#d51010] hover:bg-[#b80d0d] active:scale-[0.98] text-white font-bold text-[13.5px] py-3 px-4 rounded-xl shadow-md shadow-red-600/20 transition flex items-center justify-between"
          >
            <span>Tambah ke Keranjang</span>
            <span>{formatRupiah(grandTotal)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
