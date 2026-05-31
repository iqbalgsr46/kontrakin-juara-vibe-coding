export default function Page() {
  return (
    <>
      {/* TopNavBar */}
      <header className="flex justify-between items-center w-full px-6 h-20 sticky top-0 z-50 bg-[#f9f9f9] border-b-[3px] border-black">
        <div className="flex items-center gap-16">
          <span className="font-display text-[24px] leading-[32px] font-black text-[#1a1c1c] uppercase italic">Kontrakin</span>
          <nav className="hidden md:flex gap-3">
            <a href="#" className="text-white bg-[#6b38d4] px-3 py-1 border-[3px] border-black font-semibold text-[14px] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-100">Home</a>
            <a href="#" className="text-[#1a1c1c] font-semibold text-[14px] px-3 py-1 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-100">Cari Kontrakan</a>
            <a href="#" className="text-[#1a1c1c] font-semibold text-[14px] px-3 py-1 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-100">Favorit</a>
            <a href="#" className="text-[#1a1c1c] font-semibold text-[14px] px-3 py-1 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-100">Pembayaran</a>
            <a href="#" className="text-[#1a1c1c] font-semibold text-[14px] px-3 py-1 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-100">Tiket</a>
            <a href="#" className="text-[#1a1c1c] font-semibold text-[14px] px-3 py-1 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-100">Chat</a>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-[#1a1c1c] p-2 neo-border neo-shadow-sm cursor-pointer hover:bg-[#fcdf46] transition-colors bg-white select-none">notifications</span>
          <div className="flex items-center gap-1 px-3 py-1 neo-border bg-[#6dfe9c] neo-shadow-sm text-[14px] font-semibold">
            <span>Pencari</span>
          </div>
          <div className="w-10 h-10 neo-border neo-shadow-sm overflow-hidden bg-[#6d5e00] shrink-0 relative">
            <img alt="User Profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYWKtufONP6dFzPhTKW4nRDuTGfLrCXF3l6v2iL8Hz97UDps4I-DYWNHNEDM5_RdZURqDITAwcR0VZs3mmvFjBcIzRRKU1L8qGL2FiEoQyMhDfWTsDGSl11qcijglliMwfIEJSfHnkOLhjSu2Iu1DBDzo7Bjl64b1nMgwF-CP-TIz-y8a76GglNUX6O2A2tdEt4r4r8wlqGuJExEWjcV2wgaXK5FcxES7TMkKqSraR97uxadew3xR_6IWTUiT1H9zbrwGu0kF-JOYK" className="w-full h-full object-cover" />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10 space-y-16">
        {/* Hero Section */}
        <section className="grid lg:grid-cols-2 gap-16 items-center bg-[#fcdf46] neo-border neo-shadow p-10 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#6b38d4] transform translate-x-16 -translate-y-16 rotate-45 border-l-[3px] border-b-[3px] border-black"></div>
          <div className="z-10 space-y-6 relative">
            <h1 className="font-display text-[48px] leading-[56px] font-bold text-[#1a1c1c] tracking-[-0.02em]">
              Temukan <span className="bg-[#6b38d4] text-white px-3 py-1 inline-block -rotate-1 mb-2">Kontrakan Petak</span> yang Cocok untukmu
            </h1>
            <p className="font-sans text-[18px] leading-[28px] text-[#1a1c1c] max-w-lg">
              Cari kontrakan petak yang nyaman, strategis, dan sesuai budget di area industri dan perkantoran.
            </p>
            <div className="space-y-4 pt-2">
              <div className="flex neo-border bg-white neo-shadow-sm overflow-hidden">
                <input className="flex-grow p-4 outline-none font-sans text-base border-r-[3px] border-black rounded-none" placeholder="Cari lokasi, nama kontrakan, atau area..." type="text" />
                <button className="bg-[#6b38d4] text-white px-10 font-semibold text-[16px] hover:bg-[#5516be] transition-colors cursor-pointer">Cari</button>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1.5 neo-border bg-white text-[12px] font-semibold cursor-pointer hover:bg-[#fcdf46] transition-colors">Dekat Kampus</span>
                <span className="px-3 py-1.5 neo-border bg-white text-[12px] font-semibold cursor-pointer hover:bg-[#fcdf46] transition-colors">Dekat Pasar</span>
                <span className="px-3 py-1.5 neo-border bg-white text-[12px] font-semibold cursor-pointer hover:bg-[#fcdf46] transition-colors">Dekat Jalan Utama</span>
                <span className="px-3 py-1.5 neo-border bg-white text-[12px] font-semibold cursor-pointer hover:bg-[#fcdf46] transition-colors">Harga Terjangkau</span>
                <span className="px-3 py-1.5 neo-border bg-white text-[12px] font-semibold cursor-pointer hover:bg-[#fcdf46] transition-colors">Siap Huni</span>
              </div>
            </div>
          </div>
          <div className="relative hidden lg:flex items-center justify-center w-full aspect-video">
            <img alt="Rental Illustration" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDo_QGJKrpKXFkSnxr1EW0PSfMnFTTdFFVeerQ1fha66u7gbc9s_vMm7S6i8sRzWkZJSFHDzXknWLpOludNPfDbf_J65zcZq-mwUS1sA6ZD64zF-x9CY99DDGirr3Q46FWg7hFGH5mSCb_SnIFS1UJzmG74SIfdJSpyum1Tz-EjCcicpsX9nfH3pC5t0dExnjcxSgMDTFMydV7ElcWqlcw5szmMkbzQZYXbutuJ1TFjTliuIUem2MH3pUSQvRXJzP9AxCWlj4g-o7tI" className="w-full h-full neo-border neo-shadow bg-white object-contain" />
          </div>
        </section>

        {/* Category Cards */}
        <section>
          <h2 className="font-display text-[32px] leading-[40px] font-bold mb-6 text-[#1a1c1c]">Kategori Pilihan</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="neo-border neo-shadow p-6 bg-white neo-hover cursor-pointer group flex flex-col items-start">
              <div className="w-12 h-12 bg-[#4de082] neo-border mb-4 flex items-center justify-center">
                <span className="material-symbols-outlined text-[#005227]">door_front</span>
              </div>
              <h3 className="font-semibold text-[14px] leading-[20px] text-[#1a1c1c]">Kontrakan Petak 1 Pintu</h3>
              <p className="text-[12px] leading-[16px] font-medium mt-1 text-[#494454]">Mulai Rp 500rb/bln</p>
            </div>
            <div className="neo-border neo-shadow p-6 bg-white neo-hover cursor-pointer group flex flex-col items-start">
              <div className="w-12 h-12 bg-[#fcdf46] neo-border mb-4 flex items-center justify-center">
                <span className="material-symbols-outlined text-[#726200]">sensor_door</span>
              </div>
              <h3 className="font-semibold text-[14px] leading-[20px] text-[#1a1c1c]">Kontrakan Petak 2 Pintu</h3>
              <p className="text-[12px] leading-[16px] font-medium mt-1 text-[#494454]">Mulai Rp 800rb/bln</p>
            </div>
            <div className="neo-border neo-shadow p-6 bg-white neo-hover cursor-pointer group flex flex-col items-start">
              <div className="w-12 h-12 bg-[#e9ddff] neo-border mb-4 flex items-center justify-center">
                <span className="material-symbols-outlined text-[#5516be]">groups</span>
              </div>
              <h3 className="font-semibold text-[14px] leading-[20px] text-[#1a1c1c]">Kontrakan Keluarga</h3>
              <p className="text-[12px] leading-[16px] font-medium mt-1 text-[#494454]">Area lebih luas</p>
            </div>
            <div className="neo-border neo-shadow p-6 bg-white neo-hover cursor-pointer group flex flex-col items-start">
              <div className="w-12 h-12 bg-[#ffdad6] neo-border mb-4 flex items-center justify-center">
                <span className="material-symbols-outlined text-[#93000a]">maps_home_work</span>
              </div>
              <h3 className="font-semibold text-[14px] leading-[20px] text-[#1a1c1c]">Kontrakan Terpadu</h3>
              <p className="text-[12px] leading-[16px] font-medium mt-1 text-[#494454]">Fasilitas Lengkap</p>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="grid md:grid-cols-4 gap-6">
          <div className="neo-border neo-shadow bg-[#6b38d4] text-white p-6 neo-hover cursor-pointer flex flex-col items-start">
            <span className="material-symbols-outlined mb-4 scale-125 origin-left">search</span>
            <h4 className="font-semibold text-[16px]">Cari Kontrakan</h4>
          </div>
          <div className="neo-border neo-shadow bg-[#ffe24c] text-[#1a1c1c] p-6 neo-hover cursor-pointer flex flex-col items-start">
            <span className="material-symbols-outlined mb-4 scale-125 origin-left">favorite</span>
            <h4 className="font-semibold text-[16px]">Lihat Favorit</h4>
          </div>
          <div className="neo-border neo-shadow bg-[#6dfe9c] text-[#1a1c1c] p-6 neo-hover cursor-pointer flex flex-col items-start">
            <span className="material-symbols-outlined mb-4 scale-125 origin-left">account_balance_wallet</span>
            <h4 className="font-semibold text-[16px]">Bayar Sewa</h4>
          </div>
          <div className="neo-border neo-shadow bg-[#ffdad6] text-[#1a1c1c] p-6 neo-hover cursor-pointer flex flex-col items-start">
            <span className="material-symbols-outlined mb-4 scale-125 origin-left">confirmation_number</span>
            <h4 className="font-semibold text-[16px]">Buat Tiket Keluhan</h4>
          </div>
        </section>

        {/* Featured Listings */}
        <section>
          <div className="flex justify-between items-end mb-6">
            <h2 className="font-display text-[32px] leading-[40px] font-bold text-[#1a1c1c]">Rekomendasi Terbaru</h2>
            <a className="font-semibold text-[14px] underline decoration-2 text-[#1a1c1c] hover:text-[#6b38d4]" href="#">Lihat Semua</a>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Example 1 */}
            <div className="bg-white neo-border neo-shadow group flex flex-col pb-6">
              <div className="h-48 relative neo-border m-4 mb-2 overflow-hidden bg-[#eeeeee]">
                <img alt="Listing 1" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrOGhj4Zy9olHvQEjfESbQUc2D6fXdoP7UQcL5zh33_JEx8_P_PYPmzKlp39Vhhx0euBCeoEliivr0o08jb5iB8hEBe2vQ5Bio3bj7ulWcrZR58zVAvntU5ID5ENMMAuGceZS0DZrQyofQuau1wGP_zrMwHwRb41jSEYuXMUDaknCKchEEObPQNiVTUbXqYDZ1yhhOD8asXsySEguvzhURksED75m2oGWmpQeR_t2JXXnNLp5m88McTnjZlGYC8QAu3rJea60opIFj" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute top-2 right-2 bg-[#006a34] text-white px-2 py-1 neo-border text-[12px] font-bold z-10">Tersedia</div>
              </div>
              <div className="px-6 pt-4 space-y-4 flex flex-col flex-grow">
                <div>
                  <h3 className="font-display text-[24px] leading-[32px] font-bold text-[#1a1c1c] mb-1">Kontrakan Petak Melati</h3>
                  <p className="text-[#494454] font-semibold text-[14px] flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">location_on</span> Cikarang
                  </p>
                </div>
                <div className="text-[#6b38d4] font-display text-[24px] font-bold">Rp 850.000 <span className="font-sans text-[12px] text-[#494454] font-medium">/ bulan</span></div>
                <div className="flex flex-wrap gap-2 mb-2">
                  <span className="px-2 py-1 bg-[#f0f1f1] text-[12px] font-bold neo-border">Air</span>
                  <span className="px-2 py-1 bg-[#f0f1f1] text-[12px] font-bold neo-border">Listrik</span>
                  <span className="px-2 py-1 bg-[#f0f1f1] text-[12px] font-bold neo-border">Parkir Motor</span>
                </div>
                <button className="w-full py-3 bg-white neo-border font-bold text-[14px] neo-shadow-sm neo-btn-press hover:bg-[#6b38d4] hover:text-white transition-colors mt-auto">Lihat Detail</button>
              </div>
            </div>
            {/* Example 2 */}
            <div className="bg-white neo-border neo-shadow group flex flex-col pb-6">
              <div className="h-48 relative neo-border m-4 mb-2 overflow-hidden bg-[#eeeeee]">
                <img alt="Listing 2" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_5d6jHt1yjaLozFaYnNhJy9tmprSxGDAhXKK4bi2OU2aqRO1LMCBt11DsYXmTJ5WnK6bw7D7UeXlwFebbUGtZOh4N1_f1zomh4ktI13EK-_Uhfdt-aR-Ej2b55wHtpqjroYkBzCysD0TSmtRzWQ9GSng7CqeQlJkQymyWjHPp6OWmZxw6gSqb_zaX7PecaucXE-uQrMsb-qBrJiGamLRYAAB1qjvYVuXz8ig358V-Ec2-m_xArfi7arQWggqhxrbm2gRCdVKU19yk" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute top-2 right-2 bg-[#006a34] text-white px-2 py-1 neo-border text-[12px] font-bold z-10">Tersedia</div>
              </div>
              <div className="px-6 pt-4 space-y-4 flex flex-col flex-grow">
                <div>
                  <h3 className="font-display text-[24px] leading-[32px] font-bold text-[#1a1c1c] mb-1">Kontrakan Petak Maju Jaya</h3>
                  <p className="text-[#494454] font-semibold text-[14px] flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">location_on</span> Tambun
                  </p>
                </div>
                <div className="text-[#6b38d4] font-display text-[24px] font-bold">Rp 950.000 <span className="font-sans text-[12px] text-[#494454] font-medium">/ bulan</span></div>
                <div className="flex flex-wrap gap-2 mb-2">
                  <span className="px-2 py-1 bg-[#f0f1f1] text-[12px] font-bold neo-border">Kamar Mandi</span>
                  <span className="px-2 py-1 bg-[#f0f1f1] text-[12px] font-bold neo-border">Dapur</span>
                  <span className="px-2 py-1 bg-[#f0f1f1] text-[12px] font-bold neo-border">WiFi</span>
                </div>
                <button className="w-full py-3 bg-white neo-border font-bold text-[14px] neo-shadow-sm neo-btn-press hover:bg-[#6b38d4] hover:text-white transition-colors mt-auto">Lihat Detail</button>
              </div>
            </div>
            {/* Example 3 */}
            <div className="bg-white neo-border neo-shadow group flex flex-col pb-6">
              <div className="h-48 relative neo-border m-4 mb-2 overflow-hidden bg-[#eeeeee]">
                <img alt="Listing 3" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-9Rf68Pp-mq2Ql3HauaN_hFtYtz-MXlv_AScmNxhRzHwvChBttKr0L5FpNtG-3eqxwXzQNy6tSn7JDQ9cddqGNGh61tget2dnwmbb5h7Zcvu1vSnler6PEGytkt8EImVv19DuhEWHiBeYvby93NGCbDWOC-pFmYBjRfIW8fcm8HsLAVNshJvNC-takdS03eIYVuTMRN4tDNiYK-Z-xhGMmi7QzWdJgtCAti8qOFB__4iEN2uheC5ik7Aimyc0WO1w2IXvGWx4K9Y3" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute top-2 right-2 bg-[#6d5e00] text-white px-2 py-1 neo-border text-[12px] font-bold z-10">Sisa 1 Unit</div>
              </div>
              <div className="px-6 pt-4 space-y-4 flex flex-col flex-grow">
                <div>
                  <h3 className="font-display text-[24px] leading-[32px] font-bold text-[#1a1c1c] mb-1">Wisma Asri Cikarang</h3>
                  <p className="text-[#494454] font-semibold text-[14px] flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">location_on</span> Karawang
                  </p>
                </div>
                <div className="text-[#6b38d4] font-display text-[24px] font-bold">Rp 1.100.000 <span className="font-sans text-[12px] text-[#494454] font-medium">/ bulan</span></div>
                <div className="flex flex-wrap gap-2 mb-2">
                  <span className="px-2 py-1 bg-[#f0f1f1] text-[12px] font-bold neo-border">AC</span>
                  <span className="px-2 py-1 bg-[#f0f1f1] text-[12px] font-bold neo-border">CCTV</span>
                  <span className="px-2 py-1 bg-[#f0f1f1] text-[12px] font-bold neo-border">Laundry</span>
                </div>
                <button className="w-full py-3 bg-white neo-border font-bold text-[14px] neo-shadow-sm neo-btn-press hover:bg-[#6b38d4] hover:text-white transition-colors mt-auto">Lihat Detail</button>
              </div>
            </div>
          </div>
        </section>

        {/* Promotional Banner */}
        <section className="grid lg:grid-cols-2 bg-[#8455ef] text-white neo-border neo-shadow overflow-hidden">
          <div className="p-10 lg:p-16 space-y-6 flex flex-col justify-center">
            <h2 className="font-display text-[48px] leading-[56px] font-bold tracking-tight">Sewa Lebih Mudah,<br/>Keluhan Lebih Cepat</h2>
            <p className="font-sans text-[18px] leading-[28px] text-[#e9ddff] max-w-[400px]">
              Bayar sewa bulanan lewat QRIS, chat langsung dengan pemilik, dan buat tiket keluhan perbaikan rumah hanya dalam satu aplikasi.
            </p>
            <div className="pt-2">
              <button className="bg-[#ffe24c] text-black neo-border px-8 py-3 font-semibold text-[18px] neo-shadow-sm neo-btn-press hover:bg-[#e2c62d] transition-colors rounded-none">Mulai Sekarang</button>
            </div>
          </div>
          <div className="bg-[#e9ddff] p-8 flex items-center justify-center border-t-[3px] border-black lg:border-t-0 lg:border-l-[3px] relative min-h-[300px]">
            <img alt="Promo Illustration" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJtjyL9hWTVMppSXXTZogbYtNhwP09LGID6ocSAmtmEZOw4r0M11D00-fHlUGyIdnHd2b0xkZhtTls0Lr6-ymzZwak7ySyj5MJf7FMPS_pcogFRx_MfI_AmSbBUkWhrgFrhKAT8Ih2iY6wE11IK_neU2MyEQzEcaxqgXR-7Bl4DPrPYrct8t3j806ZJCtqtptqD2v8wWTWy9gEy3QhYoyMeERO_76iCMd_5vTbJp0hpLVC-tDYDZN6BpmDwZ7CW3A2iQudoBwIt_7d" className="max-w-[400px] w-full h-auto neo-border neo-shadow bg-white object-contain p-4" />
          </div>
        </section>

        {/* Popular Areas */}
        <section className="text-center space-y-8 pb-10">
          <h2 className="font-display text-[32px] leading-[40px] font-bold text-[#1a1c1c]">Area Populer</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <a className="px-8 py-3 neo-border bg-white font-semibold text-[18px] font-display neo-hover text-[#1a1c1c]" href="#">Cikarang</a>
            <a className="px-8 py-3 neo-border bg-[#ffe24c] font-semibold text-[18px] font-display neo-hover text-[#1a1c1c]" href="#">Tambun</a>
            <a className="px-8 py-3 neo-border bg-[#6dfe9c] font-semibold text-[18px] font-display neo-hover text-[#1a1c1c]" href="#">Bekasi</a>
            <a className="px-8 py-3 neo-border bg-[#ffdad6] font-semibold text-[18px] font-display neo-hover text-[#1a1c1c]" href="#">Karawang</a>
            <a className="px-8 py-3 neo-border bg-white font-semibold text-[18px] font-display neo-hover text-[#1a1c1c]" href="#">Cibitung</a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-10 px-8 flex flex-col md:flex-row justify-between items-center gap-6 bg-[#ffe24c] border-t-[3px] border-black mt-auto">
        <div className="space-y-2 text-center md:text-left">
          <div className="font-display text-[24px] font-black uppercase italic text-[#1a1c1c]">Kontrakin</div>
          <p className="font-sans text-[16px] text-[#726200]">© 2024 Kontrakin Indonesia. Bold Living.</p>
        </div>
        <div className="flex gap-6">
          <a className="text-[#726200] font-semibold text-[14px] hover:text-[#6b38d4] transition-colors hover:underline decoration-2" href="#">About</a>
          <a className="text-[#726200] font-semibold text-[14px] hover:text-[#6b38d4] transition-colors hover:underline decoration-2" href="#">Help</a>
          <a className="text-[#726200] font-semibold text-[14px] hover:text-[#6b38d4] transition-colors hover:underline decoration-2" href="#">Privacy</a>
          <a className="text-[#726200] font-semibold text-[14px] hover:text-[#6b38d4] transition-colors hover:underline decoration-2" href="#">Contact</a>
        </div>
        <div className="flex gap-3">
          <span className="material-symbols-outlined neo-border p-2 bg-white neo-shadow-sm cursor-pointer hover:bg-[#6b38d4] hover:text-white transition-all select-none">language</span>
          <span className="material-symbols-outlined neo-border p-2 bg-white neo-shadow-sm cursor-pointer hover:bg-[#6b38d4] hover:text-white transition-all select-none">share</span>
        </div>
      </footer>
    </>
  );
}
