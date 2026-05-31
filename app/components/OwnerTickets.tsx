import { Dispatch, SetStateAction } from 'react';
import OwnerTopNavBar from './OwnerTopNavBar';

export default function OwnerTickets({ setStep }: { setStep: Dispatch<SetStateAction<number>> }) {
  return (
    <>
      <style>
        {`
          @keyframes slide-up {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-slide-up {
            animation: slide-up 0.5s ease-out forwards;
          }
          .stagger-1 { animation-delay: 0.1s; }
          .stagger-2 { animation-delay: 0.2s; }
          
          @keyframes float-smooth {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
          }
          .hover-float:hover {
            animation: float-smooth 2s ease-in-out infinite;
          }
          @keyframes swing-illustration {
            0%, 100% { transform: rotate(2deg); }
            50% { transform: rotate(-2deg); }
          }
          .animate-swing {
            animation: swing-illustration 4s ease-in-out infinite;
          }
          
          .brutal-grid-bg {
            background-color: #f9f9f9;
            background-image: linear-gradient(#cbc3d7 2px, transparent 2px), linear-gradient(90deg, #cbc3d7 2px, transparent 2px);
            background-size: 40px 40px;
          }
          .brutal-dot-bg {
            background-color: #e9ddff;
            background-image: radial-gradient(#cbc3d7 2px, transparent 2px);
            background-size: 24px 24px;
          }
        `}
      </style>
      <div className="brutal-grid-bg text-[#1a1c1c] font-sans min-h-screen flex flex-col selection:bg-[#6b38d4] selection:text-white overflow-hidden">
        <OwnerTopNavBar setStep={setStep} active="Tiket" />

        <main className="max-w-[1440px] mx-auto px-4 md:px-6 py-8 w-full flex-grow space-y-8 relative z-10">
          
          {/* Banner */}
          <div className="brutal-dot-bg border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] p-6 md:p-10 relative overflow-hidden flex flex-col md:flex-row justify-between items-center opacity-0 animate-slide-up">
            <div className="md:w-1/2 relative z-10 space-y-6 mb-8 md:mb-0">
              <div className="space-y-2">
                <h1 className="font-display text-[32px] md:text-[48px] font-black tracking-tight text-[#1a1c1c]">
                  Tiket Keluhan
                </h1>
                <p className="font-sans text-[16px] md:text-[18px] text-[#494454] max-w-md leading-relaxed font-medium">
                  Pantau dan tangani semua keluhan penghuni kontrakan petakmu dengan cepat.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-[#8455ef] text-white px-6 py-3 border-[4px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:translate-y-1 hover:shadow-[0px_0px_0_0_#1a1c1c] hover:bg-[#6b38d4] transition-all cursor-pointer font-sans font-bold text-[16px] flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-[20px]">confirmation_number</span> Lihat Semua Tiket
                </button>
                <button className="bg-[#fcdf46] text-[#1a1c1c] px-6 py-3 border-[4px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:translate-y-1 hover:shadow-[0px_0px_0_0_#1a1c1c] hover:bg-[#e2c62d] transition-all cursor-pointer font-sans font-bold text-[16px] flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-[20px]">chat</span> Chat Penyewa
                </button>
              </div>
            </div>
            
            <div className="md:w-1/2 flex justify-end">
              <div className="w-56 md:w-72 bg-white border-[4px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] overflow-hidden animate-swing hover:scale-105 transition-transform duration-300 rounded-lg">
                <img 
                  src="/system_illustration.png" 
                  alt="Illustration" 
                  className="w-full h-auto object-cover"
                  onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=300&fit=crop" }}
                />
              </div>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 opacity-0 animate-slide-up stagger-1">
            
            {/* Stat 1: Semua Tiket */}
            <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] p-6 flex flex-col items-center justify-center text-center hover-float cursor-default">
              <div className="w-12 h-12 bg-white border-[3px] border-[#1a1c1c] rounded-xl flex items-center justify-center mb-4 shadow-[2px_2px_0_0_#1a1c1c]">
                <span className="material-symbols-outlined text-[24px] text-[#1a1c1c]">inbox</span>
              </div>
              <span className="font-display font-black text-[40px] text-[#1a1c1c] leading-none mb-2">18</span>
              <span className="font-sans font-bold text-[14px] text-[#1a1c1c]">Semua Tiket</span>
            </div>

            {/* Stat 2: Menunggu */}
            <div className="bg-[#fcdf46] border-[4px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] p-6 flex flex-col items-center justify-center text-center hover-float cursor-default">
              <div className="w-12 h-12 bg-white border-[3px] border-[#1a1c1c] rounded-xl flex items-center justify-center mb-4 shadow-[2px_2px_0_0_#1a1c1c]">
                <span className="material-symbols-outlined text-[24px] text-[#1a1c1c]">hourglass_empty</span>
              </div>
              <span className="font-display font-black text-[40px] text-[#1a1c1c] leading-none mb-2">5</span>
              <span className="font-sans font-bold text-[14px] text-[#1a1c1c]">Menunggu</span>
            </div>

            {/* Stat 3: Diproses */}
            <div className="bg-[#8455ef] border-[4px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] p-6 flex flex-col items-center justify-center text-center hover-float cursor-default">
              <div className="w-12 h-12 bg-white border-[3px] border-[#1a1c1c] rounded-xl flex items-center justify-center mb-4 shadow-[2px_2px_0_0_#1a1c1c]">
                <span className="material-symbols-outlined text-[24px] text-[#1a1c1c]">build</span>
              </div>
              <span className="font-display font-black text-[40px] text-white leading-none mb-2">4</span>
              <span className="font-sans font-bold text-[14px] text-white">Diproses</span>
            </div>

            {/* Stat 4: Selesai */}
            <div className="bg-[#6dfe9c] border-[4px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] p-6 flex flex-col items-center justify-center text-center hover-float cursor-default">
              <div className="w-12 h-12 bg-white border-[3px] border-[#1a1c1c] rounded-xl flex items-center justify-center mb-4 shadow-[2px_2px_0_0_#1a1c1c]">
                <span className="material-symbols-outlined text-[24px] text-[#1a1c1c]">check_circle</span>
              </div>
              <span className="font-display font-black text-[40px] text-[#1a1c1c] leading-none mb-2">8</span>
              <span className="font-sans font-bold text-[14px] text-[#1a1c1c]">Selesai</span>
            </div>

            {/* Stat 5: Ditolak */}
            <div className="bg-[#ffdad6] border-[4px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] p-6 flex flex-col items-center justify-center text-center hover-float cursor-default">
              <div className="w-12 h-12 bg-white border-[3px] border-[#1a1c1c] rounded-xl flex items-center justify-center mb-4 shadow-[2px_2px_0_0_#1a1c1c]">
                <span className="material-symbols-outlined text-[24px] text-[#ba1a1a]">cancel</span>
              </div>
              <span className="font-display font-black text-[40px] text-[#1a1c1c] leading-none mb-2">1</span>
              <span className="font-sans font-bold text-[14px] text-[#1a1c1c]">Ditolak</span>
            </div>

            {/* Stat 6: Urgensi Tinggi */}
            <div className="bg-[#ba1a1a] border-[4px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] p-6 flex flex-col items-center justify-center text-center hover-float cursor-default relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-12 h-12 bg-[#ffdad6] translate-x-6 -translate-y-6 rotate-45 group-hover:scale-150 transition-transform duration-500 opacity-20"></div>
              <div className="w-12 h-12 bg-white border-[3px] border-[#1a1c1c] rounded-xl flex items-center justify-center mb-4 shadow-[2px_2px_0_0_#1a1c1c] relative z-10 animate-pulse">
                <span className="material-symbols-outlined text-[24px] text-[#ba1a1a]">warning</span>
              </div>
              <span className="font-display font-black text-[40px] text-white leading-none mb-2 relative z-10">3</span>
              <span className="font-sans font-bold text-[14px] text-white relative z-10">Urgensi Tinggi</span>
            </div>

          </div>

        </main>

        {/* Footer */}
        <footer className="w-full py-12 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8 bg-[#fcdf46] border-t-[4px] border-[#1a1c1c] mt-16 relative z-10">
          <div className="space-y-2 text-center md:text-left">
            <span className="font-display text-[32px] font-black tracking-tighter uppercase text-[#1a1c1c] italic drop-shadow-[2px_2px_0_#ffffff] hover-gentle-swing inline-block">KONTRAKIN</span>
            <div className="font-sans text-[12px] font-bold text-[#211b00] tracking-wider uppercase">
              © 2024 Kontrakin Indonesia. Bold Living.
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-[#1a1c1c] font-sans font-bold text-[14px] uppercase tracking-wide">
            <a href="#" className="hover:text-[#6b38d4] hover:-translate-y-1 transition-all duration-300 inline-block">About</a>
            <a href="#" className="hover:text-[#6b38d4] hover:-translate-y-1 transition-all duration-300 inline-block">Help</a>
            <a href="#" className="hover:text-[#6b38d4] hover:-translate-y-1 transition-all duration-300 inline-block">Privacy</a>
            <a href="#" className="hover:text-[#6b38d4] hover:-translate-y-1 transition-all duration-300 inline-block">Contact</a>
          </div>
        </footer>
      </div>
    </>
  );
}
