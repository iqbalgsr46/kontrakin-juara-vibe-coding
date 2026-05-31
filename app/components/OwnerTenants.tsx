import { Dispatch, SetStateAction, useState } from 'react';
import OwnerTopNavBar from './OwnerTopNavBar';

export default function OwnerTenants({ setStep }: { setStep: Dispatch<SetStateAction<number>> }) {
  const [activeFilter, setActiveFilter] = useState('Semua');

  return (
    <>
      <style>
        {`
          @keyframes slide-up {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-slide-up {
            animation: slide-up 0.5s ease-out forwards;
          }
          .stagger-1 { animation-delay: 0.1s; }
          .stagger-2 { animation-delay: 0.2s; }
          .stagger-3 { animation-delay: 0.3s; }
          
          @keyframes float-smooth {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
          }
          .hover-float:hover {
            animation: float-smooth 2s ease-in-out infinite;
          }
          @keyframes swing-illustration {
            0%, 100% { transform: rotate(2deg); }
            50% { transform: rotate(-2deg); }
          }
          .animate-swing {
            animation: swing-illustration 4s ease-in-out infinite;
          }
          @keyframes pop-in {
            0% { transform: scale(0.9); opacity: 0; }
            70% { transform: scale(1.05); opacity: 1; }
            100% { transform: scale(1); opacity: 1; }
          }
          .animate-pop-in {
            animation: pop-in 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          }
          
          .brutal-grid-bg {
            background-color: #f9f9f9;
            background-image: linear-gradient(#cbc3d7 2px, transparent 2px), linear-gradient(90deg, #cbc3d7 2px, transparent 2px);
            background-size: 40px 40px;
          }
        `}
      </style>
      <div className="brutal-grid-bg text-[#1a1c1c] font-sans min-h-screen flex flex-col selection:bg-[#6b38d4] selection:text-white overflow-hidden">
        <OwnerTopNavBar setStep={setStep} active="Penyewa" />

        <main className="max-w-[1440px] mx-auto px-4 md:px-6 py-8 w-full flex-grow space-y-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column: List & Filters */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Banner */}
              <div className="bg-[#d0bcff] border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] p-6 md:p-10 relative overflow-hidden flex flex-col md:flex-row justify-between items-center opacity-0 animate-slide-up">
                <div className="md:w-2/3 relative z-10 space-y-2 mb-6 md:mb-0">
                  <h1 className="font-display text-[32px] md:text-[40px] font-black tracking-tight text-[#1a1c1c]">
                    Daftar Penyewa
                  </h1>
                  <p className="font-sans text-[16px] text-[#494454] max-w-sm">
                    Pantau semua penghuni kontrakan petak, atur tagihan, dan cek status keluhan dengan mudah.
                  </p>
                </div>
                
                <div className="md:w-1/3 flex justify-end">
                  <div className="w-40 md:w-48 bg-white border-[4px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] overflow-hidden animate-swing hover:scale-105 transition-transform duration-300">
                    <img 
                      src="/owner_illustration.png" 
                      alt="Illustration" 
                      className="w-full h-auto object-cover"
                      onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=300&fit=crop" }}
                    />
                  </div>
                </div>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4 opacity-0 animate-slide-up stagger-1">
                {/* Stat 1 */}
                <div className="bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 flex flex-col items-center justify-center text-center hover-float cursor-default">
                  <span className="font-display font-black text-[28px] text-[#6b38d4] leading-none">7</span>
                  <span className="font-sans font-bold text-[10px] uppercase text-[#494454] mt-1">Total Penyewa</span>
                </div>
                {/* Stat 2 */}
                <div className="bg-[#e9ddff] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 flex flex-col items-center justify-center text-center hover-float cursor-default">
                  <span className="font-display font-black text-[28px] text-[#1a1c1c] leading-none">7</span>
                  <span className="font-sans font-bold text-[10px] uppercase text-[#1a1c1c] mt-1">Sewa Aktif</span>
                </div>
                {/* Stat 3 */}
                <div className="bg-[#fcdf46] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 flex flex-col items-center justify-center text-center hover-float cursor-default">
                  <span className="font-display font-black text-[28px] text-[#1a1c1c] leading-none">2</span>
                  <span className="font-sans font-bold text-[10px] uppercase text-[#1a1c1c] mt-1">Menunggu</span>
                </div>
                {/* Stat 4 */}
                <div className="bg-[#ffdad6] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 flex flex-col items-center justify-center text-center hover-float cursor-default relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-8 h-8 bg-[#ba1a1a] translate-x-4 -translate-y-4 rotate-45 group-hover:scale-150 transition-transform duration-500"></div>
                  <span className="font-display font-black text-[28px] text-[#ba1a1a] leading-none relative z-10">3</span>
                  <span className="font-sans font-bold text-[10px] uppercase text-[#93000a] mt-1 relative z-10">Jatuh Tempo</span>
                </div>
                {/* Stat 5 */}
                <div className="bg-[#e2e2e2] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 flex flex-col items-center justify-center text-center hover-float cursor-default">
                  <span className="font-display font-black text-[28px] text-[#1a1c1c] leading-none">2</span>
                  <span className="font-sans font-bold text-[10px] uppercase text-[#1a1c1c] mt-1">Keluhan Aktif</span>
                </div>
              </div>

              {/* Filters */}
              <div className="flex flex-col md:flex-row gap-4 opacity-0 animate-slide-up stagger-1">
                <div className="relative flex-grow">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#494454]">search</span>
                  <input 
                    type="text" 
                    placeholder="Cari nama penyewa atau unit..." 
                    className="w-full h-[48px] pl-12 pr-4 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans text-[14px] focus:outline-none focus:shadow-[6px_6px_0_0_#6b38d4] focus:border-[#6b38d4] transition-all"
                  />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
                  {['Semua', 'Lunas', 'Menunggu', 'Terlambat'].map(filter => (
                    <button 
                      key={filter}
                      onClick={() => setActiveFilter(filter)}
                      className={`px-6 py-2 border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] whitespace-nowrap transition-all cursor-pointer ${
                        activeFilter === filter 
                          ? 'bg-[#6b38d4] text-white shadow-[4px_4px_0_0_#1a1c1c] -translate-y-1' 
                          : 'bg-white text-[#1a1c1c] hover:bg-[#f3f3f4] shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c]'
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                  <button className="px-4 py-2 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all cursor-pointer flex items-center justify-center">
                    <span className="material-symbols-outlined">filter_list</span>
                  </button>
                </div>
              </div>

              {/* Tenant List */}
              <div className="space-y-4 opacity-0 animate-slide-up stagger-2">
                
                {/* Tenant 1 (Active/Selected) */}
                <div className="bg-white border-[4px] border-[#6b38d4] shadow-[0_0_0_2px_#6b38d4,8px_8px_0_0_#1a1c1c] p-4 md:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 cursor-pointer transform -translate-y-2 transition-all hover:shadow-[0_0_0_2px_#6b38d4,12px_12px_0_0_#1a1c1c] group">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] bg-[#e9ddff] overflow-hidden flex-shrink-0 group-hover:rotate-6 transition-transform duration-300">
                      <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop" alt="Tubagus" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-display text-[20px] font-bold text-[#1a1c1c]">Tubagus Iqbal Husaeni</h3>
                        <span className="bg-[#6dfe9c] px-2 py-0.5 border-[2px] border-[#1a1c1c] font-sans font-bold text-[10px] uppercase text-[#00210c] shadow-[2px_2px_0_0_#1a1c1c]">Lunas</span>
                      </div>
                      <p className="font-sans text-[14px] text-[#494454] flex items-center gap-1 group-hover:text-[#6b38d4] transition-colors">
                        <span className="material-symbols-outlined text-[16px] group-hover:animate-bounce">apartment</span> Unit A1 • Kontrakan Hj. Rohmat
                      </p>
                    </div>
                  </div>
                  <button className="w-full md:w-auto bg-white text-[#1a1c1c] px-6 py-2 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:translate-y-1 hover:shadow-[0px_0px_0_0_#1a1c1c] hover:bg-[#e9ddff] transition-all cursor-pointer font-sans font-bold text-[14px] flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-[18px]">chat</span> Chat
                  </button>
                </div>

                {/* Tenant 2 */}
                <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] p-4 md:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:-translate-y-2 hover:shadow-[12px_12px_0_0_#1a1c1c] transition-all cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] bg-[#f3f3f4] overflow-hidden flex-shrink-0 group-hover:-rotate-6 transition-transform duration-300">
                      <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop" alt="Rizky" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-display text-[20px] font-bold text-[#1a1c1c]">Rizky Pratama</h3>
                        <span className="bg-[#fcdf46] px-2 py-0.5 border-[2px] border-[#1a1c1c] font-sans font-bold text-[10px] uppercase text-[#211b00] shadow-[2px_2px_0_0_#1a1c1c] animate-pulse">Menunggu</span>
                      </div>
                      <p className="font-sans text-[14px] text-[#494454] flex items-center gap-1 group-hover:text-[#6b38d4] transition-colors">
                        <span className="material-symbols-outlined text-[16px]">apartment</span> Unit B2 • Kontrakan Hj. Rohmat
                      </p>
                    </div>
                  </div>
                  <div className="w-full md:w-auto flex gap-2">
                    <button className="flex-1 md:flex-none bg-white text-[#1a1c1c] px-4 py-2 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:translate-y-1 hover:shadow-[0px_0px_0_0_#1a1c1c] hover:bg-[#f3f3f4] transition-all cursor-pointer font-sans font-bold text-[14px] flex items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-[18px]">chat</span> Chat
                    </button>
                    <button className="flex-1 md:flex-none bg-white text-[#1a1c1c] px-4 py-2 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:translate-y-1 hover:shadow-[0px_0px_0_0_#1a1c1c] hover:bg-[#fcdf46] transition-all cursor-pointer font-sans font-bold text-[14px] flex items-center justify-center">
                      Lihat Detail
                    </button>
                  </div>
                </div>

                {/* Tenant 3 */}
                <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] p-4 md:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:-translate-y-2 hover:shadow-[12px_12px_0_0_#1a1c1c] transition-all cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] bg-[#ffdad6] overflow-hidden flex-shrink-0 group-hover:rotate-12 transition-transform duration-300">
                      <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop" alt="Siti" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-display text-[20px] font-bold text-[#1a1c1c]">Siti Nurhaliza</h3>
                        <span className="bg-[#ffdad6] px-2 py-0.5 border-[2px] border-[#1a1c1c] font-sans font-bold text-[10px] uppercase text-[#ba1a1a] shadow-[2px_2px_0_0_#1a1c1c] animate-pulse">Terlambat</span>
                      </div>
                      <p className="font-sans text-[14px] text-[#494454] flex items-center gap-1 group-hover:text-[#ba1a1a] transition-colors">
                        <span className="material-symbols-outlined text-[16px]">apartment</span> Unit C1 • Kontrakan Hj. Rohmat
                      </p>
                    </div>
                  </div>
                  <div className="w-full md:w-auto flex gap-2">
                    <button className="flex-1 md:flex-none bg-white text-[#1a1c1c] px-4 py-2 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:translate-y-1 hover:shadow-[0px_0px_0_0_#1a1c1c] hover:bg-[#f3f3f4] transition-all cursor-pointer font-sans font-bold text-[14px] flex items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-[18px]">chat</span> Chat
                    </button>
                    <button className="flex-1 md:flex-none bg-white text-[#1a1c1c] px-4 py-2 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:translate-y-1 hover:shadow-[0px_0px_0_0_#1a1c1c] hover:bg-[#fcdf46] transition-all cursor-pointer font-sans font-bold text-[14px] flex items-center justify-center">
                      Lihat Detail
                    </button>
                  </div>
                </div>

              </div>

            </div>

            {/* Right Column: Sidebar Detail */}
            <div className="lg:col-span-1 opacity-0 animate-slide-up stagger-1">
              <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] sticky top-24">
                
                {/* Profile Header */}
                <div className="bg-[#8455ef] text-white border-b-[4px] border-[#1a1c1c] p-6 flex flex-col items-center justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <button className="absolute top-4 right-4 bg-white text-[#1a1c1c] rounded-full p-1 border-[3px] border-[#1a1c1c] hover:-translate-y-1 shadow-[2px_2px_0_0_#1a1c1c] hover:shadow-[4px_4px_0_0_#1a1c1c] transition-all cursor-pointer z-10">
                    <span className="material-symbols-outlined text-[18px] block hover:rotate-90 transition-transform duration-300">close</span>
                  </button>
                  <div className="w-24 h-24 border-[4px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] bg-white overflow-hidden mb-4 relative z-10 group-hover:-translate-y-2 group-hover:shadow-[8px_8px_0_0_#1a1c1c] transition-all duration-300">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop" alt="Tubagus" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <h2 className="font-display font-bold text-[22px] text-center mb-1 relative z-10 animate-pop-in stagger-2 opacity-0">Tubagus Iqbal Husaeni</h2>
                  <p className="font-sans text-[12px] text-[#e9ddff] relative z-10 animate-pop-in stagger-3 opacity-0">Penyewa Aktif sejak Jan 2023</p>
                </div>

                <div className="p-6 space-y-8">
                  
                  {/* Detail Unit */}
                  <div>
                    <h4 className="font-sans font-bold text-[12px] uppercase tracking-wider text-[#1a1c1c] border-b-[2px] border-[#1a1c1c] pb-2 mb-4">Detail Unit</h4>
                    <div className="space-y-3 font-sans text-[14px]">
                      <div className="flex justify-between items-center">
                        <span className="text-[#494454]">Properti</span>
                        <span className="font-bold text-[#1a1c1c]">Kontrakan Hj. Rohmat</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[#494454]">No. Unit</span>
                        <span className="font-bold text-[#1a1c1c]">A1</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[#494454]">Harga Sewa</span>
                        <span className="font-bold text-[#1a1c1c]">Rp 1.500.000 / bln</span>
                      </div>
                    </div>
                  </div>

                  {/* Riwayat Terakhir */}
                  <div>
                    <h4 className="font-sans font-bold text-[12px] uppercase tracking-wider text-[#1a1c1c] border-b-[2px] border-[#1a1c1c] pb-2 mb-4">Riwayat Terakhir</h4>
                    <div className="bg-[#f6fff3] border-[3px] border-[#1a1c1c] p-4 flex items-center gap-4 mb-3">
                      <div className="w-10 h-10 bg-[#006a34] flex items-center justify-center border-[2px] border-[#1a1c1c] flex-shrink-0">
                        <span className="material-symbols-outlined text-white">check</span>
                      </div>
                      <div className="flex-grow">
                        <div className="font-sans font-bold text-[14px] text-[#1a1c1c]">Okt 2023</div>
                        <div className="font-sans text-[12px] text-[#494454]">Dibayar 02 Okt</div>
                      </div>
                      <span className="font-sans font-bold text-[14px] text-[#006a34]">Lunas</span>
                    </div>
                    <button className="w-full text-center font-sans font-bold text-[14px] text-[#6b38d4] hover:underline underline-offset-4 cursor-pointer">
                      Lihat Semua Riwayat
                    </button>
                  </div>

                  {/* Pindah / Assign Penyewa */}
                  <div className="border-[3px] border-dashed border-[#1a1c1c] p-4 bg-[#f9f9f9]">
                    <h4 className="font-sans font-bold text-[12px] text-[#1a1c1c] mb-3 flex items-center gap-2">
                      <span className="material-symbols-outlined text-[16px]">swap_horiz</span> Pindah / Assign Penyewa
                    </h4>
                    <div className="space-y-3">
                      <div className="relative">
                        <select className="w-full h-[48px] px-4 bg-white border-[3px] border-[#1a1c1c] font-sans text-[14px] focus:outline-none appearance-none cursor-pointer">
                          <option value="">Pilih Unit Baru...</option>
                          <option value="A2">Unit A2 (Kosong)</option>
                          <option value="B1">Unit B1 (Kosong)</option>
                        </select>
                        <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">expand_more</span>
                      </div>
                      <button className="w-full bg-[#6d5e00] text-white py-3 border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] hover:bg-[#524600] transition-all cursor-pointer">
                        Proses Pemindahan
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>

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
