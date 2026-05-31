import { Dispatch, SetStateAction, useState } from 'react';
import { useAuth } from '@/lib/auth-context';

interface TopNavBarProps {
  setStep: Dispatch<SetStateAction<number>>;
  active?: string;
}

export default function TopNavBar({ setStep, active }: TopNavBarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isDemoMode } = useAuth();

  const navItems = [
    { label: 'Home', step: 9 },
    { label: 'Cari', step: 11 },
    { label: 'Kontrakan', step: 16 },
    { label: 'Favorit', step: 21 },
    { label: 'Detail', step: 19 },
    { label: 'Pembayaran', step: 18 },
    { label: 'Tiket', step: 22 },
    { label: 'Chat', step: 20 }
  ];

  return (
    <header className="sticky top-0 z-50 w-full flex flex-col">
    <nav className="bg-white w-full border-b-[3px] border-[#1a1c1c] relative z-50 shadow-[0_4px_0_0_#1a1c1c]">
      <div className="flex justify-between items-center px-4 md:px-6 py-4 max-w-[1440px] mx-auto">
        
        <div className="flex items-center gap-3">
          <button 
            className="lg:hidden p-2 bg-[#fcdf46] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all cursor-pointer flex items-center justify-center"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        {/* Logo */}
        <div className="flex items-center gap-4">
          <div 
            className="font-display text-[20px] md:text-[24px] font-black bg-[#6b38d4] text-white px-3 md:px-4 py-1 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] cursor-pointer uppercase tracking-tighter hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all -rotate-2"
            onClick={() => setStep(9)}
          >
            KONTRAKIN
          </div>
          {isDemoMode && (
            <div className="hidden md:flex font-sans text-[12px] font-bold bg-[#ba1a1a] text-white px-2 py-1 border-[2px] border-[#1a1c1c] rotate-3 shadow-[2px_2px_0_0_#1a1c1c]">
              DEMO MODE
            </div>
          )}
        </div>
        </div>
        
        {/* Nav Links - Desktop */}
        <div className="hidden lg:flex gap-1 xl:gap-2 items-center">
          {navItems.map((item) => (
            <button 
              key={item.label}
              onClick={() => setStep(item.step)} 
              className={`font-sans font-bold text-[12px] xl:text-[14px] px-3 xl:px-4 py-2 border-[3px] border-transparent hover:border-[#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] transition-all cursor-pointer uppercase tracking-wide
                ${active === item.label ? 'bg-[#fcdf46] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c]' : 'bg-transparent text-[#1a1c1c] hover:bg-[#fcdf46]'}
              `}
            >
              {item.label}
            </button>
          ))}
        </div>
        
        {/* Profile & Notifications */}
        <div className="flex items-center gap-3 md:gap-4">
          <button onClick={() => setStep(17)} className="w-10 h-10 md:w-11 md:h-11 bg-[#fcdf46] border-[3px] border-[#1a1c1c] flex items-center justify-center cursor-pointer hover:bg-[#ffe24c] transition-colors shadow-[4px_4px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none p-0 relative">
            <span className="material-symbols-outlined text-[#1a1c1c] font-bold">notifications</span>
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#ba1a1a] rounded-full border-2 border-[#1a1c1c]"></span>
          </button>
          <button onClick={() => setStep(10)} className="w-10 h-10 md:w-11 md:h-11 bg-[#6dfe9c] border-[3px] border-[#1a1c1c] overflow-hidden flex items-center justify-center cursor-pointer hover:bg-[#4de082] transition-colors shadow-[4px_4px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none p-0">
            <span className="material-symbols-outlined text-[#1a1c1c] font-bold">person</span>
          </button>
        </div>
      </div>
    </nav>

    {/* Mobile Menu Backdrop */}
    <div 
      className={`lg:hidden fixed inset-0 bg-black/60 z-[60] transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} 
      onClick={() => setIsMobileMenuOpen(false)}
    ></div>

    {/* Mobile Menu Drawer */}
    <div 
      className={`lg:hidden fixed top-0 left-0 h-screen w-[80%] max-w-[320px] bg-[#fcdf46] border-r-[4px] border-[#1a1c1c] shadow-[8px_0_0_0_#1a1c1c] z-[70] flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.175,0.885,0.32,1.1)] ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
    >
        <div className="p-6 border-b-[4px] border-[#1a1c1c] flex items-center justify-between">
          <span className="font-display font-black text-[24px] tracking-tighter uppercase text-[#1a1c1c] italic">KONTRAKIN</span>
          <button 
            className="p-1 bg-[#ffdad6] border-[3px] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] transition-all cursor-pointer flex items-center justify-center"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>
        <div className="flex flex-col p-6 gap-4 overflow-y-auto flex-grow">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                setStep(item.step);
                setIsMobileMenuOpen(false);
              }}
              className={`font-sans font-bold text-[16px] text-left cursor-pointer transition-all duration-300 flex items-center gap-4 px-4 py-3 border-[3px] shadow-[4px_4px_0_0_#1a1c1c] active:shadow-[0_0_0_0_#1a1c1c] active:translate-y-1 ${
                active === item.label
                  ? 'bg-[#6b38d4] text-white border-[#1a1c1c]'
                  : 'bg-white text-[#1a1c1c] border-[#1a1c1c] hover:bg-[#e9ddff]'
              }`}
            >
              <span className="text-[18px]">{item.label}</span>
            </button>
          ))}
        </div>
    </div>
    </header>
  );
}
