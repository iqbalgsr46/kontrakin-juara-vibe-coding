import { Dispatch, SetStateAction, useState } from 'react';
import { useAuth } from '@/lib/auth-context';

export default function TenantLogin({ setStep }: { setStep: Dispatch<SetStateAction<number>> }) {
  const { loginWithEmail, loginWithGoogle, registerWithEmail, error, clearError, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    if (!email || !password) return;
    setIsSubmitting(true);
    try {
      await loginWithEmail(email, password, 'tenant');
      setStep(9);
    } catch {
      // Error is handled by AuthContext
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    clearError();
    setIsSubmitting(true);
    try {
      await loginWithGoogle('tenant');
      setStep(9);
    } catch {
      // Error is handled by AuthContext
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDemoLogin = async () => {
    clearError();
    setIsSubmitting(true);
    try {
      await loginWithEmail('tenant_demo@kontrakin.com', 'demo1234', 'tenant');
      setStep(9);
    } catch (err: any) {
      if (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential' || err.message === 'Profile not found') {
        try {
          await registerWithEmail('tenant_demo@kontrakin.com', 'demo1234', 'tenant', {
            displayName: 'Budi (Pencari Demo)',
            phone: '081234567891'
          });
          setStep(9);
        } catch (regErr) {
          console.error("Demo registration failed", regErr);
        }
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#f9f9f9] h-screen w-full flex flex-col md:flex-row font-sans text-[#1a1c1c] selection:bg-[#fcdf46] selection:text-[#1a1c1c] overflow-hidden">
      {/* LEFT SIDE: AUTH FORM */}
      <main className="w-full md:w-1/2 p-4 md:p-6 md:p-10 lg:p-16 relative z-10 h-full bg-[#f9f9f9] overflow-y-auto flex flex-col">
        
        {/* Main Auth Container */}
        <div className="w-full max-w-[420px] mx-auto flex flex-col my-auto py-8 lg:py-12">
          {/* Contextual Header */}
          <div className="mb-10">
            <button onClick={() => { clearError(); setStep(4); }} className="inline-flex items-center gap-1 font-sans font-semibold text-[14px] leading-[20px] text-[#494454] hover:text-[#6b38d4] mb-6 transition-colors w-fit cursor-pointer">
              <span className="material-symbols-outlined text-[14px] md:text-[18px]">arrow_back</span>
              Kembali pilih role
            </button>
            <br />
            <div className="inline-block px-3 py-1 bg-[#6dfe9c] border-[3px] border-[#1a1c1c] font-sans font-semibold text-[14px] leading-[20px] text-[#1a1c1c] uppercase tracking-wide mb-3 shadow-[2px_2px_0_0_#1a1c1c]">
              Pencari/Penghuni
            </div>
            <h1 className="font-display text-[20px] md:text-[24px] md:text-[32px] leading-[32px] md:leading-[40px] font-bold text-[#1a1c1c] mb-2">
              Masuk sebagai Pencari/Penghuni
            </h1>
            <p className="font-sans text-[14px] md:text-[16px] leading-[24px] text-[#494454]">
              Cari kontrakan petak, booking, bayar sewa, dan chat dengan pemilik dengan lebih mudah.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-[#ffdad6] border-[3px] border-[#ba1a1a] text-[#ba1a1a] font-sans text-[14px] font-semibold flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">error</span>
              {error}
            </div>
          )}

          {/* Login Form */}
          <form className="flex flex-col gap-4 w-full" onSubmit={handleSubmit}>
            {/* Email Input */}
            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="font-sans font-semibold text-[14px] leading-[20px] text-[#1a1c1c] uppercase tracking-tight">Email</label>
              <input 
                id="email" 
                type="email" 
                placeholder="nama@email.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isSubmitting}
                className="h-[48px] px-3 bg-[#f9f9f9] border-[3px] border-[#1a1c1c] font-sans text-[14px] md:text-[16px] leading-[24px] text-[#1a1c1c] focus:outline-none focus:border-[#6b38d4] focus:shadow-[4px_4px_0_0_#6b38d4] transition-shadow w-full disabled:opacity-50" 
              />
            </div>

            {/* Password Input */}
            <div className="flex flex-col gap-1">
              <label htmlFor="password" className="font-sans font-semibold text-[14px] leading-[20px] text-[#1a1c1c] uppercase tracking-tight">Password</label>
              <input 
                id="password" 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isSubmitting}
                className="h-[48px] px-3 bg-[#f9f9f9] border-[3px] border-[#1a1c1c] font-sans text-[14px] md:text-[16px] leading-[24px] text-[#1a1c1c] focus:outline-none focus:border-[#6b38d4] focus:shadow-[4px_4px_0_0_#6b38d4] transition-shadow w-full disabled:opacity-50" 
              />
            </div>

            {/* Form Helpers */}
            <div className="flex justify-between items-center mt-1 mb-6">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-5 h-5 border-[3px] border-[#1a1c1c] text-[#6b38d4] focus:ring-0 focus:ring-offset-0 bg-[#f9f9f9] checked:bg-[#6b38d4] cursor-pointer" />
                <span className="font-sans text-[14px] md:text-[16px] leading-[24px] text-[#1a1c1c] group-hover:text-[#6b38d4] transition-colors">Ingat saya</span>
              </label>
              <a href="#" className="font-sans font-semibold text-[14px] leading-[20px] text-[#6b38d4] hover:underline underline-offset-4">Lupa password?</a>
            </div>

            {/* Primary Action */}
            <button 
              type="submit" 
              disabled={isSubmitting || loading}
              className="w-full h-[56px] bg-[#6b38d4] text-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-display font-semibold text-[16px] md:text-[20px] leading-[32px] uppercase tracking-wide flex items-center justify-center gap-3 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-x-0 disabled:translate-y-0"
            >
              {isSubmitting ? (
                <>
                  <span className="material-symbols-outlined animate-spin text-[20px] md:text-[24px]">progress_activity</span>
                  Memproses...
                </>
              ) : (
                <>
                  Masuk
                  <span className="material-symbols-outlined font-bold text-[20px] md:text-[24px]">login</span>
                </>
              )}
            </button>

            {/* Divider */}
            <div className="flex items-center gap-4 my-2">
              <div className="h-[3px] bg-[#494454] flex-grow opacity-20"></div>
              <span className="font-sans font-semibold text-[14px] leading-[20px] text-[#494454] uppercase">Atau</span>
              <div className="h-[3px] bg-[#494454] flex-grow opacity-20"></div>
            </div>

            {/* Secondary Actions */}
            <button 
              type="button" 
              onClick={handleGoogleLogin}
              disabled={isSubmitting}
              className="w-full h-[48px] bg-[#f9f9f9] text-[#1a1c1c] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans font-semibold text-[14px] leading-[20px] flex items-center justify-center gap-2 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer disabled:opacity-50 mb-2"
            >
              <span className="material-symbols-outlined text-[16px] md:text-[20px]">account_circle</span>
              Masuk dengan Google
            </button>

            {/* DEMO BUTTON */}
            <button 
              type="button" 
              onClick={handleDemoLogin}
              disabled={isSubmitting}
              className="w-full h-[48px] bg-[#006a34] text-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans font-semibold text-[14px] leading-[20px] flex items-center justify-center gap-2 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-[20px]">play_circle</span>
              Gunakan Akun Demo (Penghuni)
            </button>
          </form>

          {/* Footer Link */}
          <div className="mt-10 pt-6 border-t-[3px] border-[#1a1c1c] border-opacity-10 text-center w-full">
            <p className="font-sans text-[14px] md:text-[16px] leading-[24px] text-[#494454]">
              Belum punya akun? <br className="md:hidden" />
              <button onClick={() => { clearError(); setStep(8); }} className="font-sans font-semibold text-[14px] leading-[20px] text-[#6b38d4] hover:underline underline-offset-4 ml-1 cursor-pointer">Daftar sebagai Pencari/Penghuni</button>
            </p>
          </div>
        </div>
      </main>

      {/* RIGHT SIDE: BRAND AREA & ILLUSTRATION */}
      <aside className="hidden md:flex w-1/2 h-screen bg-[#e9ddff] border-l-[3px] border-[#1a1c1c] flex-col relative overflow-hidden">
        <div className="absolute top-10 right-10 w-32 h-32 bg-[#fcdf46] rounded-xl border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] opacity-50 z-0 animate-float"></div>
        <div className="absolute bottom-20 left-10 w-24 h-24 bg-[#6dfe9c] rounded-none border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] opacity-50 z-0 transform rotate-12 animate-float" style={{ animationDelay: '1s' }}></div>

        <div className="relative z-10 flex flex-col h-full p-6 md:p-10 lg:p-16">
          <div className="flex items-center gap-3 mb-auto">
            <div className="w-10 h-10 bg-[#6b38d4] border-[3px] border-[#1a1c1c] flex items-center justify-center shadow-[4px_4px_0_0_#1a1c1c]">
              <span className="material-symbols-outlined text-white font-bold">home_work</span>
            </div>
            <span className="font-display text-[26px] md:text-[32px] leading-[32px] font-black text-[#1a1c1c] uppercase tracking-tighter">
              KONTRAKIN
            </span>
          </div>

          <div className="max-w-md mt-auto mb-10 text-left">
            <h2 className="font-display text-[32px] md:text-[48px] md:text-[56px] leading-[56px] md:leading-[64px] font-bold tracking-tight text-[#1a1c1c] mb-6">
              Temukan<br />Hunian<br />
              <span className="text-[#6b38d4] relative inline-block">
                Impianmu
                <svg className="absolute w-full h-4 -bottom-1 left-0 text-[#fcdf46]" preserveAspectRatio="none" viewBox="0 0 100 10">
                  <path d="M0 5 Q 50 10 100 0" fill="none" stroke="currentColor" strokeWidth="4"></path>
                </svg>
              </span>
            </h2>
          </div>

          <div className="mt-auto self-end max-w-lg w-full relative">
            <div className="absolute -top-6 -left-6 bg-[#f9f9f9] px-4 py-2 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] z-20 transform -rotate-6 hidden lg:flex items-center gap-2">
              <span className="material-symbols-outlined text-[#6d5e00] text-[20px] md:text-[24px]">location_on</span>
              <span className="font-sans font-bold text-[14px] md:text-[16px] leading-[20px]">120+ Tersedia</span>
            </div>
            
            <img 
              alt="Illustration of a tenant browsing kontrakan on a phone" 
              className="w-full aspect-square object-cover border-[3px] border-[#1a1c1c] bg-white shadow-[12px_12px_0_0_#1a1c1c]" 
              src="/tenant_image.jpg" 
            />
          </div>
        </div>
      </aside>
    </div>
  );
}
