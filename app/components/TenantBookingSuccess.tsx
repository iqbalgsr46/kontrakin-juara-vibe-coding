import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import TopNavBar from './TopNavBar';

export default function TenantBookingSuccess({ setStep }: { setStep: Dispatch<SetStateAction<number>> }) {
  const [confetti, setConfetti] = useState<{ id: number; color: string; left: string; duration: string; delay: string; size: string; }[]>([]);

  useEffect(() => {
    const colors = ['#6b38d4', '#fcdf46', '#006a34', '#ba1a1a', '#ffffff'];
    const newConfetti = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      color: colors[Math.floor(Math.random() * colors.length)],
      left: Math.random() * 100 + 'vw',
      duration: (Math.random() * 3 + 2) + 's',
      delay: Math.random() * 2 + 's',
      size: (Math.random() * 10 + 5) + 'px',
    }));
    setConfetti(newConfetti);
  }, []);

  return (
    <div className="bg-[#f9f9f9] text-[#1a1c1c] font-sans flex flex-col min-h-screen overflow-x-hidden selection:bg-[#fcdf46] selection:text-[#726200]">
      <style>{`
        @keyframes confetti {
            0% { transform: translateY(0) rotate(0); opacity: 1; }
            100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
        .confetti-piece {
            position: fixed;
            top: -20px;
            z-index: 50;
            border: 3px solid #1a1c1c;
        }
      `}</style>
      
      {confetti.map((c) => (
        <div
          key={c.id}
          className="confetti-piece"
          style={{
            backgroundColor: c.color,
            left: c.left,
            width: c.size,
            height: c.size,
            animation: `confetti ${c.duration} linear ${c.delay} forwards`
          }}
        />
      ))}

      <TopNavBar setStep={setStep} active="Cari" />

      <main className="flex-grow flex items-center justify-center p-4 md:p-6 md:p-16 relative z-10 w-full">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20 -z-10">
          <div className="absolute top-10 left-10 w-24 h-24 border-[3px] border-[#1a1c1c] bg-[#e9ddff] rotate-12"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 border-[3px] border-[#1a1c1c] bg-[#fcdf46] -rotate-12"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 border-[3px] border-[#1a1c1c] bg-[#008644] rotate-45"></div>
        </div>

        {/* Success Container */}
        <div className="w-full max-w-2xl bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 md:p-6 md:p-10 flex flex-col items-center text-center relative z-20">
          
          {/* Hero Illustration Area */}
          <div className="w-full aspect-video bg-[#e2e2e2] border-[3px] border-[#1a1c1c] mb-6 overflow-hidden relative group">
            <img 
              className="w-full h-full object-cover transition-all duration-500" 
              alt="Booking Success" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDd0YxFaTGTX8NMZ21GjUp11FnIFsI9yeFGmep2PTSaOwtMgwfnXmtc5A57i7YjAMG5Gzm2-Hoqn9CYGHOw2RDUnbsEarKV6CONKpYEZcmqlNL3rAQ9anBqxceZG56db649YZtk0bSULBnupkMGnDOcmWqSldM6ZPKPm3aWxofktqGIu2bCCcTLUloRrCcNy9ReoXldjZ56LqH4--5DCTKyxHEqkcIuRZUClk_MsokRGth3cu7HkUKHi6ZOmEliiXGyzxwIcM92NZaE"
            />
            {/* Floating Checkmark Badge */}
            <div className="absolute -bottom-6 -right-6 md:bottom-4 md:right-4 bg-[#006a34] border-[3px] border-[#1a1c1c] p-3 shadow-[4px_4px_0_0_#1a1c1c] flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-[32px] md:text-[48px] md:text-[64px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            </div>
          </div>

          {/* Title & Subtitle */}
          <div className="mb-10">
            <h1 className="font-display text-[24px] md:text-[32px] md:text-[40px] font-bold text-[#1a1c1c] uppercase tracking-tight mb-2">Booking Berhasil!</h1>
            <p className="font-sans text-[14px] md:text-[18px] text-[#494454] max-w-md mx-auto">
              Kontrakan petak pilihanmu berhasil dipesan. Saatnya memulai babak baru di hunian yang lebih nyaman.
            </p>
          </div>

          {/* Booking Summary Card */}
          <div className="w-full bg-[#fcdf46] border-[3px] border-[#1a1c1c] p-4 md:p-6 mb-10 text-left grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 shadow-[2px_2px_0_0_#1a1c1c]">
            <div className="space-y-1">
              <p className="font-sans font-bold text-[12px] uppercase text-[#726200]">Properti</p>
              <p className="font-display font-bold text-[16px] md:text-[20px] leading-tight text-[#1a1c1c]">Kontrakan Hijau Asri - Unit B1</p>
            </div>
            <div className="space-y-1">
              <p className="font-sans font-bold text-[12px] uppercase text-[#726200]">Periode Sewa</p>
              <p className="font-sans font-bold text-[14px] md:text-[16px] text-[#1a1c1c]">12 Bulan (Mulai 1 Jan 2025)</p>
            </div>
            <div className="space-y-1">
              <p className="font-sans font-bold text-[12px] uppercase text-[#726200]">Status Pembayaran</p>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#006a34]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                <p className="font-sans font-bold text-[14px] md:text-[16px] text-[#1a1c1c]">Pembayaran Berhasil</p>
              </div>
            </div>
            <div className="space-y-1">
              <p className="font-sans font-bold text-[12px] uppercase text-[#726200]">ID Transaksi</p>
              <p className="font-mono text-[14px] font-bold text-[#1a1c1c]">#KTK-99283-SUCCESS</p>
            </div>
          </div>

          {/* Action Buttons Stack */}
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4">
            <button 
              onClick={() => setStep(19)}
              className="bg-[#6b38d4] text-white border-[3px] border-[#1a1c1c] p-3 shadow-[4px_4px_0_0_#1a1c1c] font-sans font-bold text-[12px] uppercase transition-all hover:shadow-[2px_2px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px] md:text-[20px]">receipt_long</span>
              Lihat Detail
            </button>
            <button className="bg-white text-[#1a1c1c] border-[3px] border-[#1a1c1c] p-3 shadow-[4px_4px_0_0_#1a1c1c] font-sans font-bold text-[12px] uppercase transition-all hover:bg-[#e2e2e2] hover:shadow-[2px_2px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] flex items-center justify-center gap-2 cursor-pointer">
              <span className="material-symbols-outlined text-[16px] md:text-[20px]">chat</span>
              Chat Pemilik
            </button>
            <button 
              onClick={() => setStep(9)}
              className="bg-[#6d5e00] text-white border-[3px] border-[#1a1c1c] p-3 shadow-[4px_4px_0_0_#1a1c1c] font-sans font-bold text-[12px] uppercase transition-all hover:shadow-[2px_2px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px] md:text-[20px]">home</span>
              Kembali
            </button>
          </div>
        </div>
      </main>

      {/* Footer Segment */}
      <footer className="w-full py-6 md:py-10 px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 bg-[#fcdf46] border-t-[3px] border-[#1a1c1c] z-20">
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
          <span className="font-display text-[20px] md:text-[24px] font-black text-[#1a1c1c] uppercase italic">KONTRAKIN</span>
          <p className="font-sans text-[14px] text-[#726200] font-medium">© 2024 Kontrakin Indonesia. Bold Living.</p>
        </div>
        <div className="flex gap-4 md:gap-6">
          <a className="font-sans font-bold text-[14px] md:text-[16px] text-[#1a1c1c] hover:text-[#6b38d4] hover:underline underline-offset-4 decoration-2 transition-all cursor-pointer" href="#">About</a>
          <a className="font-sans font-bold text-[14px] md:text-[16px] text-[#1a1c1c] hover:text-[#6b38d4] hover:underline underline-offset-4 decoration-2 transition-all cursor-pointer" href="#">Help</a>
          <a className="font-sans font-bold text-[14px] md:text-[16px] text-[#1a1c1c] hover:text-[#6b38d4] hover:underline underline-offset-4 decoration-2 transition-all cursor-pointer" href="#">Privacy</a>
          <a className="font-sans font-bold text-[14px] md:text-[16px] text-[#1a1c1c] hover:text-[#6b38d4] hover:underline underline-offset-4 decoration-2 transition-all cursor-pointer" href="#">Contact</a>
        </div>
      </footer>
    </div>
  );
}
