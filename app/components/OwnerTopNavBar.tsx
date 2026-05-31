import { Dispatch, SetStateAction, useState } from 'react';
import { useAuth } from '@/lib/auth-context';

export default function OwnerTopNavBar({ setStep, active }: { setStep: Dispatch<SetStateAction<number>>, active: string }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { logout, userProfile, isDemoMode } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      setStep(4);
    } catch {
      // Error handled by AuthContext
    }
  };

  const navItems = [
    { label: 'Home', step: 24, icon: 'home' },
    { label: 'Dashboard', step: 25, icon: 'monitoring' },
    { label: 'Properti', step: 26, icon: 'apartment' },
    { label: 'Penyewa', step: 29, icon: 'groups' },
    { label: 'Tiket', step: 30, icon: 'build' },
    { label: 'Chat', step: 20, icon: 'forum' },
  ];

  return (
    <>
      <style>
        {`
          @keyframes nav-float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-4px) rotate(1deg); }
          }
          .hover-nav-float:hover {
            animation: nav-float 1.5s ease-in-out infinite;
          }
          @keyframes nav-wiggle {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(-5deg); }
            75% { transform: rotate(5deg); }
          }
          .hover-nav-wiggle:hover {
            animation: nav-wiggle 1s ease-in-out infinite;
          }
          @keyframes ring-bell {
            0%, 100% { transform: rotate(0deg); }
            20% { transform: rotate(15deg); }
            40% { transform: rotate(-10deg); }
            60% { transform: rotate(5deg); }
            80% { transform: rotate(-5deg); }
          }
          .hover-ring-bell:hover span:first-child {
            animation: ring-bell 0.8s ease-in-out infinite;
          }
        `}
      </style>
      <header className="sticky top-0 z-50 w-full flex flex-col">
      <nav className="w-full bg-white border-b-[4px] border-[#1a1c1c] shadow-[0_4px_0_0_#1a1c1c] flex items-center justify-between px-4 md:px-6 py-4 transition-all relative z-50">
      <div className="flex items-center gap-4 md:gap-8">
        <button 
          className="lg:hidden p-2 bg-[#fcdf46] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all cursor-pointer flex items-center justify-center"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setStep(24)}>
            <span className="font-display font-black text-[24px] tracking-tighter uppercase text-[#1a1c1c] italic group-hover:scale-105 group-hover:-rotate-2 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]">KONTRAKIN</span>
          </div>
          {isDemoMode && (
            <div className="hidden md:flex font-sans text-[12px] font-bold bg-[#ba1a1a] text-white px-2 py-1 border-[2px] border-[#1a1c1c] rotate-3 shadow-[2px_2px_0_0_#1a1c1c]">
              DEMO MODE
            </div>
          )}
        </div>
        
        <div className="hidden lg:flex items-center gap-1 md:gap-2">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setStep(item.step)}
              className={`font-sans font-bold text-[13px] xl:text-[14px] cursor-pointer transition-all duration-300 ease-out flex items-center gap-1 ${
                active === item.label || (active === 'Kelola Kontrakan' && item.label === 'Properti')
                  ? 'bg-[#6b38d4] text-white px-4 py-2 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] -translate-y-[2px]'
                  : 'text-[#494454] hover:text-[#1a1c1c] hover:bg-[#fcdf46] px-3 py-2 border-[3px] border-transparent hover:border-[#1a1c1c] hover:shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-[2px]'
              }`}
            >
              <span className="material-symbols-outlined text-[16px] xl:text-[18px]">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 xl:gap-4">
        <button onClick={() => setStep(27)} className="hidden xl:flex items-center gap-2 bg-[#6b38d4] text-white px-4 py-2 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] hover:bg-[#5516be] transition-all cursor-pointer font-sans font-bold text-[14px]">
          <span className="material-symbols-outlined text-[18px]">add</span>
          Add Property
        </button>

        <div className="flex items-center gap-2">
          <button className="relative p-2 rounded-full transition-transform hover:-translate-y-1 hover:bg-[#e9ddff] border-[3px] border-transparent hover:border-[#1a1c1c] hover:shadow-[4px_4px_0_0_#1a1c1c] hover-ring-bell cursor-pointer">
            <span className="material-symbols-outlined text-[24px] text-[#1a1c1c] transition-transform">notifications</span>
            <span className="absolute top-0 right-0 w-3 h-3 bg-[#ba1a1a] border-[2px] border-[#1a1c1c] rounded-full animate-bounce"></span>
          </button>
          
          <button className="relative p-2 rounded-full transition-all hover:-translate-y-1 hover:bg-[#e2e2e2] border-[3px] border-transparent hover:border-[#1a1c1c] hover:shadow-[4px_4px_0_0_#1a1c1c] cursor-pointer hover:rotate-90">
            <span className="material-symbols-outlined text-[24px] text-[#1a1c1c] transition-transform">settings</span>
          </button>
          
          <button onClick={handleLogout} className="relative p-2 rounded-full transition-all hover:-translate-y-1 hover:bg-[#ffdad6] border-[3px] border-transparent hover:border-[#ba1a1a] hover:shadow-[4px_4px_0_0_#ba1a1a] cursor-pointer text-[#ba1a1a]" title="Keluar">
            <span className="material-symbols-outlined text-[24px] transition-transform">logout</span>
          </button>
        </div>

        <div className="flex items-center gap-3 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] px-3 py-1 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all cursor-pointer">
          <div className="w-8 h-8 bg-[#e9ddff] border-[2px] border-[#1a1c1c] rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined text-[16px] text-[#5516be]">person</span>
          </div>
          <div className="flex flex-col hidden sm:flex">
            <span className="font-sans font-bold text-[14px] leading-tight text-[#1a1c1c]">{userProfile?.displayName || 'Bapak Andi'}</span>
            <span className="font-sans font-bold text-[10px] text-[#494454] capitalize">{userProfile?.role || 'Admin'}</span>
          </div>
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
                  active === item.label || (active === 'Kelola Kontrakan' && item.label === 'Properti')
                    ? 'bg-[#6b38d4] text-white border-[#1a1c1c]'
                    : 'bg-white text-[#1a1c1c] border-[#1a1c1c] hover:bg-[#e9ddff]'
                }`}
              >
                <span className="material-symbols-outlined text-[24px]">{item.icon}</span>
                <span className="text-[18px]">{item.label}</span>
              </button>
            ))}
          </div>
          <div className="p-6 border-t-[4px] border-[#1a1c1c]">
            <button 
              onClick={() => { setStep(27); setIsMobileMenuOpen(false); }} 
              className="w-full flex items-center justify-center gap-3 bg-[#1a1c1c] text-white px-4 py-3 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] active:shadow-none active:translate-y-1 transition-all cursor-pointer font-sans font-bold text-[16px]"
            >
              <span className="material-symbols-outlined text-[20px]">add</span>
              Add Property
            </button>
          </div>
      </div>
    </header>
    </>
  );
}
