import { Dispatch, SetStateAction } from 'react';
import TopNavBar from './TopNavBar';

export default function TenantRentalDetails({ setStep }: { setStep: Dispatch<SetStateAction<number>> }) {
  return (
    <div className="bg-[#f9f9f9] text-[#1a1c1c] min-h-screen flex flex-col font-sans selection:bg-[#fcdf46]">
      {/* TopNavBar */}
      <TopNavBar setStep={setStep} active="Kontrakan" />

      {/* Main Content Canvas */}
      <main className="flex-grow max-w-[1440px] mx-auto w-full p-4 md:p-6 md:p-10 space-y-16">
        
        {/* Colorful Header */}
        <section className="relative bg-[#e9ddff] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] rounded-xl p-6 md:p-10 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10">
          <div className="z-10 max-w-xl">
            <h1 className="font-display text-[28px] md:text-[40px] md:text-[48px] leading-tight font-bold text-[#1a1c1c] mb-3">Kontrakan Saya</h1>
            <p className="font-sans text-[14px] md:text-[18px] text-[#494454]">Kelola semua kontrakan petak yang sedang kamu sewa dengan lebih mudah.</p>
          </div>
          <div className="z-10 shrink-0 relative flex justify-center mt-6 md:mt-0">
            {/* Blob background behind image */}
            <div className="absolute inset-0 bg-[#ffe24c] rounded-full blur-2xl opacity-50 transform scale-150"></div>
            <img alt="Illustration" className="w-40 md:w-80 h-40 md:h-auto relative z-10 drop-shadow-[4px_4px_0_rgba(0,0,0,1)] md:drop-shadow-[8px_8px_0_rgba(0,0,0,1)] object-contain" src="/images/tenant_illustration.png"/>
          </div>
          {/* Decorative shapes */}
          <div className="absolute -top-10 -left-10 w-24 h-24 md:w-32 md:h-32 bg-[#ffe24c] rounded-full border-[3px] border-[#1a1c1c] z-0 opacity-80"></div>
          <div className="absolute hidden md:block bottom-10 right-1/3 w-16 h-16 bg-[#6dfe9c] transform rotate-45 border-[3px] border-[#1a1c1c] z-0"></div>
        </section>

        {/* Summary Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <div className="bg-[#8455ef] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] rounded-xl p-4 md:p-6 flex flex-col justify-between h-full">
            <div className="flex justify-between items-start mb-3">
              <span className="font-sans font-bold text-[14px] text-[#fffbff] uppercase tracking-wider">Total Kontrakan</span>
              <span className="material-symbols-outlined text-[#fffbff]" style={{ fontVariationSettings: "'FILL' 1" }}>home_work</span>
            </div>
            <div className="font-display text-[32px] md:text-[48px] font-bold text-[#fffbff] leading-none">1</div>
          </div>
          <div className="bg-[#6dfe9c] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] rounded-xl p-4 md:p-6 flex flex-col justify-between h-full">
            <div className="flex justify-between items-start mb-3">
              <span className="font-sans font-bold text-[14px] text-[#00210c] uppercase tracking-wider">Sewa Aktif</span>
              <span className="material-symbols-outlined text-[#00210c]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            </div>
            <div className="font-display text-[32px] md:text-[48px] font-bold text-[#00210c] leading-none">1</div>
          </div>
          <div className="bg-[#ffe24c] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] rounded-xl p-4 md:p-6 flex flex-col justify-between h-full">
            <div className="flex justify-between items-start mb-3">
              <span className="font-sans font-bold text-[14px] text-[#211b00] uppercase tracking-wider">Tagihan Bulan Ini</span>
              <span className="material-symbols-outlined text-[#211b00]" style={{ fontVariationSettings: "'FILL' 1" }}>receipt_long</span>
            </div>
            <div className="font-display text-[22px] md:text-[28px] md:text-[32px] font-bold text-[#211b00] leading-tight">Rp 850.000</div>
          </div>
          <div className="bg-[#ffdad6] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] rounded-xl p-4 md:p-6 flex flex-col justify-between h-full">
            <div className="flex justify-between items-start mb-3">
              <span className="font-sans font-bold text-[14px] text-[#93000a] uppercase tracking-wider">Keluhan Aktif</span>
              <span className="material-symbols-outlined text-[#93000a]" style={{ fontVariationSettings: "'FILL' 1" }}>report_problem</span>
            </div>
            <div className="font-display text-[32px] md:text-[48px] font-bold text-[#93000a] leading-none">1</div>
          </div>
        </section>

        {/* Payment Reminder Section */}
        <section className="bg-[#ffe24c] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] rounded-xl p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10 relative overflow-hidden">
          {/* Pattern background */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#000 2px, transparent 2px)", backgroundSize: "20px 20px" }}></div>
          <div className="flex items-center gap-4 md:gap-6 z-10 flex-1">
            <div className="w-16 h-16 bg-[#ffdad6] rounded-full flex items-center justify-center border-[3px] border-[#1a1c1c] shrink-0">
              <span className="material-symbols-outlined text-[#93000a] text-[24px] md:text-[32px]">warning</span>
            </div>
            <div>
              <h2 className="font-display text-[20px] md:text-[24px] font-bold text-[#211b00] mb-1">Pengingat Pembayaran</h2>
              <p className="font-sans text-[14px] md:text-[16px] text-[#524600]">Tagihan kontrakan petakmu akan jatuh tempo dalam <strong className="font-bold">5 hari</strong>.</p>
            </div>
          </div>
          <div className="z-10 flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <button className="bg-[#6b38d4] text-[#ffffff] font-sans font-bold text-[14px] py-3 px-4 md:px-6 rounded-lg border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer">
              Bayar Sekarang
            </button>
            <button className="bg-[#f9f9f9] text-[#1a1c1c] font-sans font-bold text-[14px] py-3 px-4 md:px-6 rounded-lg border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer hover:bg-[#eeeeee]">
              Lihat Riwayat
            </button>
          </div>
          <img alt="Calendar Reminder" className="w-40 h-40 object-contain hidden lg:block z-10 border-[3px] border-[#1a1c1c] bg-[#f9f9f9] p-3 rounded-xl rotate-3" src="https://lh3.googleusercontent.com/aida/ADBb0ugcL6YNBgx4is1BSwwhKWTPm_H3G4RDuOsZX3MndPE3WoBGIA1b7wQIxO7QvrCle-JaILx2UEC2ind-DJaZSMXjJxyieC9ZVotMfQyd26GlZj46kK7J0VzLR9zT-kZDvgJGTZI28Gx_YgZSNd-P3q4aOt9FuhSRwSoL8lPJnkyRbMl_TdI3gH15L53QKndYi7NQPH_ValJM6KUj8n5rIDDKrfr-Tp2AL-OoCsIr_POws-WxjDsRLig0gMxG"/>
        </section>

        {/* Active Rental Section */}
        <section className="space-y-6">
          <h2 className="font-display text-[24px] md:text-[32px] font-bold text-[#1a1c1c] flex items-center gap-3">
            <span className="material-symbols-outlined text-[24px] md:text-[32px]">key</span> Sewa Aktif
          </h2>
          <div className="bg-[#f9f9f9] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] rounded-xl overflow-hidden flex flex-col lg:flex-row">
            {/* Property Image Side */}
            <div className="lg:w-1/3 relative border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-[#1a1c1c] bg-[#e8e8e8] h-64 lg:h-auto">
              <div className="absolute top-4 left-4 z-10 flex gap-2">
                <span className="bg-[#6dfe9c] text-[#00210c] font-sans font-bold text-[12px] px-3 py-1 rounded-full border-[2px] border-[#1a1c1c]">Aktif</span>
                <span className="bg-[#d0bcff] text-[#5516be] font-sans font-bold text-[12px] px-3 py-1 rounded-full border-[2px] border-[#1a1c1c]">Lunas Bulan Ini</span>
              </div>
              <img className="w-full h-full object-cover" alt="Kontrakan Petak Melati" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdMdR63d3vIGGPwi8CjAEAPyELhQIcgeIh9TTIU7RUYVJmPjLSmUrJu_ZPMF7Yxi1BjhO7X4GQ7z2MdGzJN4odVMSsepQCNMmxN2NDltTdCZN6Ayfi8QzwzW0NHGO3TsfntmXeZAFPr4oYZc4Q7YjyLckjoN0oVcGAuqUEvGSYPHQd_Hr8j2TeN_6An_iiHqFTL2S78-s4_SgiPlF8Jx7oJbvdCZd2HPsC6MyQzmAD12oFktPWDtNLRPgVudkBaeetV3gL-I3-0NOj"/>
            </div>
            
            {/* Details Side */}
            <div className="p-4 md:p-6 md:p-10 lg:w-2/3 flex flex-col justify-between">
              <div>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                  <div>
                    <h3 className="font-display text-[22px] md:text-[28px] md:text-[32px] font-bold text-[#1a1c1c]">Kontrakan Petak Melati</h3>
                    <p className="font-sans text-[14px] md:text-[16px] text-[#494454] flex items-center gap-1 mt-1">
                      <span className="material-symbols-outlined text-[14px] md:text-[18px]">location_on</span> Cikarang, Bekasi
                    </p>
                  </div>
                  <div className="md:text-right">
                    <p className="font-sans font-bold text-[12px] text-[#494454] uppercase tracking-wider">Biaya Sewa</p>
                    <p className="font-display text-[20px] md:text-[24px] text-[#6b38d4] font-bold">Rp 850.000 <span className="font-sans text-[14px] md:text-[16px] text-[#494454] font-normal">/ bulan</span></p>
                  </div>
                </div>
                
                {/* Divider */}
                <div className="w-full h-[3px] bg-[#1a1c1c] my-6 opacity-20"></div>
                
                {/* Info Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-6">
                  <div>
                    <p className="font-sans font-bold text-[12px] text-[#494454] uppercase">Mulai Sewa</p>
                    <p className="font-sans font-bold text-[14px] text-[#1a1c1c]">01 Juni 2026</p>
                  </div>
                  <div>
                    <p className="font-sans font-bold text-[12px] text-[#494454] uppercase">Jatuh Tempo</p>
                    <p className="font-sans font-bold text-[14px] text-[#1a1c1c]">01 Juli 2026</p>
                  </div>
                  <div>
                    <p className="font-sans font-bold text-[12px] text-[#494454] uppercase">Durasi</p>
                    <p className="font-sans font-bold text-[14px] text-[#1a1c1c]">6 Bulan</p>
                  </div>
                  <div>
                    <p className="font-sans font-bold text-[12px] text-[#494454] uppercase">Pemilik</p>
                    <p className="font-sans font-bold text-[14px] text-[#1a1c1c]">Bapak Andi S.</p>
                  </div>
                </div>
                
                {/* Facilities */}
                <div className="flex flex-wrap gap-3 mb-10">
                  <span className="font-sans font-bold text-[12px] text-[#1a1c1c] px-3 py-1 rounded-full border-[2px] border-[#1a1c1c] bg-[#f9f9f9] flex items-center gap-1 shadow-[2px_2px_0_0_#1a1c1c]">
                    <span className="material-symbols-outlined text-[14px] md:text-[16px]">water_drop</span> Air
                  </span>
                  <span className="font-sans font-bold text-[12px] text-[#1a1c1c] px-3 py-1 rounded-full border-[2px] border-[#1a1c1c] bg-[#f9f9f9] flex items-center gap-1 shadow-[2px_2px_0_0_#1a1c1c]">
                    <span className="material-symbols-outlined text-[14px] md:text-[16px]">bolt</span> Listrik
                  </span>
                  <span className="font-sans font-bold text-[12px] text-[#1a1c1c] px-3 py-1 rounded-full border-[2px] border-[#1a1c1c] bg-[#f9f9f9] flex items-center gap-1 shadow-[2px_2px_0_0_#1a1c1c]">
                    <span className="material-symbols-outlined text-[14px] md:text-[16px]">shower</span> Kamar Mandi
                  </span>
                  <span className="font-sans font-bold text-[12px] text-[#1a1c1c] px-3 py-1 rounded-full border-[2px] border-[#1a1c1c] bg-[#f9f9f9] flex items-center gap-1 shadow-[2px_2px_0_0_#1a1c1c]">
                    <span className="material-symbols-outlined text-[14px] md:text-[16px]">countertops</span> Dapur
                  </span>
                  <span className="font-sans font-bold text-[12px] text-[#1a1c1c] px-3 py-1 rounded-full border-[2px] border-[#1a1c1c] bg-[#f9f9f9] flex items-center gap-1 shadow-[2px_2px_0_0_#1a1c1c]">
                    <span className="material-symbols-outlined text-[14px] md:text-[16px]">two_wheeler</span> Parkir Motor
                  </span>
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex flex-wrap gap-3 pt-3">
                <button className="flex-1 bg-[#6b38d4] text-[#ffffff] font-sans font-bold text-[14px] py-3 px-4 md:px-6 rounded-lg border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all flex justify-center items-center gap-2 cursor-pointer whitespace-nowrap">
                  <span className="material-symbols-outlined text-[16px] md:text-[20px]">payments</span> Bayar Sewa
                </button>
                <button onClick={() => setStep(20)} className="flex-1 bg-[#ffe24c] text-[#211b00] font-sans font-bold text-[14px] py-3 px-4 md:px-6 rounded-lg border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all flex justify-center items-center gap-2 cursor-pointer hover:bg-[#e2c62d] whitespace-nowrap">
                  <span className="material-symbols-outlined text-[16px] md:text-[20px]">chat</span> Chat Pemilik
                </button>
                <button className="bg-[#f9f9f9] text-[#1a1c1c] font-sans font-bold text-[14px] py-3 px-4 md:px-6 rounded-lg border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all hidden md:flex items-center gap-2 cursor-pointer hover:bg-[#ffdad6] hover:text-[#93000a] whitespace-nowrap">
                  <span className="material-symbols-outlined text-[16px] md:text-[20px]">report</span> Buat Keluhan
                </button>
                <button aria-label="Lihat Detail" className="bg-[#f9f9f9] text-[#1a1c1c] w-12 h-12 rounded-lg border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all flex items-center justify-center hover:bg-[#e8e8e8] cursor-pointer">
                  <span className="material-symbols-outlined">more_horiz</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Actions Grid */}
        <section className="space-y-6">
          <h2 className="font-display text-[24px] md:text-[32px] font-bold text-[#1a1c1c]">Aksi Cepat</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            <button className="bg-[#6dfe9c] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:shadow-[2px_2px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all rounded-xl p-4 md:p-6 flex flex-col items-center justify-center text-center gap-3 aspect-square group cursor-pointer">
              <div className="w-12 h-12 bg-[#00210c] text-[#6dfe9c] rounded-full flex items-center justify-center border-[3px] border-[#1a1c1c] group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[22px] md:text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance_wallet</span>
              </div>
              <span className="font-sans font-bold text-[14px] text-[#00210c]">Bayar Sewa</span>
            </button>
            <button onClick={() => setStep(19)} className="bg-[#e9ddff] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:shadow-[2px_2px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all rounded-xl p-4 md:p-6 flex flex-col items-center justify-center text-center gap-3 aspect-square group cursor-pointer">
              <div className="w-12 h-12 bg-[#23005c] text-[#e9ddff] rounded-full flex items-center justify-center border-[3px] border-[#1a1c1c] group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[22px] md:text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>description</span>
              </div>
              <span className="font-sans font-bold text-[14px] text-[#23005c]">Detail Sewa</span>
            </button>
            <button onClick={() => setStep(20)} className="bg-[#ffe24c] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:shadow-[2px_2px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all rounded-xl p-4 md:p-6 flex flex-col items-center justify-center text-center gap-3 aspect-square group cursor-pointer">
              <div className="w-12 h-12 bg-[#211b00] text-[#ffe24c] rounded-full flex items-center justify-center border-[3px] border-[#1a1c1c] group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[22px] md:text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>forum</span>
              </div>
              <span className="font-sans font-bold text-[14px] text-[#211b00]">Chat Pemilik</span>
            </button>
            <button className="bg-[#ffdad6] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:shadow-[2px_2px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all rounded-xl p-4 md:p-6 flex flex-col items-center justify-center text-center gap-3 aspect-square group cursor-pointer">
              <div className="w-12 h-12 bg-[#93000a] text-[#ffdad6] rounded-full flex items-center justify-center border-[3px] border-[#1a1c1c] group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[22px] md:text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>construction</span>
              </div>
              <span className="font-sans font-bold text-[14px] text-[#93000a]">Buat Tiket</span>
            </button>
            <button className="bg-[#f9f9f9] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:shadow-[2px_2px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all rounded-xl p-4 md:p-6 flex flex-col items-center justify-center text-center gap-3 aspect-square group cursor-pointer">
              <div className="w-12 h-12 bg-[#e2e2e2] text-[#1a1c1c] rounded-full flex items-center justify-center border-[3px] border-[#1a1c1c] group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[22px] md:text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>history</span>
              </div>
              <span className="font-sans font-bold text-[14px] text-[#1a1c1c]">Riwayat</span>
            </button>
            <button 
              onClick={() => setStep(11)}
              className="bg-[#8455ef] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:shadow-[2px_2px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all rounded-xl p-4 md:p-6 flex flex-col items-center justify-center text-center gap-3 aspect-square group cursor-pointer"
            >
              <div className="w-12 h-12 bg-[#fffbff] text-[#8455ef] rounded-full flex items-center justify-center border-[3px] border-[#1a1c1c] group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[22px] md:text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>search</span>
              </div>
              <span className="font-sans font-bold text-[14px] text-[#fffbff]">Cari Lagi</span>
            </button>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-[#e2e2e2] w-full border-t-[3px] border-[#1a1c1c] mt-16">
        <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-10 py-4 md:py-6 gap-4 md:gap-6 max-w-[1440px] mx-auto w-full">
          <div className="font-display text-[20px] md:text-[24px] text-[#1a1c1c] italic font-bold tracking-tighter uppercase">Kontrakin</div>
          <div className="flex flex-wrap justify-center gap-3 text-center">
            <button className="font-sans font-bold text-[12px] text-[#494454] hover:text-[#6b38d4] transition-colors cursor-pointer bg-transparent border-none">Syarat & Ketentuan</button>
            <span className="text-[#494454] hidden md:inline">•</span>
            <button className="font-sans font-bold text-[12px] text-[#494454] hover:text-[#6b38d4] transition-colors cursor-pointer bg-transparent border-none">Kebijakan Privasi</button>
            <span className="text-[#494454] hidden md:inline">•</span>
            <button className="font-sans font-bold text-[12px] text-[#494454] hover:text-[#6b38d4] transition-colors cursor-pointer bg-transparent border-none">Bantuan</button>
            <span className="text-[#494454] hidden md:inline">•</span>
            <button className="font-sans font-bold text-[12px] text-[#494454] hover:text-[#6b38d4] transition-colors cursor-pointer bg-transparent border-none">Tentang Kami</button>
          </div>
          <div className="font-sans text-[14px] md:text-[16px] text-[#494454]">
            © 2024 Kontrakin Indonesia. Hak Cipta Dilindungi.
          </div>
        </div>
      </footer>
    </div>
  );
}
