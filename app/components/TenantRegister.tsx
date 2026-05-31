import { Dispatch, SetStateAction, useState } from 'react';
import { useAuth } from '@/lib/auth-context';

export default function TenantRegister({ setStep }: { setStep: Dispatch<SetStateAction<number>> }) {
  const { registerWithEmail, error, clearError } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    nama: '', email: '', phone: '', occupation: '', password: '', confirmPassword: '', searchArea: ''
  });
  const [localError, setLocalError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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
      await registerWithEmail(formData.email, formData.password, 'tenant', {
        displayName: formData.nama,
        phone: formData.phone,
        occupation: formData.occupation,
        searchArea: formData.searchArea,
      });
      setStep(9); // Go to Tenant Home
    } catch {
      // Error handled by AuthContext
    } finally {
      setIsSubmitting(false);
    }
  };

  const displayError = localError || error;

  return (
    <div className="bg-[#f9f9f9] h-screen w-full flex flex-col md:flex-row font-sans text-[#1a1c1c] selection:bg-[#fcdf46] selection:text-[#1a1c1c] overflow-hidden">
      {/* LEFT SIDE: AUTH FORM */}
      <main className="w-full md:w-1/2 p-4 md:p-6 md:p-10 lg:p-16 relative z-10 h-full bg-[#f9f9f9] overflow-y-auto flex flex-col">
        <div className="w-full max-w-[500px] mx-auto flex flex-col my-auto py-8">
          <button onClick={() => { clearError(); setStep(4); }} className="inline-flex items-center gap-2 font-sans font-semibold text-[14px] text-[#494454] hover:text-[#6b38d4] transition-colors group cursor-pointer w-fit mb-8 bg-transparent border-none p-0">
            <span className="material-symbols-outlined text-[14px] md:text-[18px] group-hover:-translate-x-1 transition-transform">arrow_back</span>
            Kembali pilih role
          </button>

          <div className="mb-8">
            <div className="inline-block px-3 py-1 bg-[#6dfe9c] border-[3px] border-[#1a1c1c] font-sans font-semibold text-[14px] text-[#1a1c1c] uppercase tracking-wide mb-4 shadow-[2px_2px_0_0_#1a1c1c]">
              Pencari/Penghuni
            </div>
            <h1 className="font-display text-[24px] md:text-[32px] md:text-[40px] leading-[40px] md:leading-[48px] font-bold text-[#1a1c1c] mb-3">
              Daftar sebagai Pencari/Penghuni
            </h1>
            <p className="font-sans text-[14px] md:text-[16px] leading-[24px] text-[#494454]">
              Temukan kontrakan petak yang cocok dan kelola kebutuhan sewamu dalam satu aplikasi.
            </p>
          </div>

          {/* Error Message */}
          {displayError && (
            <div className="mb-4 p-3 bg-[#ffdad6] border-[3px] border-[#ba1a1a] text-[#ba1a1a] font-sans text-[14px] font-semibold flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">error</span>
              {displayError}
            </div>
          )}

          <form className="flex flex-col gap-5 w-full" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-1">
              <label className="font-sans font-semibold text-[12px] text-[#1a1c1c] uppercase tracking-wide">Nama Lengkap</label>
              <input type="text" name="nama" placeholder="Masukkan nama lengkap" required value={formData.nama} onChange={handleChange} disabled={isSubmitting} className="w-full px-3 py-3 font-sans text-[14px] md:text-[16px] bg-[#f9f9f9] border-[3px] border-[#1a1c1c] text-[#1a1c1c] placeholder-[#7b7486] focus:outline-none focus:border-[#1a1c1c] focus:shadow-[2px_2px_0_0_#1a1c1c] focus:translate-x-[2px] focus:translate-y-[2px] shadow-[4px_4px_0_0_#1a1c1c] transition-all rounded-none disabled:opacity-50" />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-sans font-semibold text-[12px] text-[#1a1c1c] uppercase tracking-wide">Email</label>
              <input type="email" name="email" placeholder="contoh@email.com" required value={formData.email} onChange={handleChange} disabled={isSubmitting} className="w-full px-3 py-3 font-sans text-[14px] md:text-[16px] bg-[#f9f9f9] border-[3px] border-[#1a1c1c] text-[#1a1c1c] placeholder-[#7b7486] focus:outline-none focus:border-[#1a1c1c] focus:shadow-[2px_2px_0_0_#1a1c1c] focus:translate-x-[2px] focus:translate-y-[2px] shadow-[4px_4px_0_0_#1a1c1c] transition-all rounded-none disabled:opacity-50" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1">
                <label className="font-sans font-semibold text-[12px] text-[#1a1c1c] uppercase tracking-wide">Nomor HP</label>
                <input type="tel" name="phone" placeholder="0812xxxx" required value={formData.phone} onChange={handleChange} disabled={isSubmitting} className="w-full px-3 py-3 font-sans text-[14px] md:text-[16px] bg-[#f9f9f9] border-[3px] border-[#1a1c1c] text-[#1a1c1c] placeholder-[#7b7486] focus:outline-none focus:border-[#1a1c1c] focus:shadow-[2px_2px_0_0_#1a1c1c] focus:translate-x-[2px] focus:translate-y-[2px] shadow-[4px_4px_0_0_#1a1c1c] transition-all rounded-none disabled:opacity-50" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-sans font-semibold text-[12px] text-[#1a1c1c] uppercase tracking-wide">Status / Pekerjaan</label>
                <div className="relative">
                  <select name="occupation" required value={formData.occupation} onChange={handleChange} disabled={isSubmitting} className="w-full px-3 py-3 font-sans text-[14px] md:text-[16px] bg-[#f9f9f9] border-[3px] border-[#1a1c1c] text-[#1a1c1c] focus:outline-none focus:border-[#1a1c1c] focus:shadow-[2px_2px_0_0_#1a1c1c] focus:translate-x-[2px] focus:translate-y-[2px] shadow-[4px_4px_0_0_#1a1c1c] transition-all rounded-none appearance-none cursor-pointer disabled:opacity-50">
                    <option value="" disabled>Pilih status</option>
                    <option value="karyawan">Karyawan</option>
                    <option value="mahasiswa">Mahasiswa</option>
                    <option value="lainnya">Lainnya</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#1a1c1c]">expand_more</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1">
                <label className="font-sans font-semibold text-[12px] text-[#1a1c1c] uppercase tracking-wide">Password</label>
                <div className="relative">
                  <input type="password" name="password" placeholder="Minimal 6 karakter" required value={formData.password} onChange={handleChange} disabled={isSubmitting} className="w-full pl-3 pr-10 py-3 font-sans text-[14px] md:text-[16px] bg-[#f9f9f9] border-[3px] border-[#1a1c1c] text-[#1a1c1c] placeholder-[#7b7486] focus:outline-none focus:border-[#1a1c1c] focus:shadow-[2px_2px_0_0_#1a1c1c] focus:translate-x-[2px] focus:translate-y-[2px] shadow-[4px_4px_0_0_#1a1c1c] transition-all rounded-none disabled:opacity-50" />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-sans font-semibold text-[12px] text-[#1a1c1c] uppercase tracking-wide">Konfirmasi Password</label>
                <input type="password" name="confirmPassword" placeholder="Ulangi password" required value={formData.confirmPassword} onChange={handleChange} disabled={isSubmitting} className="w-full px-3 py-3 font-sans text-[14px] md:text-[16px] bg-[#f9f9f9] border-[3px] border-[#1a1c1c] text-[#1a1c1c] placeholder-[#7b7486] focus:outline-none focus:border-[#1a1c1c] focus:shadow-[2px_2px_0_0_#1a1c1c] focus:translate-x-[2px] focus:translate-y-[2px] shadow-[4px_4px_0_0_#1a1c1c] transition-all rounded-none disabled:opacity-50" />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-sans font-semibold text-[12px] text-[#1a1c1c] uppercase tracking-wide">Area yang Dicari (Opsional)</label>
              <input type="text" name="searchArea" placeholder="Contoh: Jakarta Selatan, Depok" value={formData.searchArea} onChange={handleChange} disabled={isSubmitting} className="w-full px-3 py-3 font-sans text-[14px] md:text-[16px] bg-[#f9f9f9] border-[3px] border-[#1a1c1c] text-[#1a1c1c] placeholder-[#7b7486] focus:outline-none focus:border-[#1a1c1c] focus:shadow-[2px_2px_0_0_#1a1c1c] focus:translate-x-[2px] focus:translate-y-[2px] shadow-[4px_4px_0_0_#1a1c1c] transition-all rounded-none disabled:opacity-50" />
            </div>

            <div className="flex flex-col gap-4 mt-2">
              <label className="flex items-start gap-4 cursor-pointer group">
                <div className="relative mt-1">
                  <input type="checkbox" required className="appearance-none w-6 h-6 border-[3px] border-[#1a1c1c] rounded-none bg-white cursor-pointer shadow-[2px_2px_0_0_#1a1c1c] checked:bg-[#6b38d4] flex-shrink-0 peer" />
                  <span className="material-symbols-outlined absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-[14px] md:text-[16px] font-bold opacity-0 peer-checked:opacity-100 pointer-events-none">check</span>
                </div>
                <span className="font-sans text-[14px] leading-[22px] text-[#1a1c1c]">Saya menyetujui <a href="#" className="font-bold text-[#6b38d4] underline decoration-[2px] underline-offset-2 hover:bg-[#fcdf46] transition-colors">syarat dan ketentuan</a> yang berlaku.</span>
              </label>
              <label className="flex items-start gap-4 cursor-pointer group">
                <div className="relative mt-1">
                  <input type="checkbox" className="appearance-none w-6 h-6 border-[3px] border-[#1a1c1c] rounded-none bg-white cursor-pointer shadow-[2px_2px_0_0_#1a1c1c] checked:bg-[#6b38d4] flex-shrink-0 peer" />
                  <span className="material-symbols-outlined absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-[14px] md:text-[16px] font-bold opacity-0 peer-checked:opacity-100 pointer-events-none">check</span>
                </div>
                <span className="font-sans text-[14px] leading-[22px] text-[#1a1c1c]">Saya ingin menerima informasi dan update seputar Kontrakin.</span>
              </label>
            </div>

            <div className="pt-6">
              <button type="submit" disabled={isSubmitting} className="w-full bg-[#6b38d4] text-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-display font-semibold text-[14px] md:text-[18px] md:text-[20px] leading-[28px] uppercase tracking-wide py-4 flex items-center justify-center gap-3 transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-x-0 disabled:translate-y-0">
                {isSubmitting ? (
                  <>
                    <span className="material-symbols-outlined animate-spin">progress_activity</span>
                    Mendaftar...
                  </>
                ) : (
                  'Daftar sebagai Pencari/Penghuni'
                )}
              </button>
            </div>
            
            <div className="text-center pt-2">
              <p className="font-sans text-[14px] md:text-[16px] text-[#494454]">
                Sudah punya akun? <button onClick={() => { clearError(); setStep(5); }} className="font-bold text-[#6b38d4] hover:underline underline-offset-4 cursor-pointer">Masuk</button>
              </p>
            </div>
          </form>
        </div>
      </main>

      {/* RIGHT SIDE: ILLUSTRATION */}
      <aside className="hidden md:flex w-1/2 h-full bg-[#fcdf46] border-l-[3px] border-[#1a1c1c] flex-col relative overflow-hidden">
         <div className="p-6 md:p-10 lg:p-16 relative z-10 flex-shrink-0">
          <div className="font-display text-[26px] md:text-[32px] leading-[32px] font-black text-[#1a1c1c] uppercase tracking-tighter">
            KONTRAKIN
          </div>
        </div>

        <div className="flex-grow flex items-center justify-center relative p-6 md:p-10 lg:p-16 h-full">
          <div className="absolute inset-0 z-0 overflow-hidden">
            <div className="absolute top-1/4 -left-10 w-[120%] h-1/2 bg-[#8455ef] -rotate-12 border-[3px] border-[#1a1c1c]"></div>
            <div className="absolute bottom-10 left-10 w-40 h-40 bg-[#ffe24c] border-[3px] border-[#1a1c1c]"></div>
            <div className="absolute top-20 right-20 w-32 h-32 bg-[#ffe24c] border-[3px] border-[#1a1c1c]"></div>
          </div>

          <div className="relative z-10 w-full max-w-[500px] bg-white border-[3px] border-[#1a1c1c] shadow-[12px_12px_0_0_#1a1c1c] flex flex-col overflow-hidden max-h-[85vh]">
             <div className="absolute inset-0 bg-[#e9ddff] opacity-50 z-0"></div>
             
             <div className="p-5 md:p-8 pb-4 relative z-10 bg-white">
                <h2 className="font-display text-[24px] md:text-[32px] md:text-[40px] leading-[40px] md:leading-[48px] font-bold text-[#1a1c1c]">
                  Gabung Komunitas<br />Kontrakin
                </h2>
             </div>
             
             <div className="relative z-10 w-full flex-grow flex justify-center items-end bg-white px-8 pt-4">
               <img 
                 alt="Playful illustration of a tenant searching with search cards and small building icons" 
                 className="w-full max-w-[380px] aspect-square object-cover border-[3px] border-[#1a1c1c] bg-white shadow-[8px_8px_0px_#1a1c1c] hover:-translate-y-2 transition-transform duration-300 transform translate-y-2" 
                 src="/tenant_image.jpg" 
               />
             </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
