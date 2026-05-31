import { Dispatch, SetStateAction } from 'react';
import TopNavBar from './TopNavBar';

export default function TenantLeaseDetail({ setStep }: { setStep: Dispatch<SetStateAction<number>> }) {
  return (
    <div className="bg-[#f9f9f9] text-[#1a1c1c] min-h-screen flex flex-col font-sans selection:bg-[#6b38d4] selection:text-white"
         style={{ backgroundImage: 'radial-gradient(#1a1c1c 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}>
      {/* TopNavBar */}
      <TopNavBar setStep={setStep} active="Detail" />

      {/* Main Content */}
      <main className="flex-grow max-w-[1200px] mx-auto w-full p-4 md:p-6 md:p-10">
        
        {/* Header with Back Button & Title */}
        <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <button onClick={() => setStep(9)} className="w-12 h-12 flex-shrink-0 bg-white border-[3px] border-[#1a1c1c] flex items-center justify-center cursor-pointer hover:bg-[#e2e2e2] transition-all shadow-[4px_4px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none">
            <span className="material-symbols-outlined text-[#1a1c1c] font-bold text-[20px] md:text-[24px]">arrow_back</span>
          </button>
          <div className="flex flex-col">
            <div className="flex items-center gap-2 font-sans text-[14px] text-[#494454] mb-1">
              <button onClick={() => setStep(9)} className="hover:text-[#6b38d4] hover:underline cursor-pointer bg-transparent border-none p-0">Dashboard</button>
              <span className="material-symbols-outlined text-[14px] md:text-[16px]">chevron_right</span>
              <span className="font-bold text-[#1a1c1c]">Detail Sewa</span>
            </div>
            <h1 className="font-display text-[24px] md:text-[32px] md:text-[40px] font-bold text-[#1a1c1c] leading-tight">Detail Penyewaan Saya</h1>
          </div>
        </div>

        {/* Content Grid */}
        <div className="flex flex-col lg:flex-row gap-5 md:gap-8 items-start">
          
          {/* Left Column - Main Details */}
          <div className="flex-grow w-full lg:w-2/3 bg-white border-[3px] border-[#1a1c1c] p-4 md:p-6 md:p-8 shadow-[6px_6px_0_0_#1a1c1c]">
            
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 border-b-[3px] border-[#1a1c1c] pb-6">
              <div className="flex items-center gap-4">
                <div className="w-[80px] h-[80px] border-[3px] border-[#1a1c1c] overflow-hidden bg-[#e2e2e2] shrink-0">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdMdR63d3vIGGPwi8CjAEAPyELhQIcgeIh9TTIU7RUYVJmPjLSmUrJu_ZPMF7Yxi1BjhO7X4GQ7z2MdGzJN4odVMSsepQCNMmxN2NDltTdCZN6Ayfi8QzwzW0NHGO3TsfntmXeZAFPr4oYZc4Q7YjyLckjoN0oVcGAuqUEvGSYPHQd_Hr8j2TeN_6An_iiHqFTL2S78-s4_SgiPlF8Jx7oJbvdCZd2HPsC6MyQzmAD12oFktPWDtNLRPgVudkBaeetV3gL-I3-0NOj" alt="Property" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h2 className="font-display text-[20px] md:text-[24px] font-bold text-[#1a1c1c] leading-tight">Kontrakan Petak Melati</h2>
                  <p className="font-sans text-[14px] text-[#494454] flex items-center gap-1 mt-1">
                    <span className="material-symbols-outlined text-[14px] md:text-[16px]">location_on</span> Jl. Melati No. 45, Jakarta Selatan
                  </p>
                </div>
              </div>
              <div className="bg-[#006a34] text-white font-sans font-bold text-[14px] px-4 md:px-6 py-2 border-[3px] border-[#1a1c1c] uppercase tracking-wider shadow-[2px_2px_0_0_#1a1c1c]">
                AKTIF
              </div>
            </div>

            {/* Info Tables */}
            <div className="grid md:grid-cols-2 gap-5 md:gap-8 mb-8">
              
              {/* Informasi Sewa */}
              <div>
                <h3 className="font-sans font-bold text-[12px] text-[#494454] uppercase tracking-wider mb-3">INFORMASI SEWA</h3>
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-center bg-white border-[3px] border-[#1a1c1c] p-3 shadow-[2px_2px_0_0_#1a1c1c]">
                    <span className="font-sans text-[14px] text-[#494454]">Tanggal Check-in</span>
                    <span className="font-sans font-bold text-[14px] text-[#1a1c1c]">12 Okt 2023</span>
                  </div>
                  <div className="flex justify-between items-center bg-white border-[3px] border-[#1a1c1c] p-3 shadow-[2px_2px_0_0_#1a1c1c]">
                    <span className="font-sans text-[14px] text-[#494454]">Durasi Sewa</span>
                    <span className="font-sans font-bold text-[14px] text-[#1a1c1c]">12 Bulan</span>
                  </div>
                  <div className="flex justify-between items-center bg-[#e9ddff] border-[3px] border-[#1a1c1c] p-3 shadow-[2px_2px_0_0_#1a1c1c]">
                    <span className="font-sans text-[14px] text-[#5516be] font-semibold">Jatuh Tempo Berikutnya</span>
                    <span className="font-sans font-bold text-[14px] text-[#5516be]">12 Nov 2024</span>
                  </div>
                </div>
              </div>

              {/* Detail Penghuni */}
              <div>
                <h3 className="font-sans font-bold text-[12px] text-[#494454] uppercase tracking-wider mb-3">DETAIL PENGHUNI</h3>
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-center bg-white border-[3px] border-[#1a1c1c] p-3 shadow-[2px_2px_0_0_#1a1c1c]">
                    <span className="font-sans text-[14px] text-[#494454]">Jumlah Penghuni</span>
                    <span className="font-sans font-bold text-[14px] text-[#1a1c1c]">2 Orang</span>
                  </div>
                  <div className="flex justify-between items-center bg-white border-[3px] border-[#1a1c1c] p-3 shadow-[2px_2px_0_0_#1a1c1c]">
                    <span className="font-sans text-[14px] text-[#494454]">Metode<br/>Pembayaran</span>
                    <span className="font-sans font-bold text-[14px] text-[#1a1c1c] text-right">Bank Transfer<br/>(BCA)</span>
                  </div>
                  <div className="flex justify-between items-center bg-white border-[3px] border-[#1a1c1c] p-3 shadow-[2px_2px_0_0_#1a1c1c]">
                    <span className="font-sans text-[14px] text-[#494454]">ID Kontrak</span>
                    <span className="font-sans font-bold text-[14px] text-[#1a1c1c]">#KTR-MEL-882</span>
                  </div>
                </div>
              </div>
              
            </div>

            {/* Ringkasan Pembayaran Awal */}
            <div className="bg-white border-[3px] border-[#1a1c1c] p-4 md:p-6 shadow-[4px_4px_0_0_#1a1c1c]">
              <h3 className="font-display text-[16px] md:text-[20px] font-bold text-[#1a1c1c] mb-6">Ringkasan Pembayaran Awal</h3>
              
              <div className="flex flex-col gap-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="font-sans text-[14px] text-[#1a1c1c]">Sewa Kontrakan (1 Bulan)</span>
                  <span className="font-sans text-[14px] text-[#1a1c1c]">Rp 1.500.000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-sans text-[14px] text-[#1a1c1c]">Biaya Air (Flat)</span>
                  <span className="font-sans text-[14px] text-[#1a1c1c]">Rp 50.000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-sans text-[14px] text-[#1a1c1c]">Listrik (Deposit Token)</span>
                  <span className="font-sans text-[14px] text-[#1a1c1c]">Rp 100.000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-sans text-[14px] text-[#1a1c1c]">Keamanan & Kebersihan</span>
                  <span className="font-sans text-[14px] text-[#1a1c1c]">Rp 25.000</span>
                </div>
              </div>
              
              <div className="w-full border-t-[3px] border-dashed border-[#cbc3d7] my-4"></div>
              
              <div className="flex justify-between items-center">
                <span className="font-display text-[16px] md:text-[20px] font-bold text-[#1a1c1c]">Total Pembayaran Pertama</span>
                <span className="font-display text-[20px] md:text-[24px] font-bold text-[#6b38d4]">Rp 1.675.000</span>
              </div>
            </div>

          </div>

          {/* Right Column - Sidebar */}
          <div className="w-full lg:w-1/3 flex flex-col gap-4 md:gap-6">
            
            {/* Aksi Cepat */}
            <div className="bg-white border-[3px] border-[#1a1c1c] p-4 md:p-6 shadow-[6px_6px_0_0_#1a1c1c]">
              <h3 className="font-sans font-bold text-[12px] text-[#7b7486] uppercase tracking-wider mb-4">AKSI CEPAT</h3>
              <div className="flex flex-col gap-4">
                <button onClick={() => setStep(20)} className="w-full bg-[#6b38d4] text-white font-sans font-bold text-[14px] py-4 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-[16px] md:text-[20px]">chat</span> Chat Pemilik
                </button>
                <button onClick={() => setStep(18)} className="w-full bg-[#fcdf46] text-[#211b00] font-sans font-bold text-[14px] py-4 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-[16px] md:text-[20px]">payments</span> Bayar Sewa Berikutnya
                </button>
                <button className="w-full bg-[#6dfe9c] text-[#00210c] font-sans font-bold text-[14px] py-4 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-[16px] md:text-[20px]">confirmation_number</span> Buat Tiket Keluhan
                </button>
                <button className="w-full bg-white text-[#1a1c1c] font-sans font-bold text-[14px] py-4 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-[16px] md:text-[20px]">receipt_long</span> Lihat Invoice
                </button>
              </div>
            </div>

            {/* Illustration Card */}
            <div className="bg-[#fdf4c6] border-[3px] border-[#1a1c1c] p-4 md:p-6 shadow-[6px_6px_0_0_#1a1c1c] flex flex-col items-center text-center relative overflow-hidden"
                 style={{ backgroundImage: 'radial-gradient(#1a1c1c 1px, transparent 1px)', backgroundSize: '16px 16px' }}>
              <div className="bg-white border-[3px] border-[#1a1c1c] p-2 rotate-2 shadow-[4px_4px_0_0_#1a1c1c] mb-6 mt-4 z-10 w-4/5 max-w-[200px]">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJtjyL9hWTVMppSXXTZogbYtNhwP09LGID6ocSAmtmEZOw4r0M11D00-fHlUGyIdnHd2b0xkZhtTls0Lr6-ymzZwak7ySyj5MJf7FMPS_pcogFRx_MfI_AmSbBUkWhrgFrhKAT8Ih2iY6wE11IK_neU2MyEQzEcaxqgXR-7Bl4DPrPYrct8t3j806ZJCtqtptqD2v8wWTWy9gEy3QhYoyMeERO_76iCMd_5vTbJp0hpLVC-tDYDZN6BpmDwZ7CW3A2iQudoBwIt_7d" alt="Welcome" className="w-full h-auto" />
              </div>
              <div className="bg-[#fdf4c6] p-2 z-10">
                <h3 className="font-display text-[22px] font-bold text-[#1a1c1c] mb-2">Selamat Menempati!</h3>
                <p className="font-sans text-[14px] text-[#494454] leading-relaxed">
                  Semoga betah di Kontrakan Petak Melati. Hubungi pemilik jika butuh bantuan.
                </p>
              </div>
            </div>

          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#e2e2e2] w-full border-t-[3px] border-[#1a1c1c] mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-10 py-4 md:py-6 gap-4 md:gap-6 max-w-[1440px] mx-auto w-full">
          <div className="font-display text-[20px] md:text-[24px] text-[#1a1c1c] italic font-bold tracking-tighter capitalize">Kontrakin</div>
          <div className="flex flex-wrap justify-center gap-4 text-center">
            <button className="font-sans font-bold text-[14px] text-[#494454] hover:text-[#6b38d4] transition-colors cursor-pointer bg-transparent border-none">Tentang Kami</button>
            <button className="font-sans font-bold text-[14px] text-[#494454] hover:text-[#6b38d4] transition-colors cursor-pointer bg-transparent border-none">Pusat Bantuan</button>
            <button className="font-sans font-bold text-[14px] text-[#494454] hover:text-[#6b38d4] transition-colors cursor-pointer bg-transparent border-none">Syarat & Ketentuan</button>
            <button className="font-sans font-bold text-[14px] text-[#494454] hover:text-[#6b38d4] transition-colors cursor-pointer bg-transparent border-none">Kebijakan Privasi</button>
          </div>
          <div className="font-sans text-[14px] text-[#494454]">
            © 2024 Kontrakin Indonesia. Hak Cipta Dilindungi.
          </div>
        </div>
      </footer>
    </div>
  );
}
