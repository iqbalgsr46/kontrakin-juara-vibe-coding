import { Dispatch, SetStateAction, useState } from 'react';
import TopNavBar from './TopNavBar';

export default function TenantPaymentHistory({ setStep }: { setStep: Dispatch<SetStateAction<number>> }) {
  const [filter, setFilter] = useState('Semua');

  return (
    <div className="font-sans text-[#1a1c1c] bg-[#f9f9f9] min-h-screen selection:bg-[#6b38d4] selection:text-white relative"
         style={{
           backgroundImage: 'radial-gradient(#1a1c1c 1.5px, transparent 1.5px)',
           backgroundSize: '24px 24px'
         }}>
      {/* Top NavBar */}
      <TopNavBar setStep={setStep} active="Pembayaran" />

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-10">
        <div className="flex flex-col lg:flex-row gap-5 md:gap-8">
          
          {/* Left Column - Main Content */}
          <div className="flex-grow flex flex-col gap-5 md:gap-8">
            
            {/* Banner Section */}
            <section className="bg-[#e9ddff] border-[3px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] relative p-5 md:p-8 md:p-12 overflow-hidden flex justify-between items-center min-h-[260px]">
              <div className="absolute top-0 left-0 w-24 h-24 bg-[#e2c62d] opacity-50 border-r-[3px] border-b-[3px] border-[#1a1c1c]"></div>
              
              <div className="relative z-10 w-full md:w-3/5 flex flex-col gap-4">
                <h1 className="font-display text-[24px] md:text-[32px] md:text-[40px] font-bold text-[#1a1c1c] leading-tight">Riwayat Pembayaran</h1>
                <p className="font-sans text-[14px] md:text-[16px] text-[#494454] leading-relaxed">
                  Pantau semua pembayaran sewa kontrakan petakmu dalam satu halaman.
                </p>
              </div>

              <div className="relative z-10 hidden md:flex items-center justify-center mr-8">
                <div className="absolute top-4 left-4 w-[160px] h-[160px] bg-[#6dfe9c] border-[3px] border-[#1a1c1c] rounded-lg"></div>
                <div className="w-[180px] h-[180px] bg-[#e2e2e2] border-[3px] border-[#1a1c1c] rounded-lg shadow-[4px_4px_0_0_#1a1c1c] flex items-center justify-center relative z-20 overflow-hidden">
                  <span className="font-sans text-[#494454] text-[14px]">img</span>
                </div>
              </div>
            </section>

            {/* Stats Cards */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#6b38d4] text-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-5 flex flex-col gap-2 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all">
                <span className="font-sans font-bold text-[12px] uppercase tracking-wide opacity-90">Total Dibayar</span>
                <span className="font-display font-bold text-[22px] md:text-[28px] leading-none mt-2">Rp<br/>5.100.000</span>
              </div>
              <div className="bg-[#fcdf46] text-[#1a1c1c] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-5 flex flex-col gap-2 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all">
                <span className="font-sans font-bold text-[12px] uppercase tracking-wide text-[#726200]">Tagihan Bulan Ini</span>
                <span className="font-display font-bold text-[22px] md:text-[28px] leading-none mt-2">Rp<br/>850.000</span>
              </div>
              <div className="bg-[#6dfe9c] text-[#1a1c1c] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-5 flex flex-col gap-2 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all">
                <span className="font-sans font-bold text-[12px] uppercase tracking-wide text-[#005227]">Berhasil</span>
                <span className="font-display font-bold text-[28px] md:text-[40px] leading-none mt-2">6</span>
              </div>
              <div className="bg-[#ffdad6] text-[#1a1c1c] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-5 flex flex-col gap-2 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all">
                <span className="font-sans font-bold text-[12px] uppercase tracking-wide text-[#93000a]">Menunggu</span>
                <span className="font-display font-bold text-[28px] md:text-[40px] leading-none mt-2">1</span>
              </div>
            </section>

            {/* Filters & Search */}
            <section className="flex flex-col md:flex-row gap-4 items-center mt-2">
              <div className="flex flex-grow border-[3px] border-[#1a1c1c] bg-white w-full h-[52px] shadow-[4px_4px_0_0_#1a1c1c] focus-within:shadow-[6px_6px_0_0_#6b38d4] focus-within:-translate-y-[2px] focus-within:-translate-x-[2px] transition-all">
                <span className="material-symbols-outlined p-3 text-[#1a1c1c] font-bold">search</span>
                <input 
                  type="text" 
                  placeholder="Cari transaksi..." 
                  className="flex-grow bg-transparent outline-none font-sans text-[14px] md:text-[16px] placeholder-[#7b7486] text-[#1a1c1c]"
                />
              </div>
              <div className="flex gap-3 w-full md:w-auto min-h-[52px] overflow-x-auto hide-scrollbar pb-2 md:pb-0">
                <button 
                  onClick={() => setFilter('Semua')}
                  className={`px-4 md:px-6 border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] shadow-[4px_4px_0_0_#1a1c1c] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none cursor-pointer ${filter === 'Semua' ? 'bg-[#1a1c1c] text-white' : 'bg-white text-[#1a1c1c]'}`}>
                  Semua
                </button>
                <button 
                  onClick={() => setFilter('Berhasil')}
                  className={`px-4 md:px-6 border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] shadow-[4px_4px_0_0_#1a1c1c] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none cursor-pointer ${filter === 'Berhasil' ? 'bg-[#1a1c1c] text-white' : 'bg-white text-[#1a1c1c]'}`}>
                  Berhasil
                </button>
                <button 
                  onClick={() => setFilter('Menunggu')}
                  className={`px-4 md:px-6 border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] shadow-[4px_4px_0_0_#1a1c1c] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none cursor-pointer ${filter === 'Menunggu' ? 'bg-[#1a1c1c] text-white' : 'bg-white text-[#1a1c1c]'}`}>
                  Menunggu
                </button>
              </div>
            </section>

            {/* Transaction List */}
            <section className="flex flex-col gap-5">
              
              {/* Item 1 - Berhasil */}
              {(filter === 'Semua' || filter === 'Berhasil') && (
                <div className="bg-white border-[3px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] p-4 md:p-6 flex flex-col md:flex-row justify-between md:items-center gap-4 hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#1a1c1c] transition-all cursor-pointer group">
                  <div className="flex items-center gap-5">
                    <div className="w-[56px] h-[56px] bg-[#6dfe9c] border-[3px] border-[#1a1c1c] rounded-md flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                      <span className="material-symbols-outlined text-[#1a1c1c] font-bold text-[22px] md:text-[28px]">check</span>
                    </div>
                    <div className="flex flex-col">
                      <h3 className="font-display font-bold text-[16px] md:text-[20px] text-[#1a1c1c] leading-tight mb-1">Kontrakan Petak Melati</h3>
                      <span className="font-sans font-medium text-[14px] text-[#494454]">28 Mei 2026 • QRIS</span>
                    </div>
                  </div>
                  <div className="flex flex-col md:items-end gap-3 mt-2 md:mt-0">
                    <span className="font-display font-bold text-[22px] text-[#1a1c1c]">Rp 850.000</span>
                    <button className="bg-white border-[3px] border-[#1a1c1c] px-4 md:px-6 py-2 font-sans font-bold text-[14px] text-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] hover:bg-[#e2e2e2] transition-colors cursor-pointer w-full md:w-auto text-center active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
                      Lihat Invoice
                    </button>
                  </div>
                </div>
              )}

              {/* Item 2 - Menunggu */}
              {(filter === 'Semua' || filter === 'Menunggu') && (
                <div className="bg-white border-[3px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] p-4 md:p-6 flex flex-col md:flex-row justify-between md:items-center gap-4 hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#1a1c1c] transition-all cursor-pointer group">
                  <div className="flex items-center gap-5">
                    <div className="w-[56px] h-[56px] bg-[#fcdf46] border-[3px] border-[#1a1c1c] rounded-md flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                      <span className="material-symbols-outlined text-[#1a1c1c] font-bold text-[22px] md:text-[28px]">schedule</span>
                    </div>
                    <div className="flex flex-col">
                      <h3 className="font-display font-bold text-[16px] md:text-[20px] text-[#1a1c1c] leading-tight mb-1">Kontrakan Petak Melati</h3>
                      <span className="font-sans font-medium text-[14px] text-[#494454]">Due 01 Juli 2026 • VA</span>
                    </div>
                  </div>
                  <div className="flex flex-col md:items-end gap-3 mt-2 md:mt-0">
                    <span className="font-display font-bold text-[22px] text-[#1a1c1c]">Rp 850.000</span>
                    <button onClick={() => setStep(14)} className="bg-[#6b38d4] text-white border-[3px] border-[#1a1c1c] px-4 md:px-6 py-2 font-sans font-bold text-[14px] shadow-[2px_2px_0_0_#1a1c1c] hover:bg-[#8455ef] transition-colors cursor-pointer w-full md:w-auto text-center active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
                      Bayar Sekarang
                    </button>
                  </div>
                </div>
              )}

            </section>
          </div>

          {/* Right Column - Side Panel */}
          <aside className="w-full lg:w-[380px] flex-shrink-0 mt-2 lg:mt-0">
            <div className="bg-[#fcdf46] border-[3px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] p-5 md:p-8 flex flex-col gap-4 md:gap-6 sticky top-28">
              <div className="flex justify-between items-center border-b-[3px] border-[#1a1c1c] pb-4">
                <h2 className="font-display text-[26px] font-bold text-[#1a1c1c]">Tagihan Berikutnya</h2>
                <span className="material-symbols-outlined text-[#1a1c1c] text-[24px] md:text-[32px]">calendar_month</span>
              </div>
              
              <div className="bg-white border-[3px] border-[#1a1c1c] p-5 flex flex-col gap-3 shadow-[4px_4px_0_0_#1a1c1c]">
                <span className="font-sans font-bold text-[13px] text-[#ba1a1a] uppercase tracking-wider">Jatuh Tempo Dalam 5 Hari</span>
                <span className="font-sans text-[14px] md:text-[18px] text-[#1a1c1c] font-semibold">Kontrakan Petak Melati</span>
              </div>

              <button onClick={() => setStep(14)} className="w-full mt-2 bg-[#6b38d4] text-white border-[3px] border-[#1a1c1c] py-4 font-display font-bold text-[14px] md:text-[18px] shadow-[4px_4px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer text-center tracking-wide">
                Bayar Sekarang
              </button>
            </div>
          </aside>

        </div>
      </main>
    </div>
  );
}
