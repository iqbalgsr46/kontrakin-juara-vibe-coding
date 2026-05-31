import { Dispatch, SetStateAction } from 'react';
import TopNavBar from './TopNavBar';

export default function TenantNotifications({ setStep }: { setStep: Dispatch<SetStateAction<number>> }) {
  return (
    <div className="bg-[#f9f9f9] text-[#1a1c1c] min-h-screen flex flex-col font-sans selection:bg-[#fcdf46]">
      {/* TopNavBar */}
      <TopNavBar setStep={setStep} active="" />

      <main className="max-w-[1440px] mx-auto px-4 md:px-6 py-6 md:py-10 grid gap-6 md:gap-10 w-full">
        {/* Header Section */}
        <section className="bg-[#e9ddff] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] rounded-xl p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10 overflow-hidden relative">
          <div className="z-10 max-w-2xl">
            <h1 className="font-display text-[28px] md:text-[40px] md:text-[48px] leading-tight font-bold text-[#1a1c1c] mb-3">Notifikasi</h1>
            <p className="font-sans text-[14px] md:text-[18px] text-[#494454]">Pantau semua update penting kontrakan petakmu dalam satu tempat.</p>
          </div>
          <div className="w-full md:w-1/3 min-h-[200px] relative z-10 flex justify-end">
            <img alt="Notification Illustration" className="object-cover w-64 h-64 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_rgba(0,0,0,1)] rounded-full transform rotate-6" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaOwrI50TW-TPdnIhxJKbbxr5pC0ohKOEU4VbpL6FtjFSMjiDwYjvT1YuUjlw6dhJGMpVTFy6ilMUVMGL60cM1WYioq3rZTP-BlcTLOvZPSAh_DMQ9gYvxdzqGA4ef1G4neuvyME8gLbDTmKUJbMayqb9gq-aee3NwdTiHCLFpRWKeeybq6YHrPzNlrfSZk-9vTX_hS3keDHMS0x6VOcgWEdRAJ0cGqGxFGBwhhzOolSlSjYWc_0srNmFAxq9KHRMg4iNxXq7bI7q3"/>
          </div>
          {/* Decorative Elements */}
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-[#fcdf46] rounded-full border-[3px] border-[#1a1c1c] z-0 opacity-50"></div>
          <div className="absolute -bottom-10 right-20 w-24 h-24 bg-[#6dfe9c] rounded-full border-[3px] border-[#1a1c1c] z-0 opacity-50"></div>
        </section>

        {/* Summary Cards */}
        <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          <div className="bg-[#ffffff] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 md:p-6 flex flex-col items-center justify-center text-center">
            <span className="material-symbols-outlined text-[24px] md:text-[32px] mb-1 text-[#6b38d4]">notifications</span>
            <span className="font-sans font-bold text-[14px] text-[#494454]">Semua Notifikasi</span>
            <span className="font-display font-medium text-[20px] md:text-[24px] mt-1 text-[#1a1c1c]">24</span>
          </div>
          <div className="bg-[#ffffff] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 md:p-6 flex flex-col items-center justify-center text-center">
            <span className="material-symbols-outlined text-[24px] md:text-[32px] mb-1 text-[#ba1a1a]">mark_email_unread</span>
            <span className="font-sans font-bold text-[14px] text-[#494454]">Belum Dibaca</span>
            <span className="font-display font-medium text-[20px] md:text-[24px] mt-1 text-[#1a1c1c]">5</span>
          </div>
          <div className="bg-[#ffffff] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 md:p-6 flex flex-col items-center justify-center text-center">
            <span className="material-symbols-outlined text-[24px] md:text-[32px] mb-1 text-[#6d5e00]">payments</span>
            <span className="font-sans font-bold text-[14px] text-[#494454]">Pembayaran</span>
            <span className="font-display font-medium text-[20px] md:text-[24px] mt-1 text-[#1a1c1c]">8</span>
          </div>
          <div className="bg-[#ffffff] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 md:p-6 flex flex-col items-center justify-center text-center">
            <span className="material-symbols-outlined text-[24px] md:text-[32px] mb-1 text-[#006a34]">confirmation_number</span>
            <span className="font-sans font-bold text-[14px] text-[#494454]">Tiket Keluhan</span>
            <span className="font-display font-medium text-[20px] md:text-[24px] mt-1 text-[#1a1c1c]">4</span>
          </div>
          <div className="bg-[#ffffff] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 md:p-6 flex flex-col items-center justify-center text-center">
            <span className="material-symbols-outlined text-[24px] md:text-[32px] mb-1 text-[#8455ef]">chat</span>
            <span className="font-sans font-bold text-[14px] text-[#494454]">Chat</span>
            <span className="font-display font-medium text-[20px] md:text-[24px] mt-1 text-[#1a1c1c]">7</span>
          </div>
          <div className="bg-[#ffffff] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 md:p-6 flex flex-col items-center justify-center text-center">
            <span className="material-symbols-outlined text-[24px] md:text-[32px] mb-1 text-[#fcdf46]">book_online</span>
            <span className="font-sans font-bold text-[14px] text-[#494454]">Booking</span>
            <span className="font-display font-medium text-[20px] md:text-[24px] mt-1 text-[#1a1c1c]">5</span>
          </div>
        </section>

        {/* Main Content Area: Filters & List */}
        <section className="grid grid-cols-1 lg:grid-cols-4 gap-6 md:gap-10">
          
          {/* Sidebar / Filters */}
          <div className="lg:col-span-1 flex flex-col gap-4 md:gap-6">
            <div className="bg-[#ffffff] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-3">
              <div className="flex flex-col gap-2">
                <button className="w-full text-left px-4 md:px-6 py-3 bg-[#6b38d4] text-[#ffffff] border-[3px] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] font-sans font-bold text-[14px] translate-x-[2px] translate-y-[2px] cursor-pointer">Semua</button>
                <button className="w-full text-left px-4 md:px-6 py-3 hover:bg-[#e2e2e2] bg-[#f9f9f9] text-[#1a1c1c] border-[3px] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] font-sans font-bold text-[14px] transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] cursor-pointer">Belum Dibaca</button>
                <button className="w-full text-left px-4 md:px-6 py-3 hover:bg-[#e2e2e2] bg-[#f9f9f9] text-[#1a1c1c] border-[3px] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] font-sans font-bold text-[14px] transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] cursor-pointer">Booking</button>
                <button onClick={() => setStep(18)} className="w-full text-left px-4 md:px-6 py-3 hover:bg-[#e2e2e2] bg-[#f9f9f9] text-[#1a1c1c] border-[3px] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] font-sans font-bold text-[14px] transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] cursor-pointer">Pembayaran</button>
                <button className="w-full text-left px-4 md:px-6 py-3 hover:bg-[#e2e2e2] bg-[#f9f9f9] text-[#1a1c1c] border-[3px] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] font-sans font-bold text-[14px] transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] cursor-pointer">Tiket Keluhan</button>
                <button className="w-full text-left px-4 md:px-6 py-3 hover:bg-[#e2e2e2] bg-[#f9f9f9] text-[#1a1c1c] border-[3px] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] font-sans font-bold text-[14px] transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] cursor-pointer">Chat</button>
                <button className="w-full text-left px-4 md:px-6 py-3 hover:bg-[#e2e2e2] bg-[#f9f9f9] text-[#1a1c1c] border-[3px] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] font-sans font-bold text-[14px] transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] cursor-pointer">Sistem</button>
              </div>
            </div>
            
            <div className="bg-[#fcdf46] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 md:p-6 flex flex-col gap-3">
              <span className="font-sans font-bold text-[14px] uppercase text-[#1a1c1c]">Aksi Cepat</span>
              <button className="w-full bg-[#ffffff] text-[#1a1c1c] px-3 py-1 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] font-sans font-bold text-[12px] transition-all flex items-center justify-center gap-1 cursor-pointer">
                <span className="material-symbols-outlined text-[14px] md:text-[16px]">done_all</span> Tandai Semua Dibaca
              </button>
              <button className="w-full bg-[#ffffff] text-[#ba1a1a] px-3 py-1 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] font-sans font-bold text-[12px] transition-all flex items-center justify-center gap-1 cursor-pointer">
                <span className="material-symbols-outlined text-[14px] md:text-[16px]">delete</span> Hapus Terpilih
              </button>
              <button className="w-full bg-[#ffffff] text-[#1a1c1c] px-3 py-1 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] font-sans font-bold text-[12px] transition-all flex items-center justify-center gap-1 cursor-pointer">
                <span className="material-symbols-outlined text-[14px] md:text-[16px]">settings</span> Pengaturan
              </button>
            </div>
          </div>
          
          {/* Notification List */}
          <div className="lg:col-span-3 flex flex-col gap-4 md:gap-6">
            
            {/* Card 1: Booking */}
            <div className="bg-[#ffffff] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] overflow-hidden flex flex-col relative w-full">
              <div className="absolute left-0 top-0 bottom-0 w-2 bg-[#6dfe9c] border-r-[3px] border-[#1a1c1c]"></div>
              <div className="p-4 md:p-6 pl-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-6">
                <div className="flex gap-4 md:gap-6 items-start">
                  <div className="bg-[#6dfe9c] w-12 h-12 rounded-full border-[3px] border-[#1a1c1c] flex items-center justify-center shrink-0 shadow-[2px_2px_0_0_#1a1c1c]">
                    <span className="material-symbols-outlined text-[#00210c]" style={{ fontVariationSettings: "'FILL' 1" }}>book_online</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="bg-[#008644] text-[#f6fff3] px-2 py-1 text-[10px] font-sans font-bold uppercase border-[2px] border-[#1a1c1c] rounded-sm">Booking</span>
                      <span className="font-sans font-semibold text-[12px] text-[#7b7486]">Baru saja</span>
                    </div>
                    <h3 className="font-display font-semibold text-[20px] md:text-[24px] text-[#1a1c1c] mb-1">Booking Berhasil!</h3>
                    <p className="font-sans text-[14px] md:text-[16px] text-[#494454]">Kontrakan Petak Melati berhasil kamu booking. Lihat detail sewa sekarang.</p>
                  </div>
                </div>
                <button onClick={() => setStep(16)} className="shrink-0 bg-[#6b38d4] text-[#ffffff] px-4 md:px-6 py-3 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none font-sans font-bold text-[14px] transition-all mt-4 md:mt-0 cursor-pointer">
                  Lihat Detail Sewa
                </button>
              </div>
            </div>

            {/* Card 2: Pembayaran */}
            <div className="bg-[#ffffff] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] overflow-hidden flex flex-col relative w-full">
              <div className="absolute left-0 top-0 bottom-0 w-2 bg-[#ffe24c] border-r-[3px] border-[#1a1c1c]"></div>
              <div className="p-4 md:p-6 pl-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-6">
                <div className="flex gap-4 md:gap-6 items-start">
                  <div className="bg-[#ffe24c] w-12 h-12 rounded-full border-[3px] border-[#1a1c1c] flex items-center justify-center shrink-0 shadow-[2px_2px_0_0_#1a1c1c]">
                    <span className="material-symbols-outlined text-[#211b00]" style={{ fontVariationSettings: "'FILL' 1" }}>payments</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="bg-[#6d5e00] text-[#ffffff] px-2 py-1 text-[10px] font-sans font-bold uppercase border-[2px] border-[#1a1c1c] rounded-sm">Pembayaran</span>
                      <span className="font-sans font-semibold text-[12px] text-[#7b7486]">10 menit lalu</span>
                    </div>
                    <h3 className="font-display font-semibold text-[20px] md:text-[24px] text-[#1a1c1c] mb-1">Pembayaran Berhasil</h3>
                    <p className="font-sans text-[14px] md:text-[16px] text-[#494454]">Pembayaran sewa Juni 2026 sebesar Rp 850.000 telah berhasil.</p>
                  </div>
                </div>
                <button className="shrink-0 bg-[#eeeeee] text-[#1a1c1c] hover:bg-[#e8e8e8] px-4 md:px-6 py-3 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none font-sans font-bold text-[14px] transition-all mt-4 md:mt-0 cursor-pointer">
                  Lihat Invoice
                </button>
              </div>
            </div>

            {/* Card 3: Warning Pembayaran */}
            <div className="bg-[#ffdad6] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] overflow-hidden flex flex-col relative w-full">
              <div className="absolute left-0 top-0 bottom-0 w-2 bg-[#ba1a1a] border-r-[3px] border-[#1a1c1c]"></div>
              <div className="p-4 md:p-6 pl-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-6">
                <div className="flex gap-4 md:gap-6 items-start">
                  <div className="bg-[#ba1a1a] w-12 h-12 rounded-full border-[3px] border-[#1a1c1c] flex items-center justify-center shrink-0 shadow-[2px_2px_0_0_#1a1c1c] text-[#ffffff]">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="bg-[#ba1a1a] text-[#ffffff] px-2 py-1 text-[10px] font-sans font-bold uppercase border-[2px] border-[#1a1c1c] rounded-sm">Pembayaran</span>
                      <span className="font-sans font-semibold text-[12px] text-[#93000a]">Hari ini</span>
                    </div>
                    <h3 className="font-display font-semibold text-[20px] md:text-[24px] text-[#93000a] mb-1">Tagihan Sewa Hampir Jatuh Tempo</h3>
                    <p className="font-sans text-[14px] md:text-[16px] text-[#93000a]">Tagihan kontrakan petakmu akan jatuh tempo dalam 5 hari.</p>
                  </div>
                </div>
                <button className="shrink-0 bg-[#ba1a1a] text-[#ffffff] hover:bg-[#93000a] px-4 md:px-6 py-3 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none font-sans font-bold text-[14px] transition-all mt-4 md:mt-0 cursor-pointer">
                  Bayar Sekarang
                </button>
              </div>
            </div>

            {/* Card 4: Tiket Keluhan */}
            <div className="bg-[#ffffff] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] overflow-hidden flex flex-col relative opacity-80 w-full">
              <div className="absolute left-0 top-0 bottom-0 w-2 bg-[#cbc3d7] border-r-[3px] border-[#1a1c1c]"></div>
              <div className="p-4 md:p-6 pl-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-6">
                <div className="flex gap-4 md:gap-6 items-start">
                  <div className="bg-[#e2e2e2] w-12 h-12 rounded-full border-[3px] border-[#1a1c1c] flex items-center justify-center shrink-0 shadow-[2px_2px_0_0_#1a1c1c]">
                    <span className="material-symbols-outlined text-[#1a1c1c]" style={{ fontVariationSettings: "'FILL' 1" }}>build</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="bg-[#494454] text-[#f9f9f9] px-2 py-1 text-[10px] font-sans font-bold uppercase border-[2px] border-[#1a1c1c] rounded-sm">Tiket Keluhan</span>
                      <span className="font-sans font-semibold text-[12px] text-[#7b7486]">1 jam lalu</span>
                    </div>
                    <h3 className="font-display font-semibold text-[20px] md:text-[24px] text-[#1a1c1c] mb-1">Tiket Keluhan Diproses</h3>
                    <p className="font-sans text-[14px] md:text-[16px] text-[#494454]">Keluhan "Air tidak mengalir" sedang diproses oleh pemilik.</p>
                  </div>
                </div>
                <button className="shrink-0 bg-[#f9f9f9] hover:bg-[#e2e2e2] text-[#1a1c1c] px-4 md:px-6 py-3 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none font-sans font-bold text-[14px] transition-all mt-4 md:mt-0 cursor-pointer">
                  Lihat Tiket
                </button>
              </div>
            </div>

            {/* Card 5: Chat */}
            <div className="bg-[#ffffff] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] overflow-hidden flex flex-col relative opacity-80 w-full">
              <div className="absolute left-0 top-0 bottom-0 w-2 bg-[#cbc3d7] border-r-[3px] border-[#1a1c1c]"></div>
              <div className="p-4 md:p-6 pl-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-6">
                <div className="flex gap-4 md:gap-6 items-start">
                  <div className="bg-[#e9ddff] w-12 h-12 rounded-full border-[3px] border-[#1a1c1c] flex items-center justify-center shrink-0 shadow-[2px_2px_0_0_#1a1c1c] text-[#5516be]">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>chat_bubble</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="bg-[#8455ef] text-[#fffbff] px-2 py-1 text-[10px] font-sans font-bold uppercase border-[2px] border-[#1a1c1c] rounded-sm">Chat</span>
                      <span className="font-sans font-semibold text-[12px] text-[#7b7486]">2 jam lalu</span>
                    </div>
                    <h3 className="font-display font-semibold text-[20px] md:text-[24px] text-[#1a1c1c] mb-1">Pesan Baru dari Pemilik</h3>
                    <p className="font-sans text-[14px] md:text-[16px] text-[#494454]">Bapak Andi mengirim pesan terkait jadwal survei kontrakan.</p>
                  </div>
                </div>
                <button className="shrink-0 bg-[#f9f9f9] hover:bg-[#e2e2e2] text-[#1a1c1c] px-4 md:px-6 py-3 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none font-sans font-bold text-[14px] transition-all mt-4 md:mt-0 cursor-pointer">
                  Buka Chat
                </button>
              </div>
            </div>

            <button className="w-full py-4 md:py-6 mt-3 bg-[#f3f3f4] hover:bg-[#e8e8e8] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] text-[20px] md:text-[24px] font-display font-semibold active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all cursor-pointer">
              Muat Lebih Banyak
            </button>
            
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-[#e2e2e2] w-full border-t-[3px] border-[#1a1c1c] mt-16">
        <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-10 py-16 gap-4 md:gap-6 max-w-[1440px] mx-auto">
          <div className="text-[20px] md:text-[24px] font-display font-black text-[#6b38d4]">
            Kontrakin
          </div>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <a className="text-[#494454] hover:text-[#6b38d4] hover:underline text-[14px] md:text-[16px] font-sans transition-colors duration-200 cursor-pointer">Tentang Kami</a>
            <a className="text-[#494454] hover:text-[#6b38d4] hover:underline text-[14px] md:text-[16px] font-sans transition-colors duration-200 cursor-pointer">Syarat & Ketentuan</a>
            <a className="text-[#494454] hover:text-[#6b38d4] hover:underline text-[14px] md:text-[16px] font-sans transition-colors duration-200 cursor-pointer">Kebijakan Privasi</a>
            <a className="text-[#494454] hover:text-[#6b38d4] hover:underline text-[14px] md:text-[16px] font-sans transition-colors duration-200 cursor-pointer">Bantuan</a>
            <a className="text-[#494454] hover:text-[#6b38d4] hover:underline text-[14px] md:text-[16px] font-sans transition-colors duration-200 cursor-pointer">Karir</a>
          </div>
          <div className="text-[12px] font-sans font-medium text-[#1a1c1c]">
            © 2024 Kontrakin Indonesia. Semua Hak Dilindungi.
          </div>
        </div>
      </footer>
    </div>
  );
}
