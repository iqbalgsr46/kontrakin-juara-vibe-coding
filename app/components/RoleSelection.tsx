import { Dispatch, SetStateAction } from 'react';

export default function RoleSelection({ 
  selectedRole, 
  setSelectedRole, 
  setStep 
}: { 
  selectedRole: string | null;
  setSelectedRole: Dispatch<SetStateAction<string | null>>;
  setStep: Dispatch<SetStateAction<number>>;
}) {
  const handleNext = () => {
    if (selectedRole === 'tenant') setStep(5);
    else if (selectedRole === 'owner') setStep(6);
  };

  return (
    <>
      {/* MOBILE VIEW (NEW DESIGN) */}
      <div className="flex flex-col md:hidden w-full h-[100dvh] bg-[#f9f9f9] neo-grid-bg text-[#1a1c1c] relative overflow-hidden">
        
        <div className="w-full h-full overflow-y-auto overflow-x-hidden relative">
          
          {/* Decorative Background Elements */}
          <div className="absolute top-[2%] -left-4 w-16 h-16 bg-[#22c55e] border-[4px] border-black rounded-sm z-0 flex items-center justify-center animate-float">
            <div className="w-6 h-6 bg-white border-[3px] border-black rounded-full"></div>
          </div>
          <div className="absolute top-[5%] -right-12 w-32 h-32 bg-[#6b38d4] border-[4px] border-black rounded-full z-0 animate-float" style={{ animationDelay: '-1s' }}></div>
          
          <div className="absolute top-[35%] -left-8 w-20 h-20 bg-[#ff3366] border-[4px] border-black rounded-full z-0 flex items-center justify-end pr-3 animate-float" style={{ animationDelay: '-2s' }}>
             <span className="material-symbols-outlined text-black font-bold">star</span>
          </div>
          
          <div className="absolute top-[65%] -right-6 w-12 h-20 bg-[#3b82f6] border-[4px] border-black rounded-l-full z-0 animate-float" style={{ animationDelay: '-3s' }}></div>

          <div className="w-full px-6 py-6 flex flex-col relative z-10 min-h-full">
            {/* Header Section */}
            <div className="w-full flex-shrink-0 flex flex-col items-center mb-6">
              {/* KONTRAKIN APP Badge */}
              <div className="bg-[#1a1c1c] text-white px-5 py-1.5 rounded-full text-[11px] font-bold tracking-widest shadow-[3px_3px_0_0_#6b38d4] mb-3">
                KONTRAKIN APP
              </div>
              
              {/* PILIH PERANMU! Text */}
              <div className="relative mb-4">
                <h1 className="font-display text-[32px] font-black uppercase tracking-tight text-white relative z-10" style={{ WebkitTextStroke: '2px #1a1c1c' }}>
                  PILIH PERANMU!
                </h1>
                <h1 className="font-display text-[32px] font-black uppercase tracking-tight text-[#1a1c1c] absolute top-[3px] left-[3px] z-0">
                  PILIH PERANMU!
                </h1>
              </div>

              {/* Subtext Card */}
              <div className="w-full bg-white border-[4px] border-black rounded-xl shadow-[4px_4px_0_0_#1a1c1c] p-4 text-center relative z-20">
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-[#fcdf46] border-[3px] border-black rounded-full flex items-center justify-center shadow-[2px_2px_0_0_#1a1c1c] z-30">
                  <span className="material-symbols-outlined text-[16px] font-bold">bolt</span>
                </div>
                <p className="font-sans text-[14px] leading-relaxed text-[#1a1c1c] font-bold">
                  Satu platform, dua pengalaman.<br/>Sesuaikan kebutuhan propertimu.
                </p>
              </div>
            </div>

            {/* Cards Container */}
            <div className="flex flex-col gap-8 flex-grow min-h-0 z-20">
              {/* Owner Card */}
              <div className="relative">
                {/* POPULER Badge */}
                <div className="absolute -top-4 -left-3 bg-[#ff3366] text-white border-[3px] border-black px-4 py-1.5 font-bold text-[13px] uppercase transform -rotate-6 z-30 shadow-[3px_3px_0_0_#1a1c1c]">
                  POPULER
                </div>
                <button 
                  onClick={() => setSelectedRole('owner')}
                  className={`flex flex-col w-full bg-white border-[4px] border-black rounded-3xl overflow-hidden text-left transition-all active:translate-x-1 active:translate-y-1 active:shadow-none relative ${selectedRole === 'owner' ? 'shadow-[8px_8px_0_0_#6b38d4]' : 'shadow-[8px_8px_0_0_#1a1c1c]'}`}
                >
                  <div className="w-full h-[140px] bg-[#6b38d4] border-b-[4px] border-black relative flex items-center justify-center overflow-hidden">
                     <div className="w-[120px] h-[120px] bg-white flex items-center justify-center overflow-hidden z-10 p-2 mt-4">
                        <img src="/images/role_owner_illustration.jpg" alt="Owner" className="w-full h-full object-contain" />
                     </div>
                  </div>
                  <div className="p-5 bg-white">
                    <div className="flex justify-between items-center mb-3">
                      <h2 className="font-display text-[20px] font-black uppercase tracking-wide text-[#1a1c1c]">MASUK OWNER</h2>
                      <div className="w-8 h-8 rounded-full border-[4px] border-black flex items-center justify-center bg-white flex-shrink-0">
                        {selectedRole === 'owner' && <div className="w-4 h-4 bg-black rounded-full"></div>}
                      </div>
                    </div>
                    <p className="font-sans text-[13px] leading-relaxed text-[#1a1c1c] font-bold pr-2">
                      Kelola properti, unit, penyewa, pembayaran, dan tiket keluhan dalam satu dashboard canggih.
                    </p>
                  </div>
                </button>
              </div>

              {/* Tenant Card */}
              <div className="relative">
                {/* MUDAH Badge */}
                <div className="absolute -top-4 -right-3 bg-[#3b82f6] text-white border-[3px] border-black px-4 py-1.5 font-bold text-[13px] uppercase transform rotate-6 z-30 shadow-[3px_3px_0_0_#1a1c1c]">
                  MUDAH
                </div>
                <button 
                  onClick={() => setSelectedRole('tenant')}
                  className={`flex flex-col w-full bg-white border-[4px] border-black rounded-3xl overflow-hidden text-left transition-all active:translate-x-1 active:translate-y-1 active:shadow-none relative ${selectedRole === 'tenant' ? 'shadow-[8px_8px_0_0_#fcdf46]' : 'shadow-[8px_8px_0_0_#1a1c1c]'}`}
                >
                  <div className="w-full h-[140px] bg-[#fcdf46] border-b-[4px] border-black relative flex items-center justify-center overflow-hidden">
                     <div className="w-[120px] h-[120px] bg-white flex items-center justify-center overflow-hidden z-10 p-2 mt-4">
                        <img src="/images/tenant_illustration.png" alt="Penghuni" className="w-full h-full object-contain" />
                     </div>
                  </div>
                  <div className="p-5 bg-white">
                    <div className="flex justify-between items-center mb-3">
                      <h2 className="font-display text-[20px] font-black uppercase tracking-wide text-[#1a1c1c]">MASUK PENGHUNI</h2>
                      <div className="w-8 h-8 rounded-full border-[4px] border-black flex items-center justify-center bg-white flex-shrink-0">
                        {selectedRole === 'tenant' && <div className="w-4 h-4 bg-black rounded-full"></div>}
                      </div>
                    </div>
                    <p className="font-sans text-[13px] leading-relaxed text-[#1a1c1c] font-bold pr-2">
                      Cari kos, bayar sewa, chat owner, dan lapor keluhan dengan sangat mudah & praktis.
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Action Button */}
            <div className="w-full mt-8 flex-shrink-0 z-20">
              <button 
                disabled={!selectedRole}
                onClick={handleNext}
                className={`w-full border-[4px] rounded-xl py-4 flex items-center justify-center gap-2 transition-all
                  ${selectedRole 
                    ? 'bg-[#6b38d4] border-black text-white shadow-[4px_4px_0_0_#1a1c1c] active:translate-x-1 active:translate-y-1 active:shadow-none' 
                    : 'bg-[#f9f9f9] border-[#494454] text-[#494454] cursor-not-allowed'
                  }`}
              >
                <span className="font-sans font-bold text-[16px] tracking-widest uppercase">
                  LANJUTKAN
                </span>
                <span className="material-symbols-outlined font-bold text-[24px]">arrow_forward</span>
              </button>
            </div>
            
          </div>
        </div>
      </div>

      {/* DESKTOP VIEW (RESTORED) */}
      <div className="hidden md:flex min-h-screen bg-[#f9f9f9] text-[#1a1c1c] flex-col font-sans selection:bg-[#fcdf46] selection:text-[#1a1c1c] w-full">
        <header className="bg-[#f9f9f9] border-b-[3px] border-[#1a1c1c] flex justify-between items-center px-6 py-4 w-full">
          <div className="flex items-center gap-3">
            <button className="flex items-center justify-center p-2 border-[3px] border-transparent hover:border-[#1a1c1c] hover:bg-[#fcdf46] hover:shadow-[4px_4px_0_0_#1a1c1c] transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-none" onClick={() => setStep(3)}>
              <span className="material-symbols-outlined text-[#1a1c1c] font-bold">arrow_back</span>
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#6b38d4] border-[3px] border-[#1a1c1c] flex items-center justify-center shadow-[2px_2px_0_0_#1a1c1c]">
                <span className="material-symbols-outlined text-white font-bold text-[18px]">home_work</span>
              </div>
              <span className="font-display text-[20px] font-black tracking-tighter text-[#1a1c1c] uppercase">KONTRAKIN</span>
            </div>
          </div>
          <div className="flex items-center">
            <a className="text-[#1a1c1c] font-sans font-bold text-[14px] px-4 py-2 border-[3px] border-transparent hover:border-[#1a1c1c] hover:bg-[#fcdf46] hover:shadow-[4px_4px_0_0_#1a1c1c] transition-all" href="#">Bantuan</a>
          </div>
        </header>

        <main className="flex-grow flex items-center justify-center py-12 px-6 w-full">
          <div className="max-w-5xl w-full flex flex-col items-center">
            <div className="text-center mb-12">
               <div className="inline-block px-3 py-1 bg-[#6b38d4] text-white border-[3px] border-[#1a1c1c] font-sans font-semibold text-[14px] leading-[20px] uppercase tracking-wide mb-4 shadow-[2px_2px_0_0_#1a1c1c]">
                Pilih Role
              </div>
              <h1 className="font-display text-[40px] md:text-[48px] leading-[48px] md:leading-[56px] font-bold text-[#1a1c1c] mb-4">Masuk ke Kontrakin</h1>
              <p className="text-[#494454] font-sans text-[18px] max-w-lg mx-auto">Silakan pilih peran Anda di bawah ini untuk melanjutkan akses ke platform.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mb-12">
              {/* Owner Card */}
              <div 
                className={`group cursor-pointer bg-white border-[3px] border-[#1a1c1c] p-6 lg:p-8 transition-all flex flex-col items-center text-center ${selectedRole === 'owner' ? 'translate-x-[4px] translate-y-[4px] border-[#6b38d4] bg-[#e9ddff] shadow-[4px_4px_0_0_#6b38d4]' : 'shadow-[8px_8px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[12px_12px_0_0_#1a1c1c]'}`}
                onClick={() => setSelectedRole('owner')}
              >
                <div className="w-full max-w-[240px] aspect-square mb-6 overflow-hidden bg-[#fcdf46] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-2">
                  <img alt="Owner Illustration" className="w-full h-full object-cover border-[3px] border-[#1a1c1c] bg-white" src="/images/role_owner_illustration.jpg"/>
                </div>
                <h2 className="font-display text-[24px] font-bold text-[#1a1c1c] mb-3">Owner Properti</h2>
                <p className="text-[#494454] font-sans text-[16px] mb-6 line-clamp-3">
                  Kelola properti, unit, tagihan, dan pantau penyewa Anda dari satu tempat.
                </p>
                <div className="mt-auto w-full flex justify-center">
                  <span className={`material-symbols-outlined text-[40px] transition-colors ${selectedRole === 'owner' ? 'text-[#6b38d4]' : 'text-gray-300 group-hover:text-gray-400'}`} style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                </div>
              </div>

              {/* Tenant Card */}
              <div 
                className={`group cursor-pointer bg-white border-[3px] border-[#1a1c1c] p-6 lg:p-8 transition-all flex flex-col items-center text-center ${selectedRole === 'tenant' ? 'translate-x-[4px] translate-y-[4px] border-[#6b38d4] bg-[#e9ddff] shadow-[4px_4px_0_0_#6b38d4]' : 'shadow-[8px_8px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[12px_12px_0_0_#1a1c1c]'}`}
                onClick={() => setSelectedRole('tenant')}
              >
                <div className="w-full max-w-[240px] aspect-square mb-6 overflow-hidden bg-[#e9ddff] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-2">
                  <img alt="Tenant" className="w-full h-full object-cover border-[3px] border-[#1a1c1c] bg-white" src="/tenant_image.jpg"/>
                </div>
                <h2 className="font-display text-[24px] font-bold text-[#1a1c1c] mb-3">Pencari/Penghuni</h2>
                <p className="text-[#494454] font-sans text-[16px] mb-6 line-clamp-3">
                  Cari kontrakan petak, booking, bayar sewa, dan chat dengan pemilik lebih mudah.
                </p>
                <div className="mt-auto w-full flex justify-center">
                   <span className={`material-symbols-outlined text-[40px] transition-colors ${selectedRole === 'tenant' ? 'text-[#6b38d4]' : 'text-gray-300 group-hover:text-gray-400'}`} style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                </div>
              </div>
            </div>

            <div className="w-full max-w-sm flex flex-col gap-6 items-center">
              <button 
                disabled={!selectedRole}
                onClick={handleNext}
                className={`w-full h-[56px] font-display font-semibold text-[20px] leading-[32px] uppercase tracking-wide border-[3px] border-[#1a1c1c] flex items-center justify-center gap-3 transition-all ${
                  selectedRole 
                    ? 'bg-[#1a1c1c] text-white shadow-[4px_4px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none cursor-pointer' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed border-gray-400'
                }`}>
                Lanjutkan
                <span className="material-symbols-outlined font-bold text-[24px]">arrow_forward</span>
              </button>
              <div className="text-center">
                <p className="text-[#494454] font-sans text-[16px]">
                  Belum punya akun? 
                  <button onClick={() => {
                    if (selectedRole === 'tenant') setStep(8);
                    else if (selectedRole === 'owner') setStep(7);
                  }} className="text-[#6b38d4] font-bold hover:underline underline-offset-4 transition-colors duration-200 ml-1 cursor-pointer">Daftar Baru</button>
                </p>
              </div>
            </div>
          </div>
        </main>

        <footer className="bg-[#f9f9f9] border-t-[3px] border-[#1a1c1c] flex flex-col md:flex-row justify-between items-center px-6 py-6 w-full">
          <div className="mb-4 md:mb-0">
            <span className="font-display text-[18px] font-bold text-[#1a1c1c] tracking-tight uppercase">KONTRAKIN</span>
          </div>
          <div className="flex flex-wrap justify-center gap-6 mb-4 md:mb-0">
            <a className="text-[#494454] font-sans font-medium text-[14px] hover:text-[#6b38d4] hover:underline transition-all" href="#">Privacy Policy</a>
            <a className="text-[#494454] font-sans font-medium text-[14px] hover:text-[#6b38d4] hover:underline transition-all" href="#">Terms of Service</a>
            <a className="text-[#494454] font-sans font-medium text-[14px] hover:text-[#6b38d4] hover:underline transition-all" href="#">Contact</a>
          </div>
          <div>
            <p className="text-[#494454] font-sans text-[14px]">© 2024 Kontrakin.</p>
          </div>
        </footer>
      </div>
    </>
  );
}
