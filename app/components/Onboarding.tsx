import { Dispatch, SetStateAction } from 'react';
import Link from 'next/link';

export default function Onboarding({ step, setStep, handleNext }: { step: number, setStep: Dispatch<SetStateAction<number>>, handleNext: () => void }) {
  return (
    <div className="w-full bg-[#f9f9f9]">
      
      {/* =========================================
          MOBILE VIEW (Card Based)
          ========================================= */}
      <div className="flex flex-col md:hidden w-full h-[100dvh] overflow-hidden">
        {step === 2 ? (
          /* Step 2 Specific Neobrutalism Layout */
          <div className="flex flex-col w-full h-full bg-[#8455ef] neo-grid-bg text-[#1a1c1c] relative overflow-y-auto">
            {/* Top Bar */}
            <div className="flex justify-between items-center w-full px-6 pt-6 pb-2 z-20 relative">
              {/* Back Button (left) */}
              <div className="relative">
                <div className="absolute top-1 left-1 w-10 h-10 bg-[#6dfe9c] border-[3px] border-black z-0"></div>
                <button 
                  onClick={() => setStep(1)}
                  className="relative z-10 w-10 h-10 bg-white border-[3px] border-black flex items-center justify-center neo-shadow-sm active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
                >
                  <span className="material-symbols-outlined text-[24px] font-bold">arrow_back</span>
                </button>
              </div>

              {/* Skip Button (right) */}
              <div className="relative mt-2">
                <div className="absolute -top-3 -left-3 w-4 h-4 bg-[#ba1a1a] rounded-full border-[2px] border-black z-20"></div>
                <div className="absolute -top-[14px] right-[8px] w-0 h-0 border-l-[12px] border-r-[12px] border-b-[16px] border-l-transparent border-r-transparent border-b-black z-0"></div>
                <div className="absolute -top-[10px] right-[11px] w-0 h-0 border-l-[9px] border-r-[9px] border-b-[12px] border-l-transparent border-r-transparent border-b-[#fcdf46] z-10"></div>
                <Link href="/home" className="relative z-10 block bg-[#fcdf46] border-[3px] border-black px-6 py-1.5 font-bold text-[14px] neo-shadow-sm uppercase active:translate-x-1 active:translate-y-1 active:shadow-none transition-all">
                  Skip
                </Link>
              </div>
            </div>
            
            {/* Image Section */}
            <div className="w-full px-8 mt-2 mb-6 flex-grow flex items-center justify-center relative min-h-0">
              <div className="relative w-full aspect-square max-w-[240px] bg-white border-[3px] border-black rounded-xl neo-shadow p-4">
                {/* Decorative floating icons */}
                <div className="absolute -top-6 -left-6 animate-float z-20">
                  <div className="bg-[#6dfe9c] p-2 border-[3px] border-black neo-shadow-sm rounded-md"><span className="material-symbols-outlined text-black font-bold">check_circle</span></div>
                </div>
                <div className="absolute top-1/2 -left-8 animate-float z-20" style={{ animationDelay: '-2s' }}>
                  <div className="bg-white p-2 border-[3px] border-black neo-shadow-sm rounded-md"><span className="material-symbols-outlined text-[#8B5CF6] font-bold">bolt</span></div>
                </div>
                <div className="absolute -bottom-6 -right-6 animate-float z-20" style={{ animationDelay: '-4s' }}>
                  <div className="bg-[#fcdf46] p-3 border-[3px] border-black neo-shadow-sm rounded-md"><span className="material-symbols-outlined text-black font-bold">payments</span></div>
                </div>
                
                <img alt="Onboarding 2" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjjJcIyuWR5_pJ5AbjGqiokXYDmJ5bm9cT5Nta0AhJyJrUDUZBBaTwG7OhxpwikXkZazIlHaC5fzaRNRecil61RznotUxkOlOx-nOycNV_miKiov-sbluKSDyog6LHFajPX4j97kDUuWkitVaDb3fQWf4W3If2_R66OvAjMMmXJpQNDDn_VkoBw6HEmALCJAKXV8eXbDUwVW7iPICXDEwXCxq_lTNSh6MH9_swjanlNImPpprnK8T6Y4Of7s13RyTE8cbKWAexGV8X" className="w-full h-full object-contain relative z-10" />
              </div>
            </div>

            {/* Bottom Sheet */}
            <div className="bg-white w-full rounded-t-[32px] border-t-[3px] border-black px-6 pt-8 pb-6 flex flex-col items-center relative z-20 mt-auto flex-shrink-0">
              {/* Added a subtle internal shadow to feel like a neo-brutalist panel popping up */}
              <div className="absolute top-0 left-0 w-full h-[6px] bg-[#1a1c1c] opacity-10 rounded-t-[32px]"></div>
              
              <h1 className="font-display text-[22px] font-bold mb-3 text-center text-[#1a1c1c]">
                <span className="block">Bayar Sewa</span>
                <span className="bg-[#fcdf46] px-3 pb-1 border-[3px] border-black border-b-[6px] inline-block mt-1">Tanpa Ribet</span>
              </h1>
              <p className="font-sans text-[14px] text-center text-[#494454] leading-relaxed mb-6 mt-1 px-2">
                Scan QRIS langsung dari aplikasi, bayar bulanan jadi lebih cepat dan tercatat otomatis.
              </p>
              
              {/* Pagination */}
              <div className="w-full flex justify-center mb-6">
                <div className="bg-white border-[3px] border-black rounded-full px-5 py-2.5 neo-shadow-sm flex items-center space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className={`h-3 rounded-full border-[2px] border-black transition-all duration-300 ${step === i ? 'w-8 bg-[#8B5CF6]' : 'w-3 bg-[#fcdf46]'}`}></div>
                  ))}
                </div>
              </div>

              {/* Button */}
              <button 
                onClick={handleNext}
                className="w-full bg-[#8B5CF6] border-[3px] border-black rounded-xl py-4 neo-shadow flex items-center justify-center gap-2 text-white active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
              >
                <span className="font-sans font-bold text-[16px] tracking-widest uppercase">
                  LANJUTKAN
                </span>
                <span className="material-symbols-outlined font-bold text-[24px]">arrow_forward</span>
              </button>
            </div>
          </div>
        ) : step === 3 ? (
          /* Step 3 Specific Neobrutalism Layout */
          <div className="flex flex-col w-full h-full bg-[#f9f9f9] text-[#1a1c1c] overflow-y-auto relative"
               style={{ backgroundImage: 'linear-gradient(#e2e2e2 1px, transparent 1px), linear-gradient(90deg, #e2e2e2 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
            
            {/* Decorative shapes behind everything */}
            <div className="absolute top-1/4 -left-4 w-16 h-24 animate-float z-0" style={{ animationDelay: '-1s' }}>
              <div className="w-full h-full bg-[#ff3366] border-[3px] border-black rounded-r-full"></div>
            </div>
            <div className="absolute top-1/2 -right-4 w-12 h-12 animate-float z-0" style={{ animationDelay: '-2s' }}>
              <div className="w-full h-full bg-[#6dfe9c] border-[3px] border-black rotate-45"></div>
            </div>
            <div className="absolute bottom-1/4 -right-4 w-20 h-24 animate-float z-0" style={{ animationDelay: '-3s' }}>
              <div className="w-full h-full bg-[#d0bcff] border-[3px] border-black rounded-l-full"></div>
            </div>

            {/* Top Bar */}
            <div className="flex justify-between items-center w-full px-6 pt-6 pb-2 z-20 relative">
              {/* Back Button */}
              <div className="relative">
                <div className="absolute top-1 left-1 w-10 h-10 bg-[#ff3366] border-[3px] border-black z-0"></div>
                <button 
                  onClick={() => setStep(2)}
                  className="relative z-10 w-10 h-10 bg-white border-[3px] border-black flex items-center justify-center neo-shadow-sm active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
                >
                  <span className="material-symbols-outlined text-[24px] font-bold">arrow_back</span>
                </button>
              </div>
              
              {/* Skip Button */}
              <Link href="/home" className="bg-[#fcdf46] border-[3px] border-black px-6 py-2 font-bold text-[14px] rounded-full neo-shadow-sm uppercase active:translate-x-1 active:translate-y-1 active:shadow-none transition-all">
                Skip
              </Link>
            </div>
            
            {/* Main Content Area */}
            <div className="w-full px-6 flex-grow flex flex-col justify-center relative z-10 mt-2 mb-2 min-h-0">
              {/* Big Card */}
              <div className="w-full bg-white border-[4px] border-black rounded-3xl neo-shadow relative p-6 pt-8 pb-8 flex flex-col items-center">
                {/* BARU Badge */}
                <div className="absolute -top-4 -right-2 bg-[#fcdf46] border-[3px] border-black px-5 py-1.5 font-bold text-[14px] uppercase transform rotate-3 neo-shadow-sm">
                  BARU!
                </div>
                
                {/* Image */}
                <div className="w-full aspect-square max-w-[220px] relative mb-6">
                   <img alt="Onboarding 3" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaqtKf5xe9TWwY3DavLkC3PBRGKy7AfbjhrtCETjTZNsYoHkOyNj67pl3IzHGAgZ5oG4LzErK_pyNXstA6RiNloSSTDIkoGwOoq7419X3AR8wPPcobL0issIJPeRdMGUsrhVYAgc4MljmxsokcaCTKfxPm9eL09Yxw4-xhZCJrN7MnZXPurRH_PjJxNT85KyB09G2uKtATV8Qb417sacupkAEeXknehC41qkd26kHSWqAC99NZFytPJRAqy3LkJKN2lzICYyTu40_4" className="w-full h-full object-contain" />
                </div>
                
                {/* Text */}
                <h1 className="font-display text-[22px] font-bold text-center text-[#1a1c1c] leading-[1.3] mb-4">
                  Keluhan & Properti<br/>
                  <span className="relative inline-block text-[#8B5CF6] mt-2">
                    <span className="relative z-10">Jadi Teratur</span>
                    <span className="absolute -bottom-1 left-0 w-full h-[6px] bg-[#fcdf46] z-0 rounded-full"></span>
                  </span>
                </h1>
                
                <p className="font-sans text-[14px] text-center text-[#494454] leading-relaxed px-2">
                  Pantau status perbaikan, kelola dokumen, dan komunikasi langsung dalam satu aplikasi.
                </p>
              </div>
            </div>

            {/* Pagination Container */}
            <div className="w-full flex justify-center mt-2 mb-6 z-20 relative flex-shrink-0">
              <div className="bg-white border-[3px] border-black rounded-full px-5 py-2.5 neo-shadow-sm flex items-center space-x-3">
                <div className="w-2.5 h-2.5 rounded-full bg-[#dadada]"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#dadada]"></div>
                <div className="w-8 h-3 rounded-full bg-[#ff3366] border-[2px] border-black"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#dadada]"></div>
              </div>
            </div>

            {/* Action Button */}
            <div className="w-full px-6 mb-6 z-20 relative flex-shrink-0">
              <button 
                onClick={handleNext}
                className="w-full bg-[#8B5CF6] border-[3px] border-black rounded-xl py-4 neo-shadow flex items-center justify-center gap-2 text-white active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
              >
                <span className="font-sans font-bold text-[16px] tracking-widest uppercase">
                  Mulai Sekarang
                </span>
                <span className="material-symbols-outlined font-bold text-[24px]">arrow_forward</span>
              </button>
            </div>
          </div>
        ) : (
          /* Step 1 Specific Neobrutalism Layout */
          <div className="flex flex-col w-full h-full bg-[#f9f9f9] text-[#1a1c1c] pb-8 overflow-y-auto">
            {/* Top Bar */}
            <div className="flex justify-end items-center w-full px-6 pt-6 pb-2">
              
              {/* Skip Button (right) */}
              <div className="relative mt-2">
                <div className="absolute -top-3 -left-3 w-4 h-4 bg-[#ba1a1a] rounded-full border-[2px] border-black z-20"></div>
                <div className="absolute -top-[14px] right-[8px] w-0 h-0 border-l-[12px] border-r-[12px] border-b-[16px] border-l-transparent border-r-transparent border-b-black z-0"></div>
                <div className="absolute -top-[10px] right-[11px] w-0 h-0 border-l-[9px] border-r-[9px] border-b-[12px] border-l-transparent border-r-transparent border-b-[#fcdf46] z-10"></div>
                
                <Link href="/home" className="relative z-10 block bg-[#fcdf46] border-[3px] border-black px-6 py-1.5 font-bold text-[14px] neo-shadow-sm uppercase active:translate-x-1 active:translate-y-1 active:shadow-none transition-all">
                  Skip
                </Link>
              </div>
            </div>

            {/* Image Card */}
            <div className="w-full px-6 mt-4 flex-grow flex items-center justify-center">
              <div className="relative w-full aspect-[4/3] border-[3px] border-black rounded-xl neo-shadow p-4 overflow-hidden bg-[#fcdf46] neo-grid-bg transition-colors duration-500">
                
                {/* Decorative Shapes inside card */}
                <div className="absolute top-4 left-4 w-12 h-16 animate-float">
                  <div className="w-full h-full bg-[#6dfe9c] border-[3px] border-black rounded-sm"></div>
                </div>
                <div className="absolute bottom-4 right-4 w-16 h-16 animate-float" style={{ animationDelay: '-2s' }}>
                  <div className="w-full h-full bg-white border-[3px] border-black rotate-45"></div>
                </div>
                <div className="absolute bottom-8 right-2 w-10 h-16 animate-float" style={{ animationDelay: '-4s' }}>
                  <div className="w-full h-full bg-[#8B5CF6] border-[3px] border-black"></div>
                </div>

                <div className="relative z-10 w-[85%] mx-auto mt-2 aspect-square bg-white border-[3px] border-black neo-shadow-sm p-4 flex items-center justify-center">
                  <img alt="Onboarding 1" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3ZCSNNaCBOAQakroumUmYd5_spQv5Dvko0Vs5i5IfE5tnACWVWvRaBQrkFFaI0MASJ8TWz0jD26vqEXopgugWKYvgHPMhyUc_Bxrsvw-hag5irwyfuarQglnnlDBoICQNc_KjVMTK1b5K3IBClHplm94YWFOU9QmrB3TmBhDq2FlFau0L31H_4FWXF0xtXkAIGR336-f7z_iD8ybe3Onb3-9vCyxpcL0dpfOsoWo0jTCGDs-jepZPYlYspA3zdPcqhmKHuZFAMvhj" className="w-full h-full object-contain" />
                </div>
              </div>
            </div>

            {/* Text Card */}
            <div className="w-full px-6 mt-6 flex-shrink-0">
              <div className="bg-white border-[3px] border-black rounded-xl neo-shadow p-6 text-center">
                <h1 className="font-display text-[24px] font-bold leading-[32px] mb-3 text-[#1a1c1c]">
                  Cari Kos & Kontrakan Lebih Mudah
                </h1>
                <p className="font-sans text-[14px] leading-relaxed text-[#494454]">
                  Temukan hunian yang tepat dengan cepat, aman, dan tanpa biaya tersembunyi.
                </p>
              </div>
            </div>

            {/* Pagination Container */}
            <div className="w-full flex justify-center mt-6 flex-shrink-0">
              <div className="bg-white border-[3px] border-black rounded-full px-5 py-2.5 neo-shadow-sm flex items-center space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className={`h-3 rounded-full transition-all duration-300 ${i === 1 ? 'w-8 bg-[#8B5CF6] border-[2px] border-black' : 'w-2.5 bg-[#dadada]'}`}></div>
                ))}
              </div>
            </div>

            {/* Action Button */}
            <div className="w-full px-6 mt-6 mb-6 flex-shrink-0">
              <button 
                onClick={handleNext}
                className="w-full bg-[#8B5CF6] border-[3px] border-black rounded-xl py-4 neo-shadow flex items-center justify-center gap-2 text-white active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
              >
                <span className="font-sans font-bold text-[16px] tracking-widest uppercase">
                  Lanjutkan
                </span>
                <span className="material-symbols-outlined font-bold text-[24px]">arrow_forward</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* =========================================
          DESKTOP VIEW (Split Screen)
          ========================================= */}
      <main className={`hidden md:flex flex-row h-[100dvh] w-full text-[#1a1c1c] overflow-hidden transition-colors duration-500 bg-[#f9f9f9]`}>
        {/* Left Side: Visuals */}
        <section className={`flex relative w-1/2 shrink-0 items-center justify-center overflow-hidden border-r-[3px] border-black transition-colors duration-500 ${step === 1 || step === 3 ? 'bg-[#fcdf46]' : 'bg-[#8455ef]'}`}>
          
          {/* Desktop Grid Pattern */}
          <div className="absolute inset-0 neo-grid-bg"></div>

          {/* Decorative Shapes */}
          {step === 1 && (
            <>
              <div className="absolute top-8 left-8 w-32 h-32 animate-float">
                <div className="w-full h-full bg-[#8B5CF6] border-[3px] border-black neo-shadow -rotate-12 opacity-90"></div>
              </div>
              <div className="absolute bottom-4 right-8 w-48 h-48 animate-float" style={{ animationDelay: '-2s' }}>
                <div className="w-full h-full bg-[#6dfe9c] border-[3px] border-black neo-shadow rotate-12 opacity-90 rounded-full"></div>
              </div>
              <div className="absolute top-1/4 right-1/4 w-24 h-24 animate-float" style={{ animationDelay: '-4s' }}>
                <div className="w-full h-full bg-[#ba1a1a] border-[3px] border-black neo-shadow -rotate-3 opacity-70"></div>
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <div className="absolute top-[10%] left-[10%] w-32 h-32 animate-float">
                <div className="w-full h-full bg-[#fcdf46] border-[3px] border-black neo-shadow"></div>
              </div>
              <div className="absolute bottom-[10%] right-[10%] w-48 h-48 animate-float" style={{ animationDelay: '-2s' }}>
                <div className="w-full h-full bg-[#6dfe9c] border-[3px] border-black rounded-full neo-shadow"></div>
              </div>
              <div className="absolute top-[50%] left-[5%] w-24 h-24 animate-float" style={{ animationDelay: '-4s' }}>
                <div className="w-full h-full bg-[#6b38d4] border-[3px] border-black neo-shadow rotate-[15deg]"></div>
              </div>
            </>
          )}
          {step === 3 && (
            <>
              <div className="absolute top-[-20px] left-[-20px] w-64 h-64 animate-float">
                <div className="w-full h-full bg-[#6dfe9c] border-[3px] border-black rounded-full -rotate-12 opacity-90"></div>
              </div>
              <div className="absolute bottom-[5%] right-[-10px] w-48 h-48 animate-float" style={{ animationDelay: '-2s' }}>
                <div className="w-full h-full bg-[#e9ddff] border-[3px] border-black rotate-45 opacity-90"></div>
              </div>
              <div className="absolute top-[20%] right-[10%] w-32 h-32 animate-float" style={{ animationDelay: '-4s' }}>
                <div className="w-full h-full bg-[#ffdad6] border-[3px] border-black rounded-lg -rotate-6 opacity-90"></div>
              </div>
            </>
          )}
          
          <div className="relative z-10 w-full flex items-center justify-center px-6">
            <div className="bg-white border-[3px] border-black neo-shadow p-6 rotate-2 transition-all duration-500 w-[400px] shrink-0">
              {step === 1 && (
                <div className="relative w-full aspect-square">
                  <img alt="Onboarding 1" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3ZCSNNaCBOAQakroumUmYd5_spQv5Dvko0Vs5i5IfE5tnACWVWvRaBQrkFFaI0MASJ8TWz0jD26vqEXopgugWKYvgHPMhyUc_Bxrsvw-hag5irwyfuarQglnnlDBoICQNc_KjVMTK1b5K3IBClHplm94YWFOU9QmrB3TmBhDq2FlFau0L31H_4FWXF0xtXkAIGR336-f7z_iD8ybe3Onb3-9vCyxpcL0dpfOsoWo0jTCGDs-jepZPYlYspA3zdPcqhmKHuZFAMvhj" className="w-full h-full object-contain" />
                </div>
              )}
              {step === 2 && (
                <div className="relative w-full aspect-square">
                  <img alt="Onboarding 2" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjjJcIyuWR5_pJ5AbjGqiokXYDmJ5bm9cT5Nta0AhJyJrUDUZBBaTwG7OhxpwikXkZazIlHaC5fzaRNRecil61RznotUxkOlOx-nOycNV_miKiov-sbluKSDyog6LHFajPX4j97kDUuWkitVaDb3fQWf4W3If2_R66OvAjMMmXJpQNDDn_VkoBw6HEmALCJAKXV8eXbDUwVW7iPICXDEwXCxq_lTNSh6MH9_swjanlNImPpprnK8T6Y4Of7s13RyTE8cbKWAexGV8X" className="w-full h-full object-contain" />
                </div>
              )}
              {step === 3 && (
                <div className="relative w-full aspect-square">
                  <img alt="Onboarding 3" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaqtKf5xe9TWwY3DavLkC3PBRGKy7AfbjhrtCETjTZNsYoHkOyNj67pl3IzHGAgZ5oG4LzErK_pyNXstA6RiNloSSTDIkoGwOoq7419X3AR8wPPcobL0issIJPeRdMGUsrhVYAgc4MljmxsokcaCTKfxPm9eL09Yxw4-xhZCJrN7MnZXPurRH_PjJxNT85KyB09G2uKtATV8Qb417sacupkAEeXknehC41qkd26kHSWqAC99NZFytPJRAqy3LkJKN2lzICYyTu40_4" className="w-full h-full object-contain" />
                </div>
              )}
            </div>
          </div>
          
          <div className="absolute top-8 left-8 bg-white border-[3px] border-black neo-shadow-sm px-6 py-2 -rotate-2 z-20">
            <span className={`font-display text-[24px] font-bold ${step === 1 ? 'text-[#8B5CF6]' : 'text-[#1a1c1c]'}`}>PropertiJuara</span>
          </div>
        </section>

        <section className="w-1/2 flex-grow bg-[#f9f9f9] flex flex-col relative px-16 py-10 overflow-y-auto">
          <div className="flex justify-end w-full mb-0">
            <Link href="/home" className="font-sans font-bold text-[14px] py-2 px-6 hover:bg-[#e2e2e2] transition-colors border-[3px] border-black bg-white neo-shadow-sm neo-button-interaction inline-block uppercase cursor-pointer">Skip</Link>
          </div>

          <div className="flex-grow flex flex-col max-w-xl mx-auto w-full py-16">
            
            <div className="text-left z-10 relative">
              <h1 className="font-display text-[48px] leading-[56px] font-bold mb-6 tracking-tight text-[#1a1c1c]">
                {step === 1 && <><span className="block">Cari Kos & Kontrakan</span><span className="bg-[#fcdf46] px-3 pb-1 border-[3px] border-black border-b-[6px] inline-block mt-2">Lebih Mudah</span></>}
                {step === 2 && <><span className="block">Bayar Sewa</span><span className="bg-[#fcdf46] px-3 pb-1 border-[3px] border-black border-b-[6px] inline-block mt-2">Tanpa Ribet</span></>}
                {step === 3 && <><span className="block">Keluhan & Properti</span><span className="bg-[#fcdf46] px-3 pb-1 border-[3px] border-black border-b-[6px] inline-block mt-2">Jadi Teratur</span></>}
              </h1>

              <p className="font-sans text-[18px] leading-[28px] text-[#494454]">
                {step === 1 && "Temukan hunian yang sesuai kebutuhanmu dengan pencarian, filter, foto, fasilitas, and detail properti yang lengkap."}
                {step === 2 && "Kelola pembayaran sewa, lihat riwayat transaksi, and dapatkan pengingat tagihan langsung di aplikasi."}
                {step === 3 && "Pantau status perbaikan, kelola dokumen, dan komunikasi langsung dalam satu aplikasi."}
              </p>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-start space-x-3 mt-10 mb-10 z-10 relative">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className={`transition-all duration-300 border-[3px] border-black h-4 ${step === i ? 'w-16 bg-[#8B5CF6]' : 'w-4 bg-white rounded-full'}`}></div>
              ))}
            </div>

            {/* Button Area */}
            <div className="flex items-center gap-4 mt-auto w-full relative z-10">
              <button 
                onClick={handleNext}
                className="px-10 py-5 neo-button-primary neo-button-interaction flex items-center justify-center gap-4 cursor-pointer z-10"
              >
                <span className="font-sans font-bold text-[20px] text-white tracking-widest uppercase">
                  {step === 3 ? "Mulai Sekarang" : "Lanjutkan"}
                </span>
                <span className="material-symbols-outlined text-white font-bold text-[24px]">arrow_forward</span>
              </button>
              <div className="text-[#494454] font-sans font-medium text-[16px]">Langkah {step} dari 4</div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
