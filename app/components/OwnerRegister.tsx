import { Dispatch, SetStateAction, useState } from 'react';
import { useAuth } from '@/lib/auth-context';

export default function OwnerRegister({ setStep }: { setStep: Dispatch<SetStateAction<number>> }) {
  const { registerWithEmail, error, clearError } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    nama: '', phone: '', email: '', toko: '', lokasi: '', password: '', confirmPassword: ''
  });
  const [localError, setLocalError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setLocalError(null);

    if (formData.password !== formData.confirmPassword) {
      setLocalError('Password dan konfirmasi password tidak cocok.');
      return;
    }
    if (formData.password.length < 6) {
      setLocalError('Password minimal 6 karakter.');
      return;
    }

    setIsSubmitting(true);
    try {
      await registerWithEmail(formData.email, formData.password, 'owner', {
        displayName: formData.nama,
        phone: formData.phone,
        storeName: formData.toko,
        storeLocation: formData.lokasi,
      });
      setStep(24); // Go to Owner Home
    } catch {
      // Error handled by AuthContext
    } finally {
      setIsSubmitting(false);
    }
  };

  const displayError = localError || error;

  return (
    <div className="bg-[#f9f9f9] h-screen w-full flex flex-col lg:flex-row font-sans text-[#1a1c1c] selection:bg-[#fcdf46] selection:text-[#1a1c1c] overflow-hidden">
      {/* Left Column: Brand & Illustration (Hidden on Mobile) */}
      <aside className="hidden lg:flex w-1/2 h-screen bg-[#4de082] relative overflow-hidden flex-col border-r-[3px] border-[#1a1c1c]">
        <div className="absolute top-1/4 right-20 w-16 h-16 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] rotate-12 z-0 flex items-center justify-center">
          <span className="material-symbols-outlined text-[#6b38d4] text-[32px]">home_work</span>
        </div>
        <div className="absolute bottom-1/3 left-10 w-32 h-32 bg-[#6b38d4] rounded-full border-[3px] border-[#1a1c1c] opacity-20 z-0"></div>
        <div className="absolute top-1/2 left-1/4 w-48 h-48 bg-[#fcdf46] border-[3px] border-[#1a1c1c] transform rotate-12 opacity-20 z-0"></div>
        <div className="absolute bottom-20 left-20 w-12 h-12 bg-[#6b38d4] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] -rotate-12 z-0 flex items-center justify-center">
          <span className="material-symbols-outlined text-white text-[24px]">vpn_key</span>
        </div>

        <div className="relative z-10 flex flex-col h-full p-10 lg:p-16">
          <div className="font-display text-[24px] leading-[32px] font-black text-[#1a1c1c] uppercase tracking-tighter mb-auto">
            KONTRAKIN
          </div>
          <div className="max-w-md mt-auto mb-10 text-left">
            <h1 className="font-display text-[48px] md:text-[56px] leading-[56px] md:leading-[64px] tracking-tight font-bold text-[#1a1c1c] mb-6">
              Mulai Bisnis<br />
              <span className="bg-[#fcdf46] px-4 py-1 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0px_0px_#1a1c1c] inline-block -rotate-2 mt-2">Kontrakanmu</span>
            </h1>
            <p className="font-sans text-[18px] leading-[28px] mt-4 font-medium text-[#1a1c1c]">
              Platform terbaik untuk mengelola properti dan menemukan penyewa dengan cepat.
            </p>
          </div>
          <div className="mt-auto self-end max-w-lg w-full relative">
            <img 
              alt="Owner illustration" 
              className="w-[80%] ml-auto max-w-[450px] object-contain object-bottom drop-shadow-[8px_8px_0px_#1a1c1c] relative z-20 filter brightness-110 contrast-125 sepia-[.2] hue-rotate-[180deg] saturate-150" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2bO-KN1Vc6Ya8UI5Hw-KkOIE1r5mur7ARKlTEChW5nvN8e6iK4oRlXFWCFa_KbG0zP0_3uG-O_wnVeMyvwy0neo-F9QVFLuT1vvygprjmyFrA-UrbUdLh3agkDxIvhD81gTiV4xjG0caTvk4qi4URlcU59OnH7m0Hj9R0T7kBytHOWLSZfSlyWyHUf3j_3q6878xBGhtk4FojbZmk22Eq_pjwDLxIVQLcX8e5SKd6kfsOzslFRHLOgV1xRIIwkR4iQbqunzfW2Xwq" 
            />
          </div>
        </div>
      </aside>

      {/* Right Column: Registration Form */}
      <div className="w-full lg:w-1/2 p-6 sm:p-10 lg:p-12 bg-[#f9f9f9] overflow-y-auto h-full flex flex-col">
        <div className="w-full max-w-[500px] mx-auto flex flex-col my-auto py-8 lg:py-12">
          <div className="w-full flex justify-between items-center mb-6">
            <button onClick={() => { clearError(); setStep(4); }} className="inline-flex items-center gap-2 font-sans font-semibold text-[14px] text-[#1a1c1c] hover:text-[#6b38d4] transition-colors group cursor-pointer bg-transparent border-none p-0">
              <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">arrow_back</span>
              Kembali pilih role
            </button>
            <div className="lg:hidden font-display text-[24px] font-black uppercase tracking-tighter text-[#1a1c1c]">
              KONTRAKIN
            </div>
          </div>

          <div className="w-full bg-white border-[3px] border-[#1a1c1c] shadow-[8px_8px_0px_0px_#1a1c1c] p-6 lg:p-8 relative mb-6">
            <div className="absolute -top-5 left-8 bg-[#fcdf46] border-[3px] border-[#1a1c1c] px-3 py-1 font-sans font-semibold text-[14px] text-[#1a1c1c] shadow-[2px_2px_0px_0px_#1a1c1c] flex items-center gap-2 rotate-[-2deg]">
              <span className="material-symbols-outlined text-[18px]">real_estate_agent</span>
              Role: Owner
            </div>

            <div className="mb-10 mt-3">
              <h2 className="font-display text-[32px] leading-[40px] font-bold text-[#1a1c1c] mb-1">Daftar sebagai Owner</h2>
              <p className="font-sans text-[16px] leading-[24px] text-[#494454]">Mulai sewakan kontrakan petakmu dan kelola semuanya dengan lebih mudah.</p>
            </div>

            {/* Error Message */}
            {displayError && (
              <div className="mb-6 p-3 bg-[#ffdad6] border-[3px] border-[#ba1a1a] text-[#ba1a1a] font-sans text-[14px] font-semibold flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">error</span>
                {displayError}
              </div>
            )}

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1">
                  <label htmlFor="nama" className="font-sans font-semibold text-[12px] text-[#1a1c1c] uppercase tracking-wide">Nama Lengkap</label>
                  <input type="text" id="nama" name="nama" placeholder="Masukkan nama lengkap" required value={formData.nama} onChange={handleChange} disabled={isSubmitting} className="w-full px-3 py-3 font-sans text-[16px] bg-[#f9f9f9] border-[3px] border-[#1a1c1c] text-[#1a1c1c] placeholder-[#7b7486] focus:outline-none focus:border-[#1a1c1c] focus:shadow-[2px_2px_0_0_#1a1c1c] focus:translate-x-[2px] focus:translate-y-[2px] shadow-[4px_4px_0_0_#1a1c1c] transition-all rounded-none disabled:opacity-50" />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="phone" className="font-sans font-semibold text-[12px] text-[#1a1c1c] uppercase tracking-wide">Nomor HP</label>
                  <input type="tel" id="phone" name="phone" placeholder="08xx-xxxx-xxxx" required value={formData.phone} onChange={handleChange} disabled={isSubmitting} className="w-full px-3 py-3 font-sans text-[16px] bg-[#f9f9f9] border-[3px] border-[#1a1c1c] text-[#1a1c1c] placeholder-[#7b7486] focus:outline-none focus:border-[#1a1c1c] focus:shadow-[2px_2px_0_0_#1a1c1c] focus:translate-x-[2px] focus:translate-y-[2px] shadow-[4px_4px_0_0_#1a1c1c] transition-all rounded-none disabled:opacity-50" />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="email" className="font-sans font-semibold text-[12px] text-[#1a1c1c] uppercase tracking-wide">Email</label>
                <input type="email" id="email" name="email" placeholder="contoh@email.com" required value={formData.email} onChange={handleChange} disabled={isSubmitting} className="w-full px-3 py-3 font-sans text-[16px] bg-[#f9f9f9] border-[3px] border-[#1a1c1c] text-[#1a1c1c] placeholder-[#7b7486] focus:outline-none focus:border-[#1a1c1c] focus:shadow-[2px_2px_0_0_#1a1c1c] focus:translate-x-[2px] focus:translate-y-[2px] shadow-[4px_4px_0_0_#1a1c1c] transition-all rounded-none disabled:opacity-50" />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="toko" className="font-sans font-semibold text-[12px] text-[#1a1c1c] uppercase tracking-wide">Nama Toko / Usaha Kontrakan</label>
                <input type="text" id="toko" name="toko" placeholder="Contoh: Kontrakan Haji Mamat" required value={formData.toko} onChange={handleChange} disabled={isSubmitting} className="w-full px-3 py-3 font-sans text-[16px] bg-[#f9f9f9] border-[3px] border-[#1a1c1c] text-[#1a1c1c] placeholder-[#7b7486] focus:outline-none focus:border-[#1a1c1c] focus:shadow-[2px_2px_0_0_#1a1c1c] focus:translate-x-[2px] focus:translate-y-[2px] shadow-[4px_4px_0_0_#1a1c1c] transition-all rounded-none disabled:opacity-50" />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="lokasi" className="font-sans font-semibold text-[12px] text-[#1a1c1c] uppercase tracking-wide">Lokasi Utama Kontrakan</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#1a1c1c] z-10 pointer-events-none">location_on</span>
                  <input type="text" id="lokasi" name="lokasi" placeholder="Pilih kota/kabupaten" required value={formData.lokasi} onChange={handleChange} disabled={isSubmitting} className="w-full pl-[40px] pr-3 py-3 font-sans text-[16px] bg-[#f9f9f9] border-[3px] border-[#1a1c1c] text-[#1a1c1c] placeholder-[#7b7486] focus:outline-none focus:border-[#1a1c1c] focus:shadow-[2px_2px_0_0_#1a1c1c] focus:translate-x-[2px] focus:translate-y-[2px] shadow-[4px_4px_0_0_#1a1c1c] transition-all rounded-none disabled:opacity-50" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1">
                  <label htmlFor="password" className="font-sans font-semibold text-[12px] text-[#1a1c1c] uppercase tracking-wide">Password</label>
                  <input type="password" id="password" name="password" placeholder="Minimal 6 karakter" required value={formData.password} onChange={handleChange} disabled={isSubmitting} className="w-full px-3 py-3 font-sans text-[16px] bg-[#f9f9f9] border-[3px] border-[#1a1c1c] text-[#1a1c1c] placeholder-[#7b7486] focus:outline-none focus:border-[#1a1c1c] focus:shadow-[2px_2px_0_0_#1a1c1c] focus:translate-x-[2px] focus:translate-y-[2px] shadow-[4px_4px_0_0_#1a1c1c] transition-all rounded-none disabled:opacity-50" />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="confirm_password" className="font-sans font-semibold text-[12px] text-[#1a1c1c] uppercase tracking-wide">Konfirmasi Password</label>
                  <input type="password" id="confirm_password" name="confirmPassword" placeholder="Ulangi password" required value={formData.confirmPassword} onChange={handleChange} disabled={isSubmitting} className="w-full px-3 py-3 font-sans text-[16px] bg-[#f9f9f9] border-[3px] border-[#1a1c1c] text-[#1a1c1c] placeholder-[#7b7486] focus:outline-none focus:border-[#1a1c1c] focus:shadow-[2px_2px_0_0_#1a1c1c] focus:translate-x-[2px] focus:translate-y-[2px] shadow-[4px_4px_0_0_#1a1c1c] transition-all rounded-none disabled:opacity-50" />
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-3">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="relative mt-1">
                    <input type="checkbox" required className="appearance-none w-6 h-6 border-[3px] border-[#1a1c1c] rounded-none bg-white cursor-pointer shadow-[2px_2px_0_0_#1a1c1c] checked:bg-[#6b38d4] flex-shrink-0 peer" />
                    <span className="material-symbols-outlined absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-[16px] font-bold opacity-0 peer-checked:opacity-100 pointer-events-none">check</span>
                  </div>
                  <span className="font-sans text-[14px] text-[#1a1c1c]">Saya menyetujui <a href="#" className="font-semibold text-[#6b38d4] underline decoration-[2px] underline-offset-2">syarat dan ketentuan</a> serta kebijakan privasi yang berlaku.</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="relative mt-1">
                    <input type="checkbox" className="appearance-none w-6 h-6 border-[3px] border-[#1a1c1c] rounded-none bg-white cursor-pointer shadow-[2px_2px_0_0_#1a1c1c] checked:bg-[#6b38d4] flex-shrink-0 peer" />
                    <span className="material-symbols-outlined absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-[16px] font-bold opacity-0 peer-checked:opacity-100 pointer-events-none">check</span>
                  </div>
                  <span className="font-sans text-[14px] text-[#1a1c1c]">Saya ingin menerima informasi dan update promosi dari Kontrakin.</span>
                </label>
              </div>

              <div className="pt-6">
                <button type="submit" disabled={isSubmitting} className="w-full bg-[#6b38d4] text-white font-display font-semibold text-[20px] leading-[32px] py-3 px-6 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] flex items-center justify-center gap-2 transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-x-0 disabled:translate-y-0">
                  {isSubmitting ? (
                    <>
                      <span className="material-symbols-outlined animate-spin">progress_activity</span>
                      Mendaftar...
                    </>
                  ) : (
                    <>
                      Daftar sebagai Owner
                      <span className="material-symbols-outlined">arrow_forward</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            <div className="mt-10 text-center border-t-[3px] border-[#494454] border-dashed pt-6 opacity-80">
              <p className="font-sans text-[16px] text-[#1a1c1c]">
                Sudah punya akun? 
                <button onClick={() => { clearError(); setStep(6); }} className="font-display font-semibold text-[16px] leading-[24px] bg-[#fcdf46] px-2 py-1 border-[2px] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] ml-2 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all cursor-pointer">Masuk</button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}