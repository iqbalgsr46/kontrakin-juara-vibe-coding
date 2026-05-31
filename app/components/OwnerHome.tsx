import { Dispatch, SetStateAction } from 'react';
import OwnerTopNavBar from './OwnerTopNavBar';

export default function OwnerHome({ setStep }: { setStep: Dispatch<SetStateAction<number>> }) {
  return (
    <>
      <style>
        {`
          @keyframes float-smooth {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-8px) rotate(1deg); }
          }
          .hover-float-smooth:hover {
            animation: float-smooth 2s ease-in-out infinite;
          }
          @keyframes pulse-soft {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.03); }
          }
          .hover-pulse-soft:hover {
            animation: pulse-soft 1.5s ease-in-out infinite;
          }
          @keyframes gentle-swing {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(-3deg); }
            75% { transform: rotate(3deg); }
          }
          .hover-gentle-swing:hover {
            animation: gentle-swing 2.5s ease-in-out infinite;
          }
          @keyframes bg-pan {
            0% { background-position: 0px 0px; }
            100% { background-position: 40px 40px; }
          }
          .brutal-grid-bg {
            background-color: #f9f9f9;
            background-image: linear-gradient(#cbc3d7 2px, transparent 2px), linear-gradient(90deg, #cbc3d7 2px, transparent 2px);
            background-size: 40px 40px;
            animation: bg-pan 10s linear infinite;
          }
        `}
      </style>
      <div className="brutal-grid-bg text-[#1a1c1c] font-sans min-h-screen flex flex-col selection:bg-[#6b38d4] selection:text-white overflow-hidden">
        <OwnerTopNavBar setStep={setStep} active="Home" />

        <main className="max-w-[1440px] mx-auto px-4 md:px-6 py-12 w-full flex-grow space-y-20 relative z-10">
        
        {/* Header Section */}
        <section className="flex flex-col lg:flex-row items-center gap-10">
          <div className="lg:w-1/2 space-y-6 relative">
            {/* Decorative background element */}
            <div className="absolute -top-10 -left-10 w-24 h-24 bg-[#ffdad6] rounded-full border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover-gentle-swing mix-blend-multiply hidden md:block"></div>
            
            <h1 className="font-display text-[40px] md:text-[56px] leading-[1.1] font-black text-[#1a1c1c] tracking-tighter relative z-10 drop-shadow-[2px_2px_0_#ffffff]">
              Kelola & Pasarkan Kontrakan Anda Secara <span className="bg-[#6dfe9c] px-3 py-1 inline-block border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] transform -rotate-2 hover:rotate-2 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] cursor-default mx-1 hover-float-smooth">Profesional</span>
            </h1>
            <p className="font-sans text-[16px] md:text-[20px] text-[#1a1c1c] leading-relaxed max-w-xl font-bold bg-white p-4 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] relative z-10 hover-pulse-soft cursor-default transition-all duration-300 ease-out hover:-translate-y-1">
              Sistem otomasi pembayaran, manajemen tiket keluhan, dan listing marketplace dalam satu dashboard yang solid.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button className="bg-[#6b38d4] text-white px-8 py-4 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans font-bold text-[16px] flex items-center justify-center gap-3 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all duration-300 ease-out active:translate-y-[4px] active:translate-x-[4px] active:shadow-none cursor-pointer">
                Mulai Pasang Iklan
                <span className="material-symbols-outlined text-[20px]">sell</span>
              </button>
              <button onClick={() => setStep(25)} className="bg-white text-[#1a1c1c] px-8 py-4 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans font-bold text-[16px] flex items-center justify-center gap-3 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all duration-300 ease-out active:translate-y-[4px] active:translate-x-[4px] active:shadow-none cursor-pointer">
                Buka Dashboard
                <span className="material-symbols-outlined text-[20px]">grid_view</span>
              </button>
            </div>
          </div>
          <div className="lg:w-1/2 relative z-10">
            <div className="border-[4px] border-[#1a1c1c] shadow-[12px_12px_0_0_#1a1c1c] overflow-hidden bg-[#fcdf46] group transition-transform duration-500 hover:-translate-y-2 hover:shadow-[16px_16px_0_0_#1a1c1c]">
              <img 
                src="/owner_illustration.png" 
                alt="Owner Professional" 
                className="w-full h-auto object-cover transform transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105" 
              />
            </div>
            {/* Spinning decorative star */}
            <div className="absolute -bottom-8 -right-8 bg-[#e9ddff] text-[#1a1c1c] w-20 h-20 border-[3px] border-[#1a1c1c] rounded-full flex items-center justify-center shadow-[4px_4px_0_0_#1a1c1c] animate-[spin_12s_linear_infinite] hover:animate-none hidden md:flex">
              <span className="material-symbols-outlined text-[40px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            </div>
          </div>
        </section>

        {/* Akses Cepat */}
        <section>
          <h2 className="font-display text-[28px] font-bold text-[#1a1c1c] mb-6">Akses Cepat</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            
            {/* Box 1 */}
            <div className="bg-[#fcdf46] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-6 flex flex-col items-center justify-center text-center gap-3 hover:-translate-y-2 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer group">
              <div className="w-12 h-12 bg-white border-[2px] border-[#1a1c1c] flex items-center justify-center group-hover:rotate-12 transition-transform">
                <span className="material-symbols-outlined text-[24px]">add_box</span>
              </div>
              <span className="font-sans font-bold text-[12px]">Tambah Kontrakan</span>
            </div>

            {/* Box 2 */}
            <div className="bg-[#6dfe9c] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-6 flex flex-col items-center justify-center text-center gap-3 hover:-translate-y-2 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer group">
              <div className="w-12 h-12 bg-white border-[2px] border-[#1a1c1c] flex items-center justify-center group-hover:rotate-12 transition-transform">
                <span className="material-symbols-outlined text-[24px]">home_work</span>
              </div>
              <span className="font-sans font-bold text-[12px]">Kelola Properti Saya</span>
            </div>

            {/* Box 3 */}
            <div className="bg-[#e9ddff] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-6 flex flex-col items-center justify-center text-center gap-3 hover:-translate-y-2 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer group">
              <div className="w-12 h-12 bg-white border-[2px] border-[#1a1c1c] flex items-center justify-center group-hover:rotate-12 transition-transform">
                <span className="material-symbols-outlined text-[24px]">group</span>
              </div>
              <span className="font-sans font-bold text-[12px]">Lihat Penyewa</span>
            </div>

            {/* Box 4 */}
            <div onClick={() => setStep(25)} className="bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-6 flex flex-col items-center justify-center text-center gap-3 hover:-translate-y-2 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer group">
              <div className="w-12 h-12 bg-white border-[2px] border-[#1a1c1c] flex items-center justify-center group-hover:rotate-12 transition-transform">
                <span className="material-symbols-outlined text-[24px]">monitoring</span>
              </div>
              <span className="font-sans font-bold text-[12px]">Dashboard Owner</span>
            </div>

            {/* Box 5 */}
            <div className="bg-[#ffdad6] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-6 flex flex-col items-center justify-center text-center gap-3 hover:-translate-y-2 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer group">
              <div className="w-12 h-12 bg-white border-[2px] border-[#1a1c1c] flex items-center justify-center group-hover:rotate-12 transition-transform">
                <span className="material-symbols-outlined text-[24px]">receipt_long</span>
              </div>
              <span className="font-sans font-bold text-[12px]">Cek Tiket Keluhan</span>
            </div>

            {/* Box 6 */}
            <div className="bg-[#fcdf46] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-6 flex flex-col items-center justify-center text-center gap-3 hover:-translate-y-2 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer group">
              <div className="w-12 h-12 bg-white border-[2px] border-[#1a1c1c] flex items-center justify-center group-hover:rotate-12 transition-transform">
                <span className="material-symbols-outlined text-[24px]">account_balance_wallet</span>
              </div>
              <span className="font-sans font-bold text-[12px]">Laporan Keuangan</span>
            </div>

          </div>
        </section>

        {/* Banner Praktis */}
        <section className="bg-[#fcdf46] border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden relative group transition-transform duration-500 hover:-translate-y-1">
          <div className="md:w-1/2 z-10 space-y-6">
            <h2 className="font-display text-[32px] md:text-[48px] font-black text-[#1a1c1c] leading-tight uppercase drop-shadow-[2px_2px_0_#ffffff]">
              Kelola Kontrakan<br className="hidden md:block"/> Lebih Praktis
            </h2>
            <p className="font-sans text-[16px] md:text-[18px] text-[#211b00] font-bold leading-relaxed bg-white border-[3px] border-[#1a1c1c] p-4 shadow-[4px_4px_0_0_#1a1c1c] inline-block">
              Lupakan cara lama mencatat di buku. Kontrakin menyediakan sistem manajemen tiket yang terintegrasi. Penyewa melapor, Anda langsung kirim teknisi.
            </p>
            <div className="pt-4">
              <button className="bg-[#1a1c1c] text-white px-10 py-5 font-sans font-bold text-[16px] shadow-[4px_4px_0_0_#6b38d4] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#6b38d4] transition-all duration-300 ease-out active:translate-y-[4px] active:translate-x-[4px] active:shadow-none cursor-pointer flex items-center gap-3 hover-pulse-soft">
                Pelajari Sistem Tiketing
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
          <div className="md:w-1/2 z-10">
            <img 
              alt="System Illustration" 
              className="w-full max-w-md mx-auto transition-transform duration-700 ease-out origin-center drop-shadow-[8px_8px_0_rgba(26,28,28,1)] hover-float-smooth" 
              src="/system_illustration.png" 
            />
          </div>
          {/* Decorative background shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#ffe24c] rounded-full mix-blend-multiply opacity-50 blur-3xl"></div>
          <div className="absolute bottom-0 left-10 w-48 h-48 bg-[#fff] rounded-full mix-blend-overlay opacity-30 blur-2xl"></div>
        </section>

        {/* Trending Area */}
        <section>
          <div className="flex justify-between items-end mb-6">
            <div>
              <h2 className="font-display text-[28px] font-bold text-[#1a1c1c]">Trending di Area Anda</h2>
              <p className="font-sans text-[14px] text-[#494454]">Data pencarian calon penyewa di sekitar properti Anda.</p>
            </div>
            <a href="#" className="hidden sm:flex items-center gap-1 font-sans font-bold text-[14px] text-[#6b38d4] hover:underline underline-offset-4">
              Lihat Analisis Lengkap <span className="material-symbols-outlined text-[18px]">trending_up</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Trending 1 */}
            <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] p-6 flex flex-col gap-4 hover:-translate-y-2 hover:shadow-[8px_8px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer">
              <div className="flex justify-between items-start">
                <div className="bg-[#6dfe9c] px-3 py-1 border-[2px] border-[#1a1c1c] font-sans font-bold text-[10px] uppercase text-[#00210c]">
                  PALING DICARI
                </div>
                <span className="material-symbols-outlined text-[#7b7486]">location_on</span>
              </div>
              <div>
                <h3 className="font-display text-[24px] font-bold text-[#1a1c1c] mb-1">Jakarta Selatan</h3>
                <p className="font-sans text-[12px] text-[#494454]">Rata-rata budget pencari: <span className="font-bold text-[#1a1c1c]">Rp 3.5jt - 5jt</span></p>
              </div>
              <div className="mt-2 space-y-2">
                <div className="w-full h-2 bg-[#e2e2e2] rounded-full overflow-hidden border-[1px] border-[#1a1c1c]">
                  <div className="w-[85%] h-full bg-[#6b38d4]"></div>
                </div>
                <p className="font-sans font-bold text-[10px] text-[#6b38d4]">Permintaan naik 24% minggu ini</p>
              </div>
            </div>

            {/* Trending 2 */}
            <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] p-6 flex flex-col gap-4 hover:-translate-y-2 hover:shadow-[8px_8px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer">
              <div className="flex justify-between items-start">
                <div className="bg-[#fcdf46] px-3 py-1 border-[2px] border-[#1a1c1c] font-sans font-bold text-[10px] uppercase text-[#211b00]">
                  STABIL
                </div>
                <span className="material-symbols-outlined text-[#7b7486]">location_on</span>
              </div>
              <div>
                <h3 className="font-display text-[24px] font-bold text-[#1a1c1c] mb-1">Depok (Area Kampus)</h3>
                <p className="font-sans text-[12px] text-[#494454]">Rata-rata budget pencari: <span className="font-bold text-[#1a1c1c]">Rp 1.5jt - 2.5jt</span></p>
              </div>
              <div className="mt-2 space-y-2">
                <div className="w-full h-2 bg-[#e2e2e2] rounded-full overflow-hidden border-[1px] border-[#1a1c1c]">
                  <div className="w-[65%] h-full bg-[#008644]"></div>
                </div>
                <p className="font-sans font-bold text-[10px] text-[#008644]">Permintaan tinggi untuk mahasiswa</p>
              </div>
            </div>

            {/* Trending 3 */}
            <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] p-6 flex flex-col gap-4 hover:-translate-y-2 hover:shadow-[8px_8px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer">
              <div className="flex justify-between items-start">
                <div className="bg-[#e9ddff] px-3 py-1 border-[2px] border-[#1a1c1c] font-sans font-bold text-[10px] uppercase text-[#5516be]">
                  MENINGKAT
                </div>
                <span className="material-symbols-outlined text-[#7b7486]">location_on</span>
              </div>
              <div>
                <h3 className="font-display text-[24px] font-bold text-[#1a1c1c] mb-1">BSD City</h3>
                <p className="font-sans text-[12px] text-[#494454]">Rata-rata budget pencari: <span className="font-bold text-[#1a1c1c]">Rp 4jt - 7jt</span></p>
              </div>
              <div className="mt-2 space-y-2">
                <div className="w-full h-2 bg-[#e2e2e2] rounded-full overflow-hidden border-[1px] border-[#1a1c1c]">
                  <div className="w-[75%] h-full bg-[#fcdf46]"></div>
                </div>
                <p className="font-sans font-bold text-[10px] text-[#1a1c1c]">Pasar profesional muda berkembang</p>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="w-full py-12 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8 bg-[#fcdf46] border-t-[4px] border-[#1a1c1c] mt-16 relative z-10">
        <div className="space-y-2 text-center md:text-left">
          <span className="font-display text-[32px] font-black tracking-tighter uppercase text-[#1a1c1c] italic drop-shadow-[2px_2px_0_#ffffff] hover-gentle-swing inline-block">KONTRAKIN</span>
          <div className="font-sans text-[12px] font-bold text-[#211b00] tracking-wider uppercase">
            © 2024 Kontrakin Indonesia. Bold Living.
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-8 text-[#1a1c1c] font-sans font-bold text-[14px] uppercase tracking-wide">
          <a href="#" className="hover:text-[#6b38d4] hover:-translate-y-1 transition-all duration-300 inline-block">About</a>
          <a href="#" className="hover:text-[#6b38d4] hover:-translate-y-1 transition-all duration-300 inline-block">Help</a>
          <a href="#" className="hover:text-[#6b38d4] hover:-translate-y-1 transition-all duration-300 inline-block">Privacy</a>
          <a href="#" className="hover:text-[#6b38d4] hover:-translate-y-1 transition-all duration-300 inline-block">Contact</a>
        </div>
      </footer>
    </div>
    </>
  );
}
