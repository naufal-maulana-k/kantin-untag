import { useNavigate } from 'react-router-dom';
import { formatRupiah } from '../data/kantinData';

export default function KiosCard({ kios, variant = 'featured' }) {
  const navigate = useNavigate();

  if (variant === 'jelajah') {
    const isOpen = kios.status === 'Buka';

    return (
      <article className="bg-white rounded-2xl p-3.5 shadow-sm flex gap-3.5 border border-gray-100 hover:border-red-100 hover:shadow-md transition">
        <div className="relative w-[86px] h-[86px] rounded-xl bg-[#dcdcf0] flex items-center justify-center shrink-0 overflow-hidden">
          <span className="absolute top-1.5 left-1.5 bg-[#c90e0e] text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-sm">
            Kios #{kios.id}
          </span>
          <svg
            className="w-5 h-5 text-indigo-400/80"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 15l-5-5L5 21"
            />
          </svg>
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[15px] font-bold text-gray-900 truncate">
                {kios.nama}
              </h3>
              <div className="flex items-center gap-1 text-[12px] font-bold text-amber-500 shrink-0">
                <span>★</span>
                <span>{kios.rating}</span>
              </div>
            </div>
            <p className="text-[11.5px] text-gray-500 truncate mt-1">
              {kios.menu}
            </p>
          </div>

          <div className="border-t border-gray-100 mt-2.5 pt-2.5 flex items-center justify-between gap-1.5">
            <div className="flex items-center flex-wrap gap-1.5">
              <span className="text-[12px] font-bold text-[#b80c0c]">
                Mulai {formatRupiah(kios.harga)}
              </span>
              {isOpen ? (
                <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-600 text-[10.5px] font-semibold px-2 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Buka
                </span>
              ) : (
                <span className="inline-flex items-center bg-gray-700 text-white text-[10.5px] font-semibold px-2 py-0.5 rounded-full">
                  Tutup
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => navigate('/detail-kios')}
              className="border border-[#c90e0e] text-[#c90e0e] hover:bg-[#c90e0e] hover:text-white text-[11.5px] font-semibold px-3 py-1.5 rounded-lg transition active:scale-95 shrink-0"
            >
              Lihat Kios
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="bg-white rounded-2xl p-3 md:p-4 shadow-sm flex gap-3 md:gap-4 border border-gray-100 hover:border-red-100 hover:shadow-md transition">
      <img
        src={kios.gambar}
        alt={kios.alt || kios.nama}
        width="92"
        height="92"
        loading="lazy"
        decoding="async"
        className="w-[84px] h-[84px] md:w-[92px] md:h-[92px] rounded-xl object-cover shrink-0 bg-gray-100"
      />
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[14.5px] font-bold text-gray-900 leading-snug">
              {kios.nama}
            </h3>
            <div className="flex items-center gap-0.5 text-[12px] font-semibold text-amber-500 shrink-0">
              <span>★</span>
              <span>{kios.rating}</span>
            </div>
          </div>
          <p className="text-[12px] text-gray-500 truncate mt-1">{kios.menu}</p>
        </div>
        <div className="flex items-center justify-between gap-2 mt-2.5">
          <div className="text-[13.5px] font-bold text-[#b80c0c]">
            {formatRupiah(kios.harga)}{' '}
            <span className="text-[11px] font-normal text-gray-500">/porsi</span>
          </div>
          <button
            type="button"
            onClick={() => navigate('/detail-kios')}
            className="border border-[#b80c0c] text-[#b80c0c] hover:bg-[#b80c0c] hover:text-white text-[12px] font-semibold px-3 py-1 rounded-lg transition active:scale-95 shrink-0"
          >
            + Tambah
          </button>
        </div>
      </div>
    </article>
  );
}
