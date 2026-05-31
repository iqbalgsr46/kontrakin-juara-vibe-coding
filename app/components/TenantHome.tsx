import { Dispatch, SetStateAction, useState } from 'react';
import TopNavBar from './TopNavBar';

export default function TenantHome({ setStep }: { setStep: Dispatch<SetStateAction<number>> }) {
  const [role, setRole] = useState('Pencari');

  return (
    <div className="font-sans text-[#1a1c1c] bg-[#f9f9f9] min-h-screen selection:bg-[#6b38d4] selection:text-white">
      {/* TopNavBar */}
      <TopNavBar setStep={setStep} active="Home" />

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-10 space-y-16">
        {/* Hero Section */}
        <section className="grid lg:grid-cols-2 gap-6 md:gap-10 items-center bg-[#fcdf46] border-[3px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] p-6 md:p-10 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#6b38d4] transform translate-x-16 -translate-y-16 rotate-45 border-l-[3px] border-[#1a1c1c]"></div>
          <div className="z-10 space-y-6">
            <h1 className="font-display text-[24px] md:text-[32px] md:text-[48px] leading-[40px] md:leading-[56px] font-bold text-[#1a1c1c] tracking-tight">
              Temukan <span className="bg-[#6b38d4] text-white px-3 py-1 inline-block -rotate-2 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] my-2">Kontrakan Petak</span> yang Cocok untukmu
            </h1>
            <p className="font-sans text-[14px] md:text-[16px] md:text-[18px] text-[#1a1c1c] leading-[28px] max-w-lg">
              Cari kontrakan petak yang nyaman, strategis, dan sesuai budget di area industri dan perkantoran.
            </p>
            <div className="space-y-4 pt-4">
              <div className="flex flex-col md:flex-row border-[3px] border-[#1a1c1c] bg-white shadow-[4px_4px_0_0_#1a1c1c] focus-within:shadow-[8px_8px_0_0_#6b38d4] focus-within:translate-x-[-2px] focus-within:translate-y-[-2px] transition-all">
                <input 
                  className="w-full md:flex-grow p-4 outline-none font-sans text-[14px] md:text-[16px] text-[#1a1c1c] placeholder-[#7b7486] bg-transparent" 
                  placeholder="Cari lokasi, nama kontrakan..." 
                  type="text" 
                />
                <button className="bg-[#6b38d4] text-white py-4 md:py-0 md:px-8 font-display font-semibold text-[14px] md:text-[18px] hover:bg-[#8455ef] transition-colors border-t-[3px] md:border-t-0 md:border-l-[3px] border-[#1a1c1c]">
                  Cari
                </button>
              </div>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 border-[3px] border-[#1a1c1c] bg-white text-[12px] font-sans font-bold cursor-pointer hover:bg-[#6dfe9c] hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] transition-all">Dekat Kampus</span>
                <span className="px-4 py-2 border-[3px] border-[#1a1c1c] bg-white text-[12px] font-sans font-bold cursor-pointer hover:bg-[#6dfe9c] hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] transition-all">Dekat Pasar</span>
                <span className="px-4 py-2 border-[3px] border-[#1a1c1c] bg-white text-[12px] font-sans font-bold cursor-pointer hover:bg-[#6dfe9c] hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] transition-all">Dekat Jalan Utama</span>
                <span className="px-4 py-2 border-[3px] border-[#1a1c1c] bg-white text-[12px] font-sans font-bold cursor-pointer hover:bg-[#6dfe9c] hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] transition-all">Harga Terjangkau</span>
                <span className="px-4 py-2 border-[3px] border-[#1a1c1c] bg-white text-[12px] font-sans font-bold cursor-pointer hover:bg-[#6dfe9c] hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] transition-all">Siap Huni</span>
              </div>
            </div>
          </div>
          <div className="relative hidden lg:flex justify-end p-4 z-10 w-full h-full min-h-[300px]">
            <img 
              alt="Rental Illustration" 
              className="w-[90%] max-w-[450px] h-[350px] object-contain border-[3px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] bg-[#e9ddff] absolute bottom-[-40px] right-2" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDo_QGJKrpKXFkSnxr1EW0PSfMnFTTdFFVeerQ1fha66u7gbc9s_vMm7S6i8sRzWkZJSFHDzXknWLpOludNPfDbf_J65zcZq-mwUS1sA6ZD64zF-x9CY99DDGirr3Q46FWg7hFGH5mSCb_SnIFS1UJzmG74SIfdJSpyum1Tz-EjCcicpsX9nfH3pC5t0dExnjcxSgMDTFMydV7ElcWqlcw5szmMkbzQZYXbutuJ1TFjTliuIUem2MH3pUSQvRXJzP9AxCWlj4g-o7tI" 
            />
          </div>
        </section>

        {/* Category Cards */}
        <section>
          <h2 className="font-display text-[22px] md:text-[28px] md:text-[32px] font-bold text-[#1a1c1c] mb-6">Kategori Pilihan</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <div className="border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 md:p-6 bg-white hover:-translate-y-2 hover:shadow-[8px_8px_0_0_#1a1c1c] transition-all cursor-pointer group flex flex-col h-full">
              <div className="w-14 h-14 bg-[#4de082] border-[3px] border-[#1a1c1c] mb-4 flex items-center justify-center shadow-[2px_2px_0_0_#1a1c1c] group-hover:bg-[#6dfe9c] transition-colors">
                <span className="material-symbols-outlined text-[#005227] text-[22px] md:text-[28px]">door_front</span>
              </div>
              <h3 className="font-sans font-bold text-[14px] md:text-[16px] text-[#1a1c1c] mb-1 leading-[24px]">Kontrakan Petak 1 Pintu</h3>
              <p className="text-[12px] text-[#494454] mt-auto">Mulai Rp 500rb/bln</p>
            </div>
            
            <div className="border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 md:p-6 bg-white hover:-translate-y-2 hover:shadow-[8px_8px_0_0_#1a1c1c] transition-all cursor-pointer group flex flex-col h-full">
              <div className="w-14 h-14 bg-[#fcdf46] border-[3px] border-[#1a1c1c] mb-4 flex items-center justify-center shadow-[2px_2px_0_0_#1a1c1c] group-hover:bg-[#ffe24c] transition-colors">
                <span className="material-symbols-outlined text-[#726200] text-[22px] md:text-[28px]">sensor_door</span>
              </div>
              <h3 className="font-sans font-bold text-[14px] md:text-[16px] text-[#1a1c1c] mb-1 leading-[24px]">Kontrakan Petak 2 Pintu</h3>
              <p className="text-[12px] text-[#494454] mt-auto">Mulai Rp 800rb/bln</p>
            </div>
            
            <div className="border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 md:p-6 bg-white hover:-translate-y-2 hover:shadow-[8px_8px_0_0_#1a1c1c] transition-all cursor-pointer group flex flex-col h-full">
              <div className="w-14 h-14 bg-[#e9ddff] border-[3px] border-[#1a1c1c] mb-4 flex items-center justify-center shadow-[2px_2px_0_0_#1a1c1c] group-hover:bg-[#d0bcff] transition-colors">
                <span className="material-symbols-outlined text-[#5516be] text-[22px] md:text-[28px]">groups</span>
              </div>
              <h3 className="font-sans font-bold text-[14px] md:text-[16px] text-[#1a1c1c] mb-1 leading-[24px]">Kontrakan Keluarga</h3>
              <p className="text-[12px] text-[#494454] mt-auto">Area lebih luas</p>
            </div>
            
            <div className="border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 md:p-6 bg-white hover:-translate-y-2 hover:shadow-[8px_8px_0_0_#1a1c1c] transition-all cursor-pointer group flex flex-col h-full">
              <div className="w-14 h-14 bg-[#ffdad6] border-[3px] border-[#1a1c1c] mb-4 flex items-center justify-center shadow-[2px_2px_0_0_#1a1c1c] group-hover:bg-[#ffb4ab] transition-colors">
                <span className="material-symbols-outlined text-[#93000a] text-[22px] md:text-[28px]">maps_home_work</span>
              </div>
              <h3 className="font-sans font-bold text-[14px] md:text-[16px] text-[#1a1c1c] mb-1 leading-[24px]">Kontrakan Terpadu</h3>
              <p className="text-[12px] text-[#494454] mt-auto">Fasilitas Lengkap</p>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <button onClick={() => setStep(11)} className="border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] bg-[#6b38d4] text-white p-4 md:p-6 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none flex flex-col items-center justify-center text-center w-full">
            <span className="material-symbols-outlined mb-3 text-[24px] md:text-[32px]">search</span>
            <h4 className="font-sans font-bold text-[14px]">Cari Kontrakan</h4>
          </button>
          <div className="border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] bg-[#ffe24c] text-[#1a1c1c] p-4 md:p-6 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none flex flex-col items-center justify-center text-center">
            <span className="material-symbols-outlined mb-3 text-[24px] md:text-[32px]">favorite</span>
            <h4 className="font-sans font-bold text-[14px]">Lihat Favorit</h4>
          </div>
          <button onClick={() => setStep(18)} className="border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] bg-[#6dfe9c] text-[#1a1c1c] p-4 md:p-6 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none flex flex-col items-center justify-center text-center w-full">
            <span className="material-symbols-outlined mb-3 text-[24px] md:text-[32px]">account_balance_wallet</span>
            <h4 className="font-sans font-bold text-[14px]">Bayar Sewa</h4>
          </button>
          <div className="border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] bg-[#ffdad6] text-[#1a1c1c] p-4 md:p-6 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none flex flex-col items-center justify-center text-center">
            <span className="material-symbols-outlined mb-3 text-[24px] md:text-[32px]">confirmation_number</span>
            <h4 className="font-sans font-bold text-[14px]">Buat Tiket Keluhan</h4>
          </div>
        </section>

        {/* Featured Listings */}
        <section>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-2 mb-6">
            <h2 className="font-display text-[22px] md:text-[28px] md:text-[32px] font-bold text-[#1a1c1c]">Rekomendasi Terbaru</h2>
            <a href="#" className="font-sans font-bold text-[14px] underline decoration-2 underline-offset-4 hover:text-[#6b38d4] transition-colors">Lihat Semua</a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
            {/* Listing 1 */}
            <div className="bg-white border-[3px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] flex flex-col overflow-hidden group hover:-translate-y-2 hover:shadow-[10px_10px_0_0_#1a1c1c] transition-all">
              <div className="h-[200px] relative border-b-[3px] border-[#1a1c1c] overflow-hidden">
                <img 
                  alt="Listing 1" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrOGhj4Zy9olHvQEjfESbQUc2D6fXdoP7UQcL5zh33_JEx8_P_PYPmzKlp39Vhhx0euBCeoEliivr0o08jb5iB8hEBe2vQ5Bio3bj7ulWcrZR58zVAvntU5ID5ENMMAuGceZS0DZrQyofQuau1wGP_zrMwHwRb41jSEYuXMUDaknCKchEEObPQNiVTUbXqYDZ1yhhOD8asXsySEguvzhURksED75m2oGWmpQeR_t2JXXnNLp5m88McTnjZlGYC8QAu3rJea60opIFj" 
                />
                <div className="absolute top-3 right-3 bg-[#006a34] text-white px-3 py-1 border-[2px] border-[#1a1c1c] text-[12px] font-sans font-bold shadow-[2px_2px_0_0_#1a1c1c]">
                  Tersedia
                </div>
              </div>
              <div className="p-5 flex flex-col flex-grow gap-4">
                <div>
                  <h3 className="font-display text-[16px] md:text-[20px] font-bold leading-tight mb-2 text-[#1a1c1c]">Kontrakan Petak Melati</h3>
                  <p className="text-[#494454] font-sans text-[14px] flex items-center gap-1 font-medium">
                    <span className="material-symbols-outlined text-[14px] md:text-[16px]">location_on</span> Cikarang
                  </p>
                </div>
                <div className="text-[#6b38d4] font-display font-bold text-[22px]">
                  Rp 850.000 <span className="text-[12px] font-sans font-normal text-[#494454]">/ bulan</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-auto">
                  <span className="px-2 py-1 bg-[#eeeeee] text-[12px] font-sans font-bold border-[2px] border-[#1a1c1c]">Air</span>
                  <span className="px-2 py-1 bg-[#eeeeee] text-[12px] font-sans font-bold border-[2px] border-[#1a1c1c]">Listrik</span>
                  <span className="px-2 py-1 bg-[#eeeeee] text-[12px] font-sans font-bold border-[2px] border-[#1a1c1c]">Parkir Motor</span>
                </div>
                <button onClick={() => setStep(12)} className="w-full mt-2 py-3 bg-white border-[3px] border-[#1a1c1c] font-display font-semibold text-[14px] md:text-[16px] shadow-[4px_4px_0_0_#1a1c1c] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_0_#1a1c1c] hover:bg-[#6b38d4] hover:text-white transition-all cursor-pointer">
                  Lihat Detail
                </button>
              </div>
            </div>

            {/* Listing 2 */}
            <div className="bg-white border-[3px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] flex flex-col overflow-hidden group hover:-translate-y-2 hover:shadow-[10px_10px_0_0_#1a1c1c] transition-all">
              <div className="h-[200px] relative border-b-[3px] border-[#1a1c1c] overflow-hidden">
                <img 
                  alt="Listing 2" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_5d6jHt1yjaLozFaYnNhJy9tmprSxGDAhXKK4bi2OU2aqRO1LMCBt11DsYXmTJ5WnK6bw7D7UeXlwFebbUGtZOh4N1_f1zomh4ktI13EK-_Uhfdt-aR-Ej2b55wHtpqjroYkBzCysD0TSmtRzWQ9GSng7CqeQlJkQymyWjHPp6OWmZxw6gSqb_zaX7PecaucXE-uQrMsb-qBrJiGamLRYAAB1qjvYVuXz8ig358V-Ec2-m_xArfi7arQWggqhxrbm2gRCdVKU19yk" 
                />
                <div className="absolute top-3 right-3 bg-[#006a34] text-white px-3 py-1 border-[2px] border-[#1a1c1c] text-[12px] font-sans font-bold shadow-[2px_2px_0_0_#1a1c1c]">
                  Tersedia
                </div>
              </div>
              <div className="p-5 flex flex-col flex-grow gap-4">
                <div>
                  <h3 className="font-display text-[16px] md:text-[20px] font-bold leading-tight mb-2 text-[#1a1c1c]">Kontrakan Petak Maju Jaya</h3>
                  <p className="text-[#494454] font-sans text-[14px] flex items-center gap-1 font-medium">
                    <span className="material-symbols-outlined text-[14px] md:text-[16px]">location_on</span> Tambun
                  </p>
                </div>
                <div className="text-[#6b38d4] font-display font-bold text-[22px]">
                  Rp 950.000 <span className="text-[12px] font-sans font-normal text-[#494454]">/ bulan</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-auto">
                  <span className="px-2 py-1 bg-[#eeeeee] text-[12px] font-sans font-bold border-[2px] border-[#1a1c1c]">Kamar Mandi</span>
                  <span className="px-2 py-1 bg-[#eeeeee] text-[12px] font-sans font-bold border-[2px] border-[#1a1c1c]">Dapur</span>
                  <span className="px-2 py-1 bg-[#eeeeee] text-[12px] font-sans font-bold border-[2px] border-[#1a1c1c]">WiFi</span>
                </div>
                <button className="w-full mt-2 py-3 bg-white border-[3px] border-[#1a1c1c] font-display font-semibold text-[14px] md:text-[16px] shadow-[4px_4px_0_0_#1a1c1c] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_0_#1a1c1c] hover:bg-[#6b38d4] hover:text-white transition-all cursor-pointer">
                  Lihat Detail
                </button>
              </div>
            </div>

            {/* Listing 3 */}
            <div className="bg-white border-[3px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] flex flex-col overflow-hidden group hover:-translate-y-2 hover:shadow-[10px_10px_0_0_#1a1c1c] transition-all">
              <div className="h-[200px] relative border-b-[3px] border-[#1a1c1c] overflow-hidden">
                <img 
                  alt="Listing 3" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-9Rf68Pp-mq2Ql3HauaN_hFtYtz-MXlv_AScmNxhRzHwvChBttKr0L5FpNtG-3eqxwXzQNy6tSn7JDQ9cddqGNGh61tget2dnwmbb5h7Zcvu1vSnler6PEGytkt8EImVv19DuhEWHiBeYvby93NGCbDWOC-pFmYBjRfIW8fcm8HsLAVNshJvNC-takdS03eIYVuTMRN4tDNiYK-Z-xhGMmi7QzWdJgtCAti8qOFB__4iEN2uheC5ik7Aimyc0WO1w2IXvGWx4K9Y3" 
                />
                <div className="absolute top-3 right-3 bg-[#fcdf46] text-[#726200] px-3 py-1 border-[2px] border-[#1a1c1c] text-[12px] font-sans font-bold shadow-[2px_2px_0_0_#1a1c1c]">
                  Sisa 1 Unit
                </div>
              </div>
              <div className="p-5 flex flex-col flex-grow gap-4">
                <div>
                  <h3 className="font-display text-[16px] md:text-[20px] font-bold leading-tight mb-2 text-[#1a1c1c]">Wisma Asri Cikarang</h3>
                  <p className="text-[#494454] font-sans text-[14px] flex items-center gap-1 font-medium">
                    <span className="material-symbols-outlined text-[14px] md:text-[16px]">location_on</span> Karawang
                  </p>
                </div>
                <div className="text-[#6b38d4] font-display font-bold text-[22px]">
                  Rp 1.100.000 <span className="text-[12px] font-sans font-normal text-[#494454]">/ bulan</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-auto">
                  <span className="px-2 py-1 bg-[#eeeeee] text-[12px] font-sans font-bold border-[2px] border-[#1a1c1c]">AC</span>
                  <span className="px-2 py-1 bg-[#eeeeee] text-[12px] font-sans font-bold border-[2px] border-[#1a1c1c]">CCTV</span>
                  <span className="px-2 py-1 bg-[#eeeeee] text-[12px] font-sans font-bold border-[2px] border-[#1a1c1c]">Laundry</span>
                </div>
                <button className="w-full mt-2 py-3 bg-white border-[3px] border-[#1a1c1c] font-display font-semibold text-[14px] md:text-[16px] shadow-[4px_4px_0_0_#1a1c1c] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_0_#1a1c1c] hover:bg-[#6b38d4] hover:text-white transition-all cursor-pointer">
                  Lihat Detail
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Promotional Banner */}
        <section className="bg-[#8455ef] border-[3px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] text-white overflow-hidden flex flex-col lg:flex-row min-h-[400px]">
          <div className="p-6 md:p-10 lg:p-14 space-y-6 flex flex-col justify-center w-full lg:w-1/2">
            <h2 className="font-display text-[22px] md:text-[28px] md:text-[40px] leading-[36px] md:leading-[48px] font-bold">Sewa Lebih Mudah, Keluhan Lebih Cepat</h2>
            <p className="font-sans text-[14px] md:text-[18px] leading-[28px] text-[#e9ddff] max-w-md">
              Bayar sewa bulanan lewat QRIS, chat langsung dengan pemilik, dan buat tiket keluhan perbaikan rumah hanya dalam satu aplikasi.
            </p>
            <div className="pt-4">
              <button className="bg-[#ffe24c] text-[#1a1c1c] border-[3px] border-[#1a1c1c] px-8 py-4 font-display font-semibold text-[14px] md:text-[18px] uppercase tracking-wide shadow-[4px_4px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none hover:bg-[#fcdf46] transition-all cursor-pointer">
                Mulai Sekarang
              </button>
            </div>
          </div>
          <div className="bg-white p-4 md:p-6 md:p-10 flex items-center justify-center w-full lg:w-1/2 border-t-[3px] lg:border-t-0 lg:border-l-[3px] border-[#1a1c1c]">
            <img 
              alt="Promo Illustration" 
              className="w-full max-w-[400px] h-[300px] object-contain border-[3px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c]" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJtjyL9hWTVMppSXXTZogbYtNhwP09LGID6ocSAmtmEZOw4r0M11D00-fHlUGyIdnHd2b0xkZhtTls0Lr6-ymzZwak7ySyj5MJf7FMPS_pcogFRx_MfI_AmSbBUkWhrgFrhKAT8Ih2iY6wE11IK_neU2MyEQzEcaxqgXR-7Bl4DPrPYrct8t3j806ZJCtqtptqD2v8wWTWy9gEy3QhYoyMeERO_76iCMd_5vTbJp0hpLVC-tDYDZN6BpmDwZ7CW3A2iQudoBwIt_7d" 
            />
          </div>
        </section>

        {/* Popular Areas */}
        <section className="text-center space-y-8 pb-10">
          <h2 className="font-display text-[24px] md:text-[32px] font-bold text-[#1a1c1c]">Area Populer</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#" className="px-8 py-3 border-[3px] border-[#1a1c1c] bg-white font-sans font-bold text-[14px] md:text-[18px] text-[#1a1c1c] hover:bg-[#6b38d4] hover:text-white hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] transition-all">Cikarang</a>
            <a href="#" className="px-8 py-3 border-[3px] border-[#1a1c1c] bg-[#ffe24c] font-sans font-bold text-[14px] md:text-[18px] text-[#1a1c1c] hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] transition-all">Tambun</a>
            <a href="#" className="px-8 py-3 border-[3px] border-[#1a1c1c] bg-[#4de082] font-sans font-bold text-[14px] md:text-[18px] text-[#1a1c1c] hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] transition-all">Bekasi</a>
            <a href="#" className="px-8 py-3 border-[3px] border-[#1a1c1c] bg-[#ffdad6] font-sans font-bold text-[14px] md:text-[18px] text-[#1a1c1c] hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] transition-all">Karawang</a>
            <a href="#" className="px-8 py-3 border-[3px] border-[#1a1c1c] bg-white font-sans font-bold text-[14px] md:text-[18px] text-[#1a1c1c] hover:bg-[#6b38d4] hover:text-white hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] transition-all">Cibitung</a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 md:py-10 px-4 md:px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 bg-[#fcdf46] border-t-[3px] border-[#1a1c1c]">
        <div className="space-y-2 text-center md:text-left">
          <span className="font-display text-[20px] md:text-[24px] font-black tracking-tighter uppercase italic text-[#1a1c1c]">KONTRAKIN</span>
          <p className="font-sans text-[14px] text-[#726200] font-medium">© 2024 Kontrakin Indonesia. Bold Living.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          <a href="#" className="text-[#1a1c1c] font-sans font-bold hover:text-[#6d5e00] hover:underline decoration-2 underline-offset-4 transition-colors">About</a>
          <a href="#" className="text-[#1a1c1c] font-sans font-bold hover:text-[#6d5e00] hover:underline decoration-2 underline-offset-4 transition-colors">Help</a>
          <a href="#" className="text-[#1a1c1c] font-sans font-bold hover:text-[#6d5e00] hover:underline decoration-2 underline-offset-4 transition-colors">Privacy</a>
          <a href="#" className="text-[#1a1c1c] font-sans font-bold hover:text-[#6d5e00] hover:underline decoration-2 underline-offset-4 transition-colors">Contact</a>
        </div>
        <div className="flex gap-4">
          <button className="material-symbols-outlined border-[3px] border-[#1a1c1c] p-2 bg-white shadow-[2px_2px_0_0_#1a1c1c] cursor-pointer hover:bg-[#6b38d4] hover:text-white hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all">language</button>
          <button className="material-symbols-outlined border-[3px] border-[#1a1c1c] p-2 bg-white shadow-[2px_2px_0_0_#1a1c1c] cursor-pointer hover:bg-[#6b38d4] hover:text-white hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all">share</button>
        </div>
      </footer>
    </div>
  );
}
