import { Dispatch, SetStateAction } from 'react';
import TopNavBar from './TopNavBar';

export default function TenantFavorites({ setStep }: { setStep: Dispatch<SetStateAction<number>> }) {
  return (
    <div className="bg-[#f9f9f9] text-[#1a1c1c] font-sans min-h-screen flex flex-col selection:bg-[#6b38d4] selection:text-white">
      <TopNavBar setStep={setStep} active="Favorit" />

      <main className="max-w-[1440px] mx-auto px-4 md:px-6 py-6 md:py-10 w-full flex-grow">
        {/* Header Section */}
        <div className="mb-10">
          <h1 className="font-display text-[24px] md:text-[32px] md:text-[48px] font-bold text-[#1a1c1c] uppercase tracking-tighter mb-4">FAVORIT SAYA</h1>
          <p className="font-sans text-[14px] md:text-[16px] md:text-[18px] text-[#494454] max-w-2xl leading-relaxed">
            Kelola hunian impian yang telah Anda simpan. Bandingkan harga, fasilitas, dan lokasi sebelum memutuskan untuk menyewa.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-10 items-stretch lg:items-center">
          <div className="flex-1 flex border-[3px] border-[#1a1c1c] bg-white shadow-[4px_4px_0_0_#1a1c1c] focus-within:shadow-[6px_6px_0_0_#6b38d4] focus-within:-translate-y-[2px] focus-within:-translate-x-[2px] transition-all">
            <input className="w-full py-3 px-4 outline-none border-none font-sans text-[14px] md:text-[16px] bg-transparent" placeholder="Cari kontrakan favorit..." type="text"/>
            <button className="flex items-center px-4 text-[#1a1c1c] border-l-[3px] border-[#1a1c1c] bg-white hover:bg-[#e2e2e2] cursor-pointer">
              <span className="material-symbols-outlined">search</span>
            </button>
          </div>
          
          <div className="flex flex-wrap gap-2 lg:gap-4">
            <button className="px-4 md:px-6 py-3 bg-[#fcdf46] border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] uppercase text-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer">SEMUA</button>
            <button className="px-4 md:px-6 py-3 bg-white border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] uppercase text-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:bg-[#e2e2e2] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer">HARGA TERJANGKAU</button>
            <button className="px-4 md:px-6 py-3 bg-white border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] uppercase text-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:bg-[#e2e2e2] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer">DEKAT KAMPUS</button>
            <button className="px-4 md:px-6 py-3 bg-white border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] uppercase text-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:bg-[#e2e2e2] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer">FASILITAS LENGKAP</button>
          </div>
        </div>

        {/* Favorites Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-8">
          
          {/* Card 1 */}
          <div className="border-[3px] border-[#1a1c1c] bg-white shadow-[6px_6px_0_0_#1a1c1c] flex flex-col group overflow-hidden">
            <div className="relative h-64 border-b-[3px] border-[#1a1c1c] overflow-hidden bg-[#e2e2e2]">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Kontrakan Petak Melati" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBO5OWoYHt-nxiPb0pQNlZJcDQ24RNXXNlcYXO35fHTl5XA263quIYStrpNHCvg42j6an5hDW0CdRTRFBPP22P3F9yoB74lAkEuD-K-w47IvE8Kxr5dPtNVBuTE3VRRpQo8yZy_Td6nbwXtqppT5M19ggZYWlw-Q2q_voiEl9a4-sebQMMvkMfCYxnPVvotXruO6NoWsCtb0WBU-ovQq4jY7SQVnXXsPyfKafK01Q8AjK3qerD9V5m9yqkHeOYYkY8IAqxssJc-kv9R"/>
              <div className="absolute top-4 left-4 bg-[#6dfe9c] px-3 py-1 border-[3px] border-[#1a1c1c] font-sans font-bold text-[12px] uppercase">
                TERSEDIA
              </div>
              <button className="absolute top-4 right-4 w-10 h-10 bg-white border-[3px] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] flex items-center justify-center cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none hover:bg-[#e2e2e2] transition-all">
                <span className="material-symbols-outlined text-[#ba1a1a]" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
              </button>
            </div>
            <div className="p-4 md:p-6 flex flex-col flex-grow">
              <h3 className="font-display font-bold text-[20px] md:text-[24px] text-[#1a1c1c] mb-1 leading-tight">Kontrakan Petak Melati</h3>
              <p className="font-sans text-[14px] font-bold text-[#7b7486] uppercase mb-4 tracking-wide">CIKINI, JAKARTA PUSAT</p>
              
              <div className="mb-6">
                <span className="font-display font-black text-[20px] md:text-[24px] text-[#6b38d4]">Rp 850.000</span>
                <span className="font-sans font-bold text-[14px] text-[#1a1c1c]"> / bulan</span>
              </div>
              
              <div className="flex gap-2 mb-8">
                <div className="border-[2px] border-[#1a1c1c] bg-[#f9f9f9] px-3 py-1 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[14px] md:text-[16px]">wifi</span>
                  <span className="font-sans font-bold text-[12px]">WiFi</span>
                </div>
                <div className="border-[2px] border-[#1a1c1c] bg-[#f9f9f9] px-3 py-1 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[14px] md:text-[16px]">bathtub</span>
                  <span className="font-sans font-bold text-[12px]">KM Dalam</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-auto pt-4">
                <button onClick={() => setStep(12)} className="bg-[#6b38d4] text-white border-[3px] border-[#1a1c1c] py-3 font-sans font-bold text-[14px] uppercase text-center shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer">
                  LIHAT DETAIL
                </button>
                <button className="bg-white text-[#1a1c1c] border-[3px] border-[#1a1c1c] py-3 font-sans font-bold text-[14px] uppercase flex items-center justify-center gap-2 shadow-[4px_4px_0_0_#1a1c1c] hover:bg-[#ffdad6] hover:text-[#ba1a1a] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer">
                  <span className="material-symbols-outlined text-[14px] md:text-[18px]">delete</span>
                  HAPUS
                </button>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="border-[3px] border-[#1a1c1c] bg-white shadow-[6px_6px_0_0_#1a1c1c] flex flex-col group overflow-hidden">
            <div className="relative h-64 border-b-[3px] border-[#1a1c1c] overflow-hidden bg-[#e2e2e2]">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Kontrakan Petak Harmoni" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9-cAZzu-YWIMnamGjRB-Mn4M4rneenNfwBAu1rx7P5cJHRcXbpwuqVdYUoAe9jjUQogvUQs4JqjxJSiUsAfk8dCZnEZyfcnfZXthTVrfFFrHsZM4uEUcebXefZnaU7iROHWq57CDgEu_iKz_1ngcyyOQpfizC9aLLYs4uceLQEhUQjVq8iKwt0Yx_UD-2hcSpSGkj7y-9lc7em3_X5VM2dGqa7wgbB5e8WW3nCQjiJJqwlvsbqjvSa9MMeg7ZGE1W7vihiWcYZumc"/>
              <div className="absolute top-4 left-4 bg-[#6dfe9c] px-3 py-1 border-[3px] border-[#1a1c1c] font-sans font-bold text-[12px] uppercase">
                TERSEDIA
              </div>
              <button className="absolute top-4 right-4 w-10 h-10 bg-white border-[3px] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] flex items-center justify-center cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none hover:bg-[#e2e2e2] transition-all">
                <span className="material-symbols-outlined text-[#ba1a1a]" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
              </button>
            </div>
            <div className="p-4 md:p-6 flex flex-col flex-grow">
              <h3 className="font-display font-bold text-[20px] md:text-[24px] text-[#1a1c1c] mb-1 leading-tight">Kontrakan Petak Harmoni</h3>
              <p className="font-sans text-[14px] font-bold text-[#7b7486] uppercase mb-4 tracking-wide">TEBET, JAKARTA SELATAN</p>
              
              <div className="mb-6">
                <span className="font-display font-black text-[20px] md:text-[24px] text-[#6b38d4]">Rp 950.000</span>
                <span className="font-sans font-bold text-[14px] text-[#1a1c1c]"> / bulan</span>
              </div>
              
              <div className="flex gap-2 mb-8">
                <div className="border-[2px] border-[#1a1c1c] bg-[#f9f9f9] px-3 py-1 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[14px] md:text-[16px]">ac_unit</span>
                  <span className="font-sans font-bold text-[12px]">AC</span>
                </div>
                <div className="border-[2px] border-[#1a1c1c] bg-[#f9f9f9] px-3 py-1 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[14px] md:text-[16px]">two_wheeler</span>
                  <span className="font-sans font-bold text-[12px]">Parkir Motor</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-auto pt-4">
                <button onClick={() => setStep(12)} className="bg-[#6b38d4] text-white border-[3px] border-[#1a1c1c] py-3 font-sans font-bold text-[14px] uppercase text-center shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer">
                  LIHAT DETAIL
                </button>
                <button className="bg-white text-[#1a1c1c] border-[3px] border-[#1a1c1c] py-3 font-sans font-bold text-[14px] uppercase flex items-center justify-center gap-2 shadow-[4px_4px_0_0_#1a1c1c] hover:bg-[#ffdad6] hover:text-[#ba1a1a] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer">
                  <span className="material-symbols-outlined text-[14px] md:text-[18px]">delete</span>
                  HAPUS
                </button>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="border-[3px] border-[#1a1c1c] bg-white shadow-[6px_6px_0_0_#1a1c1c] flex flex-col group overflow-hidden">
            <div className="relative h-64 border-b-[3px] border-[#1a1c1c] overflow-hidden bg-[#e2e2e2]">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Kontrakan Anggrek" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSVXujY65t3mRs_QhVz6LsPHSljeCknE0-xjOsW0wRrd0HBCJmQ1cI5cqdHdoW4mc6JXYvvH0vk9DrnDPuXltJMUUY2Cf-7bf672qXSYZ5t46UhkjdJfyjHoVqaFkuLosDOkmbmdU9jg58CMJbOLQff14YIKgk7vE295HwehOFAkQ9Eu9xaFqw_eHbUAPaKCmAzCqlzTYg-pJ2FLWX1-MWEhhgQhK6jhQ2qwfYXhPrn1ZDH4YOqBf78hO7MyHFQNA7nMr4shDcMPS5"/>
              <div className="absolute top-4 left-4 bg-[#fcdf46] px-3 py-1 border-[3px] border-[#1a1c1c] font-sans font-bold text-[12px] uppercase">
                SISA 1 KAMAR
              </div>
              <button className="absolute top-4 right-4 w-10 h-10 bg-white border-[3px] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] flex items-center justify-center cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none hover:bg-[#e2e2e2] transition-all">
                <span className="material-symbols-outlined text-[#ba1a1a]" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
              </button>
            </div>
            <div className="p-4 md:p-6 flex flex-col flex-grow">
              <h3 className="font-display font-bold text-[20px] md:text-[24px] text-[#1a1c1c] mb-1 leading-tight">Kontrakan Anggrek</h3>
              <p className="font-sans text-[14px] font-bold text-[#7b7486] uppercase mb-4 tracking-wide">DEPOK, JAWA BARAT</p>
              
              <div className="mb-6">
                <span className="font-display font-black text-[20px] md:text-[24px] text-[#6b38d4]">Rp 750.000</span>
                <span className="font-sans font-bold text-[14px] text-[#1a1c1c]"> / bulan</span>
              </div>
              
              <div className="flex gap-2 mb-8">
                <div className="border-[2px] border-[#1a1c1c] bg-[#f9f9f9] px-3 py-1 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[14px] md:text-[16px]">bolt</span>
                  <span className="font-sans font-bold text-[12px]">Listrik Token</span>
                </div>
                <div className="border-[2px] border-[#1a1c1c] bg-[#f9f9f9] px-3 py-1 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[14px] md:text-[16px]">local_laundry_service</span>
                  <span className="font-sans font-bold text-[12px]">Laundry</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-auto pt-4">
                <button onClick={() => setStep(12)} className="bg-[#6b38d4] text-white border-[3px] border-[#1a1c1c] py-3 font-sans font-bold text-[14px] uppercase text-center shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer">
                  LIHAT DETAIL
                </button>
                <button className="bg-white text-[#1a1c1c] border-[3px] border-[#1a1c1c] py-3 font-sans font-bold text-[14px] uppercase flex items-center justify-center gap-2 shadow-[4px_4px_0_0_#1a1c1c] hover:bg-[#ffdad6] hover:text-[#ba1a1a] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer">
                  <span className="material-symbols-outlined text-[14px] md:text-[18px]">delete</span>
                  HAPUS
                </button>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 md:py-10 px-4 md:px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 bg-[#e2e2e2] border-t-[3px] border-[#1a1c1c] mt-10">
        <div className="space-y-2 text-center md:text-left">
          <span className="font-display text-[20px] md:text-[24px] font-black tracking-tighter uppercase italic text-[#1a1c1c]">KONTRAKIN</span>
          <p className="font-sans text-[12px] text-[#494454] max-w-sm">© 2024 Kontrakin Indonesia. Hak Cipta Dilindungi. Solusi sewa properti terpercaya untuk masa depan Anda.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-[#1a1c1c] font-sans font-bold text-[14px]">
          <a href="#" className="hover:text-[#6b38d4] transition-colors">Tentang Kami</a>
          <a href="#" className="hover:text-[#6b38d4] transition-colors">Pusat Bantuan</a>
          <a href="#" className="hover:text-[#6b38d4] transition-colors">Syarat & Ketentuan</a>
          <a href="#" className="hover:text-[#6b38d4] transition-colors">Kebijakan Privasi</a>
        </div>
        <div className="flex gap-4">
          <div className="w-10 h-10 border-[3px] border-[#1a1c1c] bg-white shadow-[2px_2px_0_0_#1a1c1c] flex items-center justify-center cursor-pointer hover:bg-[#fcdf46] transition-colors">
            <img className="w-5 h-5 opacity-80" alt="FB" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsIy_Dy85giU-v6nCjBes73wRcn61lSuvk7XVVBoWS7AMOtr3pHAj1wiLc6yCFVpdcwQqF1PNpF1B8tLl7XnsuF-PQunLzqbfSPcUyraympJc96frKLVJpBU0uIXnSW_L5N4kiOwm5k45lzAhebGEd5yuDLIAsDBQEIxyrlmFPLTFmhGOWzc2l8ZIuH5GGGZVv5ln0SjXd1MG-7au1kDaIZNyl-z8KIQ99FZNFFgH7MzduEGDOLaDT4BDC7FJNUuhPN0pbzZanyHmr" />
          </div>
          <div className="w-10 h-10 border-[3px] border-[#1a1c1c] bg-white shadow-[2px_2px_0_0_#1a1c1c] flex items-center justify-center cursor-pointer hover:bg-[#fcdf46] transition-colors">
            <img className="w-5 h-5 opacity-80" alt="IG" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_SsHvmqIHeFjMgrzMij-3e1FyRSfzJDRu3F1T8_ZLmorzHy0mhsSR_DjLtTSHMiCS-yewS_jcFpBma_CYhCVHaCePJlFQyH9AYriykKAdCl9G0SUINKV39mVqK9NIVIYO0q2PiyfS8rdfs-USkYAzzMUIdM_kQNrBSM692xEdkAsPvSZg-LBHaWEnIMDy38YbQ-ZMu5j_n3N0LE_Y9Okyx1c-dgl0UTAuNJgKIFxuZCxMPp3CdlI58ycGaC1DvN5Y1tcTV0pF2HbH" />
          </div>
        </div>
      </footer>
    </div>
  );
}
