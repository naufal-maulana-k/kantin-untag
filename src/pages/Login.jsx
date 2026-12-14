import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [nim, setNim] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/beranda');
  };

  return (
    <div className="min-h-screen bg-white md:bg-[#f4f4f5] flex flex-col md:items-center md:justify-center md:p-6">
      <main className="w-full flex-1 md:flex-none md:max-w-4xl bg-white md:rounded-3xl md:shadow-2xl overflow-hidden flex flex-col md:grid md:grid-cols-2 md:min-h-[580px]">
        {/* Left Branding Panel (Header on Mobile, Split Left Panel on Desktop) */}
        <header className="login-header-gradient relative px-6 pt-10 pb-8 md:p-10 rounded-b-[28px] md:rounded-none overflow-hidden text-white flex flex-col justify-between">
          {/* Watermark Fork & Knife */}
          <svg
            className="absolute -right-2 bottom-[-18px] md:-right-6 md:-bottom-6 w-44 h-44 md:w-64 md:h-64 text-white/10 pointer-events-none select-none"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
          </svg>

          <div className="relative z-10">
            <div className="inline-block bg-white text-[#c81010] text-[11px] font-bold tracking-wider px-3.5 py-1.5 rounded-full mb-9 md:mb-12 shadow-sm">
              UNTAG SURABAYA
            </div>

            <div className="w-12 h-12 md:w-14 md:h-14 bg-white rounded-2xl flex items-center justify-center mb-4 md:mb-5 shadow-md">
              <svg
                className="w-6 h-6 md:w-7 md:h-7 text-[#c81010]"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
              </svg>
            </div>

            <h1 className="text-[26px] md:text-[32px] font-bold leading-tight mb-2">
              Kantin Untag
            </h1>
            <p className="text-[13px] md:text-[14px] text-white/90 leading-relaxed max-w-[300px]">
              Masuk dengan akun civitas akademika untuk mulai memesan makanan &amp; minuman di kampus
            </p>
          </div>

          <div className="hidden md:flex items-center gap-3 mt-10 pt-6 border-t border-white/15 relative z-10 text-[12.5px] text-white/85">
            <span className="inline-flex items-center gap-1.5 bg-white/15 px-3 py-1.5 rounded-full font-medium">
              15 Kios Kantin
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white/15 px-3 py-1.5 rounded-full font-medium">
              QRIS &amp; Tunai
            </span>
          </div>
        </header>

        {/* Right Form Panel */}
        <section className="flex-1 px-6 pt-7 pb-6 md:p-10 flex flex-col justify-center">
          <div className="mb-6">
            <h2 className="text-[20px] md:text-[22px] font-bold text-gray-900">
              Masuk ke Akun Kampus
            </h2>
            <p className="text-[12.5px] md:text-[13px] text-gray-500 mt-1">
              Gunakan NIM (Mahasiswa) atau NIDN / NIP (Dosen &amp; Staf)
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Input NIM / Akun Kampus */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="nim"
                  className="text-[13px] font-semibold text-gray-800"
                >
                  NIM / Akun Kampus
                </label>
                <span className="text-[12px] text-gray-400">Portal SIM</span>
              </div>
              <div className="relative flex items-center border border-gray-200 rounded-xl px-3.5 py-3 focus-within:border-[#d51010] focus-within:ring-2 focus-within:ring-red-100 transition">
                <svg
                  className="w-5 h-5 text-gray-400 mr-3 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 14l9-5-9-5-9 5 9 5z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 14l6.16-3.422A12.083 12.083 0 0112 21.5a12.083 12.083 0 01-6.16-10.922L12 14z"
                  />
                </svg>
                <input
                  id="nim"
                  type="text"
                  value={nim}
                  onChange={(e) => setNim(e.target.value)}
                  placeholder="Contoh: 1462400123"
                  className="w-full text-[14px] text-gray-800 placeholder-gray-400 outline-none bg-transparent"
                  required
                />
              </div>
            </div>

            {/* Input Kata Sandi */}
            <div>
              <label
                htmlFor="password"
                className="block text-[13px] font-semibold text-gray-800 mb-1.5"
              >
                Kata Sandi
              </label>
              <div className="relative flex items-center border border-gray-200 rounded-xl px-3.5 py-3 focus-within:border-[#d51010] focus-within:ring-2 focus-within:ring-red-100 transition">
                <svg
                  className="w-5 h-5 text-gray-400 mr-3 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 11V7a4 4 0 118 0v4"
                  />
                </svg>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi portal SIAM"
                  className="w-full text-[14px] text-gray-800 placeholder-gray-400 outline-none bg-transparent pr-8"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="text-gray-400 hover:text-gray-600 focus:outline-none ml-2"
                  aria-label="Tampilkan kata sandi"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Ingat Saya & Lupa Sandi */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 text-[13px] text-gray-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-gray-300 accent-[#d51010] cursor-pointer"
                />
                Ingat saya
              </label>
              <a
                href="#lupa-sandi"
                onClick={(e) => e.preventDefault()}
                className="text-[13px] font-semibold text-[#d51010] hover:underline"
              >
                Lupa Sandi?
              </a>
            </div>

            {/* Tombol Masuk */}
            <button
              type="submit"
              className="w-full bg-[#d51010] hover:bg-[#b80d0d] active:scale-[0.99] text-white font-semibold text-[15px] py-3.5 rounded-xl shadow-md shadow-red-600/20 transition flex items-center justify-center gap-2 mt-2"
            >
              <span>Masuk ke Kantin</span>
              <span>&rarr;</span>
            </button>
          </form>

          {/* Footer Helpdesk */}
          <footer className="mt-auto pt-10 md:pt-8 flex items-center justify-center gap-1.5 text-[12px] text-gray-500">
            <svg
              className="w-4 h-4 text-gray-400 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="9" />
              <path strokeLinecap="round" d="M12 11v5m0-8h.01" />
            </svg>
            <span>Butuh Bantuan Akun? Hubungi Helpdesk DSI Untag</span>
          </footer>
        </section>
      </main>
    </div>
  );
}
