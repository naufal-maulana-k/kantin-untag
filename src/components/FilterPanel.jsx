import { FILTER_OPTIONS } from '../data/kantinData';

function FilterPill({ active, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3.5 py-2 rounded-full text-[12.5px] md:text-[13px] transition ${
        active
          ? 'bg-[#b80c0c] text-white font-semibold shadow-sm'
          : 'bg-[#f1f3f5] text-gray-700 font-medium hover:bg-gray-200/80'
      }`}
    >
      {label}
    </button>
  );
}

export default function FilterPanel({
  filters,
  onToggle,
  onReset,
  onApply,
  onClose,
  mode = 'sidebar'
}) {
  const activeCount =
    filters.jenis.length +
    (filters.status ? 1 : 0) +
    filters.populer.length +
    (filters.harga ? 1 : 0);

  const filterBody = (
    <div className="space-y-6">
      <div>
        <h3 className="text-[11.5px] font-bold tracking-wider uppercase text-[#5c6b7a] mb-3">
          JENIS MENU
        </h3>
        <div className="flex flex-wrap gap-2">
          {FILTER_OPTIONS.jenis.map((val) => (
            <FilterPill
              key={val}
              label={val}
              active={filters.jenis.includes(val)}
              onClick={() => onToggle('jenis', val)}
            />
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-[11.5px] font-bold tracking-wider uppercase text-[#5c6b7a] mb-3">
          STATUS &amp; URUTAN
        </h3>
        <div className="flex flex-wrap gap-2">
          {FILTER_OPTIONS.status.map((val) => (
            <FilterPill
              key={val}
              label={val}
              active={filters.status === val}
              onClick={() => onToggle('status', val)}
            />
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-[11.5px] font-bold tracking-wider uppercase text-[#5c6b7a] mb-3">
          FILTER POPULER DI KANTIN UNTAG
        </h3>
        <div className="flex flex-wrap gap-2">
          {FILTER_OPTIONS.populer.map((val) => (
            <FilterPill
              key={val}
              label={val}
              active={filters.populer.includes(val)}
              onClick={() => onToggle('populer', val)}
            />
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-[11.5px] font-bold tracking-wider uppercase text-[#5c6b7a] mb-3">
          RENTANG HARGA
        </h3>
        <div className="flex flex-wrap gap-2">
          {FILTER_OPTIONS.harga.map((val) => (
            <FilterPill
              key={val}
              label={val}
              active={filters.harga === val}
              onClick={() => onToggle('harga', val)}
            />
          ))}
        </div>
      </div>
    </div>
  );

  if (mode === 'sidebar') {
    return (
      <aside className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sticky top-24">
        <div className="flex items-center justify-between pb-4 mb-5 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <svg
              className="w-4 h-4 text-[#b80c0c]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" d="M4 6h16M7 12h10M10 18h4" />
            </svg>
            <h2 className="text-[16px] font-bold text-gray-900">Filter</h2>
            {activeCount > 0 && (
              <span className="bg-[#c90e0e] text-white text-[10.5px] font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                {activeCount}
              </span>
            )}
          </div>
          {activeCount > 0 && (
            <button
              type="button"
              onClick={onReset}
              className="text-[13px] font-semibold text-[#b80c0c] hover:underline transition"
            >
              Reset
            </button>
          )}
        </div>

        {filterBody}
      </aside>
    );
  }

  return (
    <div className="md:hidden fixed inset-0 z-50 flex flex-col justify-end">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/55 transition-opacity"
      />
      <div className="relative bg-white rounded-t-[26px] w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        <div className="px-5 py-4 flex items-center justify-between border-b border-gray-100 shrink-0">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={onClose}
              className="text-gray-700 hover:text-gray-900 p-0.5 -ml-1 transition"
              aria-label="Tutup filter"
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
            <h2 className="text-[18px] font-bold text-gray-900">Filter</h2>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="text-[13.5px] font-semibold text-[#b80c0c] hover:underline transition"
          >
            Reset
          </button>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-5">
          {filterBody}
        </div>

        <div className="bg-white border-t border-gray-100 px-5 py-4 flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onReset}
            className="border border-gray-300 bg-white hover:bg-gray-50 active:scale-[0.98] text-gray-700 font-semibold text-[13.5px] px-6 py-3 rounded-xl transition shrink-0"
          >
            Reset
          </button>

          <button
            type="button"
            onClick={onApply}
            className="flex-1 bg-[#b80c0c] hover:bg-[#9c0909] active:scale-[0.98] text-white font-bold text-[14px] py-3 px-4 rounded-xl shadow-md shadow-red-700/20 transition text-center"
          >
            Terapkan Filter
          </button>
        </div>
      </div>
    </div>
  );
}
