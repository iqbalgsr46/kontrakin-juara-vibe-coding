import { Dispatch, SetStateAction } from 'react';
import TopNavBar from './TopNavBar';

export default function TenantTickets({ setStep }: { setStep: Dispatch<SetStateAction<number>> }) {
  return (
    <>
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            animation: marquee 20s linear infinite;
          }
          @keyframes float-smooth {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-10px) rotate(2deg); }
          }
          .hover-float-smooth:hover {
            animation: float-smooth 1.5s ease-in-out infinite;
          }
          @keyframes pulse-soft {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
          }
          .hover-pulse-soft:hover {
            animation: pulse-soft 1s ease-in-out infinite;
          }
          .brutal-grid {
            background-color: #f9f9f9;
            background-image: radial-gradient(#cbc3d7 2px, transparent 2px);
            background-size: 24px 24px;
          }
        `}
      </style>
      <div className="text-[#1a1c1c] font-sans min-h-screen flex flex-col selection:bg-[#6b38d4] selection:text-white brutal-grid overflow-hidden">
        <TopNavBar setStep={setStep} active="Tiket" />

        {/* Animated Marquee Banner */}
        <div className="bg-[#1a1c1c] text-[#fcdf46] py-3 border-b-[3px] border-[#1a1c1c] w-full overflow-hidden whitespace-nowrap flex shadow-[0_4px_0_0_#6b38d4] relative z-20">
          <div className="animate-marquee flex gap-6 md:gap-10 min-w-[200%]">
            <span className="font-display font-black text-[16px] md:text-[20px] uppercase tracking-widest">⚡ FAST RESPONSE ⚡ 24/7 SUPPORT ⚡ NO HIDDEN FEES ⚡ BOLD LIVING ⚡</span>
            <span className="font-display font-black text-[16px] md:text-[20px] uppercase tracking-widest">⚡ FAST RESPONSE ⚡ 24/7 SUPPORT ⚡ NO HIDDEN FEES ⚡ BOLD LIVING ⚡</span>
            <span className="font-display font-black text-[16px] md:text-[20px] uppercase tracking-widest">⚡ FAST RESPONSE ⚡ 24/7 SUPPORT ⚡ NO HIDDEN FEES ⚡ BOLD LIVING ⚡</span>
            <span className="font-display font-black text-[16px] md:text-[20px] uppercase tracking-widest">⚡ FAST RESPONSE ⚡ 24/7 SUPPORT ⚡ NO HIDDEN FEES ⚡ BOLD LIVING ⚡</span>
          </div>
        </div>

        <main className="max-w-[1440px] mx-auto px-4 md:px-6 py-6 md:py-10 w-full flex-grow relative z-10">
        {/* Header Section */}
        <div className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end relative">
          {/* Decorative spinning star */}
          <div className="absolute -top-10 -left-10 hidden lg:flex items-center justify-center animate-[spin_20s_linear_infinite]">
            <span className="material-symbols-outlined text-[#8455ef] text-[120px] opacity-20" style={{ fontVariationSettings: "'FILL' 1" }}>brightness_empty</span>
          </div>
          
          <div className="relative z-10">
            <h1 className="font-display text-[28px] md:text-[40px] md:text-[64px] font-black text-[#1a1c1c] mb-2 uppercase tracking-tighter drop-shadow-[4px_4px_0_#fcdf46] hover-float-smooth inline-block cursor-default transition-all duration-300">
              TIKET KELUHAN
            </h1>
            <div className="h-3 w-48 bg-[#ba1a1a] border-[3px] border-[#1a1c1c] mb-6 -rotate-2 origin-left transition-transform duration-500 hover:rotate-2"></div>
            <p className="font-sans text-[14px] md:text-[16px] md:text-[20px] text-[#1a1c1c] max-w-2xl font-bold bg-white p-4 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] inline-block transition-transform duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c]">
              Laporkan kendala kontrakan dan pantau status perbaikannya secara real-time.
            </p>
          </div>
          <div className="mt-6 md:mt-0 w-20 h-20 bg-[#6dfe9c] border-[4px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] rotate-12 flex items-center justify-center hover:rotate-[360deg] transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]">
             <span className="material-symbols-outlined text-[28px] md:text-[40px]">construction</span>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
          {/* Card 1: Semua */}
          <div className="bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 md:p-6 flex flex-col hover:-translate-y-2 hover:shadow-[8px_8px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer hover-pulse-soft">
            <span className="font-sans font-bold text-[12px] uppercase text-[#494454] tracking-wider mb-2">SEMUA</span>
            <span className="font-display font-black text-[28px] md:text-[40px] leading-none text-[#1a1c1c]">12</span>
          </div>

          {/* Card 2: Menunggu */}
          <div className="bg-[#8455ef] text-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 md:p-6 flex flex-col hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all cursor-pointer">
            <span className="font-sans font-bold text-[12px] uppercase tracking-wider mb-2 text-[#e9ddff]">MENUNGGU</span>
            <span className="font-display font-black text-[28px] md:text-[40px] leading-none text-white">3</span>
          </div>

          {/* Card 3: Diproses */}
          <div className="bg-[#fcdf46] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 md:p-6 flex flex-col hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all cursor-pointer">
            <span className="font-sans font-bold text-[12px] uppercase tracking-wider mb-2 text-[#726200]">DIPROSES</span>
            <span className="font-display font-black text-[28px] md:text-[40px] leading-none text-[#1a1c1c]">5</span>
          </div>

          {/* Card 4: Selesai */}
          <div className="bg-[#6dfe9c] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 md:p-6 flex flex-col hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all cursor-pointer">
            <span className="font-sans font-bold text-[12px] uppercase tracking-wider mb-2 text-[#005227]">SELESAI</span>
            <span className="font-display font-black text-[28px] md:text-[40px] leading-none text-[#1a1c1c]">4</span>
          </div>
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10">
          
          {/* Left Column: Riwayat Laporan */}
          <div className="lg:col-span-7 flex flex-col gap-4 md:gap-6">
            <h2 className="font-display text-[20px] md:text-[24px] font-bold text-[#1a1c1c]">Riwayat Laporan</h2>
            
            {/* Ticket Item 1 */}
            <div className="bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex gap-4 items-start w-full">
                <div className="bg-[#8455ef] w-12 h-12 border-[3px] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>water_drop</span>
                </div>
                <div className="flex flex-col gap-1 w-full">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-[#e9ddff] text-[#5516be] px-2 py-1 text-[10px] font-sans font-bold uppercase border-[2px] border-[#1a1c1c]">MENUNGGU</span>
                    <span className="font-mono text-[12px] text-[#7b7486] font-bold">#TK-8821</span>
                  </div>
                  <h3 className="font-display font-bold text-[16px] md:text-[20px] text-[#1a1c1c] leading-tight">Air tidak mengalir</h3>
                  <p className="font-sans text-[14px] text-[#494454]">Kontrakan Petak Melati • 2 Jam yang lalu</p>
                </div>
              </div>
              <button className="bg-white border-[3px] border-[#1a1c1c] px-4 py-2 font-sans font-bold text-[12px] shadow-[2px_2px_0_0_#1a1c1c] hover:bg-[#e2e2e2] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer shrink-0 mt-4 md:mt-0">
                DETAIL
              </button>
            </div>

            {/* Ticket Item 2 */}
            <div className="bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex gap-4 items-start w-full">
                <div className="bg-[#fcdf46] w-12 h-12 border-[3px] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[#1a1c1c]" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                </div>
                <div className="flex flex-col gap-1 w-full">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-[#fcdf46] text-[#726200] px-2 py-1 text-[10px] font-sans font-bold uppercase border-[2px] border-[#1a1c1c]">DIPROSES</span>
                    <span className="font-mono text-[12px] text-[#7b7486] font-bold">#TK-8799</span>
                  </div>
                  <h3 className="font-display font-bold text-[16px] md:text-[20px] text-[#1a1c1c] leading-tight">Saklar lampu korslet</h3>
                  <p className="font-sans text-[14px] text-[#494454]">Kontrakan Petak Melati • 1 Hari yang lalu</p>
                </div>
              </div>
              <button className="bg-white border-[3px] border-[#1a1c1c] px-4 py-2 font-sans font-bold text-[12px] shadow-[2px_2px_0_0_#1a1c1c] hover:bg-[#e2e2e2] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer shrink-0 mt-4 md:mt-0">
                DETAIL
              </button>
            </div>

            {/* Helper Banner */}
            <div className="mt-4 p-4 md:p-6 border-[3px] border-[#1a1c1c] border-dashed bg-[#f9f9f9] flex flex-col md:flex-row items-center gap-4 md:gap-6">
              <img alt="Plumber Illustration" className="w-40 h-40 object-contain" src="/images/plumber_illustration.png"/>
              <div>
                <h3 className="font-display font-bold text-[20px] md:text-[24px] text-[#1a1c1c] mb-2">Kami Siap Membantu!</h3>
                <p className="font-sans text-[14px] text-[#494454] leading-relaxed">
                  Setiap kendala yang Anda laporkan akan segera ditangani oleh tim teknis kami dalam waktu maksimal 24 jam.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Buat Tiket Baru Form */}
          <div className="lg:col-span-5">
            <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] p-4 md:p-6 lg:p-8 sticky top-28 relative transition-transform duration-500 hover:-translate-y-1">
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#fcdf46] border-[3px] border-[#1a1c1c] rounded-full flex items-center justify-center z-10 shadow-[2px_2px_0_0_#1a1c1c] hover:rotate-180 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]">
                <span className="material-symbols-outlined text-[#1a1c1c] font-bold">add</span>
              </div>
              <h2 className="font-display text-[20px] md:text-[24px] font-black text-[#1a1c1c] mb-8 uppercase tracking-widest border-b-[3px] border-[#1a1c1c] pb-4">BUAT TIKET BARU</h2>
              
              <form className="space-y-6">
                
                {/* Properti */}
                <div className="flex flex-col gap-2">
                  <label className="font-sans font-bold text-[12px] text-[#1a1c1c] uppercase tracking-wide">Pilih Properti</label>
                  <div className="relative">
                    <select className="w-full bg-white border-[3px] border-[#1a1c1c] p-3 font-sans text-[14px] focus:outline-none focus:shadow-[4px_4px_0_0_#6b38d4] transition-shadow appearance-none cursor-pointer">
                      <option>Kontrakan Petak Melati - Unit 04</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">expand_more</span>
                  </div>
                </div>

                {/* Split Row: Kategori & Urgensi */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="font-sans font-bold text-[12px] text-[#1a1c1c] uppercase tracking-wide">Kategori</label>
                    <div className="relative">
                      <select className="w-full bg-white border-[3px] border-[#1a1c1c] p-3 font-sans text-[14px] focus:outline-none focus:shadow-[4px_4px_0_0_#6b38d4] transition-shadow appearance-none cursor-pointer">
                        <option>Air</option>
                        <option>Listrik</option>
                        <option>Bangunan</option>
                        <option>Lainnya</option>
                      </select>
                      <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">expand_more</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-sans font-bold text-[12px] text-[#1a1c1c] uppercase tracking-wide">Urgensi</label>
                    <div className="relative">
                      <select className="w-full bg-white border-[3px] border-[#1a1c1c] p-3 font-sans text-[14px] focus:outline-none focus:shadow-[4px_4px_0_0_#6b38d4] transition-shadow appearance-none cursor-pointer">
                        <option>Rendah</option>
                        <option>Sedang</option>
                        <option>Tinggi</option>
                      </select>
                      <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">expand_more</span>
                    </div>
                  </div>
                </div>

                {/* Judul Laporan */}
                <div className="flex flex-col gap-2">
                  <label className="font-sans font-bold text-[12px] text-[#1a1c1c] uppercase tracking-wide">Judul Laporan</label>
                  <input className="w-full bg-white border-[3px] border-[#1a1c1c] p-3 font-sans text-[14px] focus:outline-none focus:shadow-[4px_4px_0_0_#6b38d4] transition-shadow" type="text" placeholder="Contoh: Kran Air Kamar Mandi Patah"/>
                </div>

                {/* Deskripsi */}
                <div className="flex flex-col gap-2">
                  <label className="font-sans font-bold text-[12px] text-[#1a1c1c] uppercase tracking-wide">Deskripsi Kendala</label>
                  <textarea className="w-full bg-white border-[3px] border-[#1a1c1c] p-3 font-sans text-[14px] focus:outline-none focus:shadow-[4px_4px_0_0_#6b38d4] transition-shadow resize-y" rows={4} placeholder="Jelaskan detail masalah yang Anda alami..."></textarea>
                </div>

                {/* Upload Foto */}
                <div className="flex flex-col gap-2">
                  <label className="font-sans font-bold text-[12px] text-[#1a1c1c] uppercase tracking-wide">Upload Foto (Opsional)</label>
                  <div className="w-full border-[3px] border-[#1a1c1c] border-dashed p-4 md:p-6 bg-[#f9f9f9] hover:bg-[#e9ddff] transition-colors cursor-pointer flex flex-col items-center justify-center gap-2 group">
                    <span className="material-symbols-outlined text-[#6b38d4] text-[24px] md:text-[32px] group-hover:scale-110 transition-transform">add_a_photo</span>
                    <span className="font-sans font-bold text-[12px] text-[#1a1c1c] uppercase">KLIK UNTUK UNGGAH</span>
                  </div>
                </div>

                {/* Submit Button */}
                <button type="button" className="w-full bg-[#fcdf46] text-[#1a1c1c] border-[3px] border-[#1a1c1c] py-4 font-sans font-bold text-[14px] md:text-[16px] uppercase shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer mt-2">
                  KIRIM TIKET
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 md:py-10 px-4 md:px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 bg-[#e2e2e2] border-t-[3px] border-[#1a1c1c] mt-10">
        <div className="space-y-2 text-center md:text-left">
          <span className="font-display text-[20px] md:text-[24px] font-black tracking-tighter uppercase italic text-[#1a1c1c]">KONTRAKIN</span>
          <p className="font-sans text-[12px] text-[#494454] max-w-sm">© 2024 Kontrakin Indonesia. Hak Cipta Dilindungi.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-[#1a1c1c] font-sans font-bold text-[14px] uppercase tracking-wide">
          <a href="#" className="hover:text-[#6b38d4] transition-colors">Tentang Kami</a>
          <a href="#" className="hover:text-[#6b38d4] transition-colors">Pusat Bantuan</a>
          <a href="#" className="hover:text-[#6b38d4] transition-colors">Syarat & Ketentuan</a>
          <a href="#" className="hover:text-[#6b38d4] transition-colors">Kebijakan Privasi</a>
        </div>
      </footer>
    </div>
    </>
  );
}
