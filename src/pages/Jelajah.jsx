import { useState, useMemo } from 'react';
import NavbarDesktop from '../components/NavbarDesktop';
import BottomNavMobile from '../components/BottomNavMobile';
import KiosCard from '../components/KiosCard';
import FilterPanel from '../components/FilterPanel';
import { dataKios } from '../data/kantinData';

const EMPTY_FILTERS = { jenis: [], status: '', populer: [], harga: '' };

const QUICK_CHIPS = [
  { key: 'semua', label: 'Semua Kios' },
  { key: 'terpopuler', label: 'Terpopuler' },
  { key: 'termurah', label: 'Termurah' },
  { key: 'buka', label: 'Buka Sekarang' }
];

function toggleFilterValue(prev, group, val) {
  if (group === 'jenis' || group === 'populer') {
    const exists = prev[group].includes(val);
    return {
      ...prev,
      [group]: exists
        ? prev[group].filter((item) => item !== val)
        : [...prev[group], val]
    };
  }
  return {
    ...prev,
    [group]: prev[group] === val ? '' : val
  };
}

export default function Jelajah() {
  const [search, setSearch] = useState('');
  const [activeQuickChip, setActiveQuickChip] = useState('semua');
  const [appliedFilters, setAppliedFilters] = useState(EMPTY_FILTERS);
  const [draftFilters, setDraftFilters] = useState(EMPTY_FILTERS);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  const appliedFilterCount =
    appliedFilters.jenis.length +
    (appliedFilters.status ? 1 : 0) +
    appliedFilters.populer.length +
    (appliedFilters.harga ? 1 : 0);

  const openFilterModal = () => {
    setDraftFilters({
      jenis: [...appliedFilters.jenis],
      status: appliedFilters.status,
      populer: [...appliedFilters.populer],
      harga: appliedFilters.harga
    });
    setIsFilterModalOpen(true);
  };

  const handleToggleDraft = (group, val) => {
    setDraftFilters((prev) => toggleFilterValue(prev, group, val));
  };

  const handleToggleSidebar = (group, val) => {
    setAppliedFilters((prev) => toggleFilterValue(prev, group, val));
  };

  const handleResetAll = () => {
    setDraftFilters(EMPTY_FILTERS);
    setAppliedFilters(EMPTY_FILTERS);
  };

  const handleApplyModal = () => {
    setAppliedFilters({
      jenis: [...draftFilters.jenis],
      status: draftFilters.status,
      populer: [...draftFilters.populer],
      harga: draftFilters.harga
    });
    setIsFilterModalOpen(false);
  };

  const filteredList = useMemo(() => {
    const keyword = search.toLowerCase().trim();
    let list = [...dataKios];

    if (keyword) {
      list = list.filter(
        (item) =>
          item.nama.toLowerCase().includes(keyword) ||
          item.menu.toLowerCase().includes(keyword)
      );
    }

    if (activeQuickChip === 'terpopuler') {
      list.sort((a, b) => b.rating - a.rating);
    } else if (activeQuickChip === 'termurah') {
      list.sort((a, b) => a.harga - b.harga);
    } else if (activeQuickChip === 'buka') {
      list = list.filter((item) => item.status === 'Buka');
    }

    if (appliedFilters.jenis.length > 0) {
      list = list.filter((item) =>
        appliedFilters.jenis.some((j) => item.jenis.includes(j))
      );
    }

    if (appliedFilters.populer.length > 0) {
      list = list.filter((item) =>
        appliedFilters.populer.every((p) => item.populer.includes(p))
      );
    }

    if (appliedFilters.harga === 'Di bawah Rp15.000') {
      list = list.filter((item) => item.harga < 15000);
    } else if (appliedFilters.harga === 'Rp15.000 – Rp20.000') {
      list = list.filter((item) => item.harga >= 15000 && item.harga <= 20000);
    }

    if (appliedFilters.status === 'Buka Sekarang') {
      list = list.filter((item) => item.status === 'Buka');
    } else if (appliedFilters.status === 'Rating Tertinggi') {
      list.sort((a, b) => b.rating - a.rating);
    } else if (appliedFilters.status === 'Terlaris') {
      list.sort((a, b) => b.terlaris - a.terlaris);
    } else if (appliedFilters.status === 'Termurah') {
      list.sort((a, b) => a.harga - b.harga);
    }

    return list;
  }, [search, activeQuickChip, appliedFilters]);

  return (
    <div className="min-h-screen bg-[#f4f4f5] flex flex-col">
      <NavbarDesktop />

      {/* Mobile Sticky Header + Search + Quick Chips */}
      <div className="md:hidden sticky top-0 z-20 bg-[#f4f4f5] pb-2">
        <header className="header-gradient relative px-5 pt-5 pb-12 rounded-b-[24px] overflow-hidden text-white">
          <svg
            className="absolute -right-2 bottom-[-16px] w-32 h-32 text-white/10 pointer-events-none select-none"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
          </svg>
          <h1 className="text-[22px] font-bold leading-snug relative z-10 pr-6">
            Temukan Makanan dan Minuman Favoritmu
          </h1>
          <p className="text-[12.5px] text-white/90 mt-1.5 relative z-10">
            Jelajahi 15 Kios Kantin Untag
          </p>
        </header>

        <div className="px-4 -mt-7 relative z-20">
          <div className="bg-white rounded-2xl shadow-md px-3.5 py-3 flex items-center gap-2.5 border border-gray-100">
            <svg
              className="w-5 h-5 text-gray-500 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" />
              <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nasi goreng, ayam geprek, atau Kantin 1–15..."
              className="w-full text-[13px] text-gray-700 placeholder-gray-600 outline-none bg-transparent truncate"
            />
          </div>
        </div>

        <section className="mt-3">
          <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar px-4 py-1">
            <button
              type="button"
              onClick={openFilterModal}
              className={`inline-flex items-center gap-1.5 bg-white text-[12.5px] px-3.5 py-2 rounded-full shadow-sm border shrink-0 transition ${
                appliedFilterCount > 0
                  ? 'border-[#c90e0e] text-[#c90e0e] font-semibold'
                  : 'border-gray-100 text-gray-700 font-medium hover:border-red-200'
              }`}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" d="M4 6h16M7 12h10M10 18h4" />
              </svg>
              <span>Filter</span>
              {appliedFilterCount > 0 && (
                <span className="bg-[#c90e0e] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {appliedFilterCount}
                </span>
              )}
            </button>

            {QUICK_CHIPS.map((chip) => {
              const isActive = activeQuickChip === chip.key;
              return (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => setActiveQuickChip(chip.key)}
                  className={`text-[12.5px] px-4 py-2 rounded-full shadow-sm shrink-0 transition ${
                    isActive
                      ? 'bg-[#c90e0e] text-white font-semibold'
                      : 'bg-white text-gray-700 font-medium border border-gray-100'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-6 pt-2 md:py-6 pb-24 md:pb-12">
        {/* Desktop Header Banner */}
        <section className="hidden md:block mb-6">
          <div className="header-gradient relative rounded-3xl px-8 py-7 text-white overflow-hidden shadow-md">
            <svg
              className="absolute right-4 -bottom-8 w-48 h-48 text-white/10 pointer-events-none select-none"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
            </svg>
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h1 className="text-[26px] font-extrabold leading-tight">
                  Temukan Makanan dan Minuman Favoritmu
                </h1>
                <p className="text-[14px] text-white/90 mt-1">
                  Jelajahi 15 Kios Kantin Untag
                </p>
              </div>
              <div className="bg-white rounded-2xl shadow-md px-4 py-3 flex items-center gap-2.5 w-full lg:w-[400px] shrink-0">
                <svg
                  className="w-5 h-5 text-gray-500 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
                </svg>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari nasi goreng, ayam geprek, atau Kantin 1–15..."
                  className="w-full text-[13.5px] text-gray-800 placeholder-gray-600 outline-none bg-transparent"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Responsive 2-Column Layout on Desktop */}
        <div className="md:grid md:grid-cols-12 md:gap-6 items-start">
          {/* Desktop Permanent Filter Sidebar */}
          <div className="hidden md:block md:col-span-4 lg:col-span-3">
            <FilterPanel
              mode="sidebar"
              filters={appliedFilters}
              onToggle={handleToggleSidebar}
              onReset={handleResetAll}
            />
          </div>

          {/* Kios Listing Column */}
          <section className="md:col-span-8 lg:col-span-9">
            {/* Desktop Quick Chips */}
            <div className="hidden md:flex items-center justify-between gap-3 mb-4 flex-wrap">
              <div className="flex items-center gap-2 flex-wrap">
                {QUICK_CHIPS.map((chip) => {
                  const isActive = activeQuickChip === chip.key;
                  return (
                    <button
                      key={chip.key}
                      type="button"
                      onClick={() => setActiveQuickChip(chip.key)}
                      className={`text-[13px] px-4 py-2 rounded-full shadow-sm transition ${
                        isActive
                          ? 'bg-[#c90e0e] text-white font-semibold'
                          : 'bg-white text-gray-700 font-medium border border-gray-200 hover:border-red-200'
                      }`}
                    >
                      {chip.label}
                    </button>
                  );
                })}
              </div>
              <span className="text-[13px] text-gray-600 font-medium">
                Menampilkan {filteredList.length} kios
              </span>
            </div>

            {/* Mobile Header */}
            <div className="flex md:hidden items-center justify-between mb-3">
              <h2 className="text-[16px] font-bold text-gray-900">
                Daftar Kios Kantin Untag
              </h2>
              <span className="text-[11.5px] text-gray-700 font-medium">
                {filteredList.length} kios
              </span>
            </div>

            {filteredList.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center text-gray-600 text-sm shadow-sm border border-gray-100">
                <p className="font-semibold text-gray-800">
                  Tidak ada kios yang cocok
                </p>
                <p className="text-xs text-gray-700 mt-1 mb-3">
                  Coba kurangi atau reset filter yang dipilih.
                </p>
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="text-xs font-bold text-[#c90e0e] hover:underline"
                >
                  Reset Semua Filter
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 md:gap-4">
                {filteredList.map((kios) => (
                  <KiosCard key={kios.id} kios={kios} variant="jelajah" />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Mobile Bottom Sheet Filter Modal */}
      {isFilterModalOpen && (
        <FilterPanel
          mode="modal"
          filters={draftFilters}
          onToggle={handleToggleDraft}
          onReset={() => setDraftFilters(EMPTY_FILTERS)}
          onApply={handleApplyModal}
          onClose={() => setIsFilterModalOpen(false)}
        />
      )}

      <BottomNavMobile />
    </div>
  );
}
