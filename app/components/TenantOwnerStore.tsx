import { Dispatch, SetStateAction } from 'react';
import TopNavBar from './TopNavBar';
import { demoProperties } from '@/lib/demo-properties';

interface TenantOwnerStoreProps {
  setStep: Dispatch<SetStateAction<number>>;
  propertyId?: string | null;
}

export default function TenantOwnerStore({ setStep, propertyId }: TenantOwnerStoreProps) {
  const currentProperty = demoProperties.find(p => p.id === propertyId) || demoProperties[0];
  const ownerProperties = demoProperties.filter(p => p.ownerId === currentProperty.ownerId);
  const totalProperties = ownerProperties.length;
  const availableUnits = ownerProperties.reduce((sum, p) => sum + p.availableUnits, 0);
  const totalUnits = ownerProperties.reduce((sum, p) => sum + p.totalUnits, 0);
  const occupiedUnits = totalUnits - availableUnits;
  const activeAreas = Array.from(new Set(ownerProperties.map(p => p.city))).join(', ');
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
            animation: gentle-swing 2s ease-in-out infinite;
          }
          .brutal-dot-bg {
            background-color: #f9f9f9;
            background-image: radial-gradient(#cbc3d7 2px, transparent 2px);
            background-size: 24px 24px;
          }
        `}
      </style>
      <div className="brutal-dot-bg text-[#1a1c1c] font-sans min-h-screen flex flex-col selection:bg-[#6b38d4] selection:text-white">
        <TopNavBar setStep={setStep} active="Cari" />

        <main className="max-w-[1440px] mx-auto px-4 md:px-6 py-6 md:py-10 w-full flex-grow space-y-12 relative z-10">
        
        {/* Top Banner */}
        <div className="bg-[#e9ddff] border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] flex flex-col md:flex-row items-center justify-between overflow-hidden relative group transition-transform duration-500 hover:-translate-y-2 hover:shadow-[12px_12px_0_0_#1a1c1c]">
          <div className="p-5 md:p-8 md:p-12 md:w-1/2 z-10">
            <h1 className="font-display text-[28px] md:text-[40px] md:text-[64px] font-black text-white mb-6 uppercase tracking-tighter drop-shadow-[4px_4px_0_#1a1c1c] hover-gentle-swing inline-block cursor-default">
              Etalase Owner
            </h1>
            <p className="font-sans text-[14px] md:text-[16px] md:text-[18px] text-[#1a1c1c] font-bold bg-white p-4 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] inline-block">
              Lihat semua kontrakan petak milik pemilik ini dalam satu halaman.
            </p>
          </div>
          <div className="md:w-1/2 h-full min-h-[250px] relative border-t-[4px] md:border-t-0 md:border-l-[4px] border-[#1a1c1c] bg-white flex items-center justify-center p-4 md:p-6 overflow-hidden">
            <img alt="Owner Illustration" className="w-full max-w-sm object-contain hover-float-smooth transition-transform duration-700 drop-shadow-[4px_4px_0_rgba(26,28,28,1)]" src="/sending_technician.png" />
            <div className="absolute top-8 left-8 bg-white border-[3px] border-[#1a1c1c] p-3 shadow-[4px_4px_0_0_#1a1c1c] rotate-3 font-sans font-bold text-[14px] hover:rotate-0 transition-transform duration-300 cursor-default">
              Got it! Sending someone.
            </div>
          </div>
        </div>

        {/* Profile & Stats Row */}
        <div className="flex flex-col lg:flex-row gap-5 md:gap-8">
          {/* Owner Profile Card */}
          <div className="lg:w-1/3 bg-white border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] p-5 md:p-8 flex flex-col gap-4 md:gap-6 transition-transform duration-500 hover:-translate-y-1">
            <div className="flex items-center gap-4 border-b-[3px] border-[#1a1c1c] pb-6">
              <div className="w-20 h-20 bg-[#fcdf46] border-[3px] border-[#1a1c1c] overflow-hidden shadow-[4px_4px_0_0_#1a1c1c] flex items-center justify-center font-bold text-[32px]">
                {currentProperty.ownerAvatar ? (
                  <img className="w-full h-full object-cover" alt={currentProperty.ownerName} src={currentProperty.ownerAvatar} />
                ) : (
                  currentProperty.ownerName.charAt(0)
                )}
              </div>
              <div>
                <h2 className="font-display text-[20px] md:text-[24px] font-bold text-[#1a1c1c] mb-1">{currentProperty.ownerName}</h2>
                <div className="flex items-center gap-2 font-sans font-bold text-[12px] text-[#7b7486]">
                  <span className="material-symbols-outlined text-[14px] md:text-[16px]">location_on</span>
                  {currentProperty.city} • 4.8 <span className="material-symbols-outlined text-[#6d5e00] text-[14px] md:text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                </div>
              </div>
            </div>
            
            <p className="font-sans text-[14px] leading-relaxed italic text-[#494454]">
              "Menyediakan kontrakan petak yang bersih, aman, dan nyaman untuk keluarga kecil dan pekerja di sekitar kawasan industri."
            </p>

            <div className="mt-auto flex flex-col gap-4">
              <button className="w-full bg-[#6b38d4] text-white border-[3px] border-[#1a1c1c] py-4 font-sans font-bold text-[14px] flex items-center justify-center gap-2 shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer active:translate-y-[4px] active:translate-x-[4px] active:shadow-none">
                <span className="material-symbols-outlined text-[16px] md:text-[20px]">chat</span>
                Chat Pemilik
              </button>
              <button className="w-full bg-[#fcdf46] text-[#1a1c1c] border-[3px] border-[#1a1c1c] py-4 font-sans font-bold text-[14px] flex items-center justify-center gap-2 shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer active:translate-y-[4px] active:translate-x-[4px] active:shadow-none">
                <span className="material-symbols-outlined text-[16px] md:text-[20px]">share</span>
                Bagikan Toko
              </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="lg:w-2/3 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <div className="bg-[#d0bcff] border-[4px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] p-4 flex flex-col items-center justify-center text-center gap-2 hover:-translate-y-2 hover:shadow-[8px_8px_0_0_#1a1c1c] transition-all duration-300 ease-out hover-pulse-soft cursor-default">
              <span className="material-symbols-outlined text-[24px] md:text-[32px] text-[#23005c]">apartment</span>
              <span className="font-sans font-bold text-[10px] uppercase text-[#23005c] tracking-wider">TOTAL KONTRAKAN</span>
              <span className="font-display font-black text-[28px] md:text-[40px] leading-none text-[#23005c]">{totalProperties}</span>
            </div>
            <div className="bg-[#6dfe9c] border-[4px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] p-4 flex flex-col items-center justify-center text-center gap-2 hover:-translate-y-2 hover:shadow-[8px_8px_0_0_#1a1c1c] transition-all duration-300 ease-out hover-pulse-soft cursor-default">
              <span className="material-symbols-outlined text-[24px] md:text-[32px] text-[#00210c]">key</span>
              <span className="font-sans font-bold text-[10px] uppercase text-[#00210c] tracking-wider">UNIT TERSEDIA</span>
              <span className="font-display font-black text-[28px] md:text-[40px] leading-none text-[#00210c]">{availableUnits}</span>
            </div>
            <div className="bg-[#ffdad6] border-[4px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] p-4 flex flex-col items-center justify-center text-center gap-2 hover:-translate-y-2 hover:shadow-[8px_8px_0_0_#1a1c1c] transition-all duration-300 ease-out hover-pulse-soft cursor-default">
              <span className="material-symbols-outlined text-[24px] md:text-[32px] text-[#93000a]">lock</span>
              <span className="font-sans font-bold text-[10px] uppercase text-[#93000a] tracking-wider">UNIT TERISI</span>
              <span className="font-display font-black text-[28px] md:text-[40px] leading-none text-[#93000a]">{occupiedUnits}</span>
            </div>
            <div className="bg-[#fcdf46] border-[4px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] p-4 flex flex-col items-center justify-center text-center gap-2 hover:-translate-y-2 hover:shadow-[8px_8px_0_0_#1a1c1c] transition-all duration-300 ease-out hover-pulse-soft cursor-default">
              <span className="material-symbols-outlined text-[24px] md:text-[32px] text-[#211b00]">map</span>
              <span className="font-sans font-bold text-[10px] uppercase text-[#211b00] tracking-wider">AREA AKTIF</span>
              <span className="font-sans font-bold text-[14px] leading-tight text-[#211b00]">{activeAreas}</span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 border-b-[3px] border-[#1a1c1c] pb-6">
          <button className="bg-[#6b38d4] text-white px-4 md:px-6 py-2 border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] shadow-[4px_4px_0_0_#1a1c1c] rounded-full">Semua</button>
          <button className="bg-white text-[#1a1c1c] px-4 md:px-6 py-2 border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] shadow-[4px_4px_0_0_#1a1c1c] rounded-full hover:bg-[#f3f3f4]">Tersedia</button>
          <button className="bg-white text-[#1a1c1c] px-4 md:px-6 py-2 border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] shadow-[4px_4px_0_0_#1a1c1c] rounded-full hover:bg-[#f3f3f4]">Terisi</button>
          <button className="bg-white text-[#1a1c1c] px-4 md:px-6 py-2 border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] shadow-[4px_4px_0_0_#1a1c1c] rounded-full flex items-center gap-2 ml-auto hover:bg-[#f3f3f4]">
            <span className="material-symbols-outlined text-[14px] md:text-[18px]">sort</span>
            Harga Terendah
          </button>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          
          {ownerProperties.map(prop => (
            <div key={prop.id} className={`border-[4px] border-[#1a1c1c] ${prop.status === 'full' ? 'bg-[#f9f9f9] opacity-90' : 'bg-white'} shadow-[6px_6px_0_0_#1a1c1c] flex flex-col group overflow-hidden`}>
              <div className="relative h-48 border-b-[4px] border-[#1a1c1c] overflow-hidden bg-[#e2e2e2]">
                <img className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${prop.status === 'full' ? 'grayscale opacity-70' : ''}`} alt={prop.name} src={prop.coverPhoto}/>
                <div className={`absolute top-3 right-3 px-3 py-1 border-[2px] border-[#1a1c1c] font-sans font-bold text-[12px] uppercase flex items-center gap-1 shadow-[2px_2px_0_0_#1a1c1c] ${prop.status === 'full' ? 'bg-[#e2e2e2] text-[#494454]' : 'bg-[#6dfe9c]'}`}>
                  {prop.status === 'full' ? (
                    <><span className="material-symbols-outlined text-[14px]">lock</span> Terisi</>
                  ) : (
                    <><span className="w-2 h-2 rounded-full bg-[#1a1c1c]"></span> Tersedia</>
                  )}
                </div>
              </div>
              <div className={`p-4 flex flex-col flex-grow ${prop.status === 'full' ? 'text-[#494454]' : ''}`}>
                <h3 className="font-display font-bold text-[14px] md:text-[18px] text-[#1a1c1c] mb-1 truncate">{prop.name}</h3>
                <div className="flex items-center gap-1 text-[#7b7486] mb-3">
                  <span className="material-symbols-outlined text-[14px]">location_on</span>
                  <span className="font-sans text-[12px] truncate">{prop.city}</span>
                </div>
                <div className="mt-auto mb-4">
                  <span className="font-sans text-[10px] uppercase block mb-1">Harga Sewa</span>
                  <span className="font-display font-black text-[20px] md:text-[24px] text-[#6b38d4]">Rp {prop.price.toLocaleString('id-ID')}</span>
                  <span className="font-sans text-[12px] font-bold">/bln</span>
                </div>
                <button 
                  onClick={() => {
                    if (prop.status !== 'full') {
                      setStep(12);
                    }
                  }} 
                  className={`w-full py-2 font-sans font-bold text-[12px] flex items-center justify-center gap-2 shadow-[2px_2px_0_0_#1a1c1c] ${prop.status === 'full' ? 'bg-white text-[#7b7486] border-[3px] border-[#1a1c1c] cursor-not-allowed opacity-50' : 'bg-[#fcdf46] text-[#1a1c1c] border-[3px] border-[#1a1c1c] hover:bg-[#ffe24c] transition-colors cursor-pointer hover:shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1'}`}
                >
                  Lihat Detail <span className="material-symbols-outlined text-[14px] md:text-[16px]">arrow_forward</span>
                </button>
              </div>
            </div>
          ))}

        </div>

        {/* Bottom Sections Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-8 pb-12">
          
          {/* Why Rent Here */}
          <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] p-5 md:p-8 flex flex-col gap-5 md:gap-8 transition-transform duration-500 hover:-translate-y-1">
            <h2 className="font-display text-[22px] md:text-[28px] font-bold text-[#1a1c1c] border-b-[3px] border-[#1a1c1c] pb-4">Kenapa sewa di pemilik ini?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
              <div className="bg-[#e9ddff] border-[3px] border-[#1a1c1c] p-5 flex flex-col gap-2 hover:-translate-y-2 transition-transform duration-300 ease-out cursor-default shadow-[4px_4px_0_0_#1a1c1c]">
                <div className="w-10 h-10 bg-[#5516be] rounded-full flex items-center justify-center border-[2px] border-[#1a1c1c] mb-2">
                  <span className="material-symbols-outlined text-white">bolt</span>
                </div>
                <span className="font-sans font-bold text-[14px]">Respon Cepat</span>
                <p className="font-sans text-[12px] text-[#494454] leading-relaxed">Pemilik aktif membalas chat dan keluhan.</p>
              </div>
              <div className="bg-[#6dfe9c] border-[3px] border-[#1a1c1c] p-5 flex flex-col gap-2 hover:-translate-y-2 transition-transform duration-300 ease-out cursor-default shadow-[4px_4px_0_0_#1a1c1c]">
                <div className="w-10 h-10 bg-[#005227] rounded-full flex items-center justify-center border-[2px] border-[#1a1c1c] mb-2">
                  <span className="material-symbols-outlined text-white">cleaning_services</span>
                </div>
                <span className="font-sans font-bold text-[14px]">Unit Terawat</span>
                <p className="font-sans text-[12px] text-[#494454] leading-relaxed">Rutin dibersihkan sebelum penyewa masuk.</p>
              </div>
              <div className="bg-[#fcdf46] border-[3px] border-[#1a1c1c] p-5 flex flex-col gap-2 hover:-translate-y-2 transition-transform duration-300 ease-out cursor-default shadow-[4px_4px_0_0_#1a1c1c]">
                <div className="w-10 h-10 bg-[#211b00] rounded-full flex items-center justify-center border-[2px] border-[#1a1c1c] mb-2">
                  <span className="material-symbols-outlined text-white">payments</span>
                </div>
                <span className="font-sans font-bold text-[14px]">Bayar Mudah</span>
                <p className="font-sans text-[12px] text-[#494454] leading-relaxed">Mendukung transfer bank & dompet digital.</p>
              </div>
            </div>
          </div>

          {/* Testimonial */}
          <div className="bg-[#fcdf46] border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] p-5 md:p-8 flex flex-col justify-between relative overflow-hidden transition-transform duration-500 hover:-translate-y-1">
            <span className="material-symbols-outlined absolute top-6 right-6 text-[120px] text-[#1a1c1c] opacity-[0.07] hover-gentle-swing" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>
            <div className="relative z-10">
              <h2 className="font-display text-[20px] md:text-[24px] font-bold text-[#1a1c1c] mb-4">Kata Penyewa</h2>
              <div className="flex text-[#6d5e00] gap-1 mb-4">
                <span className="material-symbols-outlined text-[16px] md:text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined text-[16px] md:text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined text-[16px] md:text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined text-[16px] md:text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined text-[16px] md:text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              </div>
              <p className="font-sans text-[14px] md:text-[16px] md:text-[18px] text-[#211b00] font-bold italic mb-6 leading-relaxed">
                "Pemilik ramah, respon cepat kalau ada lampu mati atau air macet. Bangunan juga masih bagus."
              </p>
            </div>
            <div className="flex items-center gap-3 relative z-10 mt-auto pt-4 border-t-[3px] border-[#1a1c1c]">
              <div className="w-10 h-10 rounded-full border-[2px] border-[#1a1c1c] bg-[#e9ddff] flex items-center justify-center overflow-hidden">
                 <img className="w-full h-full object-cover" alt="Siti K." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAIzwb7xLzOEhVYo7pRNVUS7XWUUQmKbhp1xyaz_XOlXInqXITA60pZD7Y-LSEBXrwqVuvT0o33P_kQlsb-vJ72bmYlxmd3GezhCIZWSmPiyybsl9tP-9akgPj_qFlm5Hpt3pfTCf2KKGe8N9xEP32_eZ-eohaWy4Gpc_ZVxy75_u3ficf70s-2DZcARh79hRgLOnHLBMNl01YSc6aIttg9DmK8D4F2U7_BOvqPzCIkeVN3FoecTcSmnN8b5aVCA064Cs6ShC1t5Jd"/>
              </div>
              <span className="font-sans text-[12px] font-bold text-[#1a1c1c]">Siti K. - Penyewa Harmoni</span>
            </div>
          </div>
          
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 px-4 md:px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-5 md:gap-8 bg-[#e2e2e2] border-t-[4px] border-[#1a1c1c] mt-auto">
        <div className="space-y-2 text-center md:text-left">
          <span className="font-display text-[20px] md:text-[24px] font-black tracking-tighter uppercase text-[#1a1c1c]">KONTRAKAN</span>
        </div>
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-[#1a1c1c] font-sans font-bold text-[12px] uppercase">
          <a href="#" className="hover:text-[#6b38d4] transition-colors">Syarat & Ketentuan</a>
          <a href="#" className="hover:text-[#6b38d4] transition-colors">Kebijakan Privasi</a>
          <a href="#" className="hover:text-[#6b38d4] transition-colors">Bantuan</a>
          <a href="#" className="hover:text-[#6b38d4] transition-colors">Karir</a>
        </div>
        <div className="font-sans text-[10px] uppercase font-bold text-[#494454] tracking-wider">
          © 2024 KONTRAKAN INDONESIA. BOLD LIVING.
        </div>
      </footer>
    </div>
    </>
  );
}
