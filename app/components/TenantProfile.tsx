import { Dispatch, SetStateAction } from 'react';
import TopNavBar from './TopNavBar';
import { useAuth } from '@/lib/auth-context';

export default function TenantProfile({ setStep }: { setStep: Dispatch<SetStateAction<number>> }) {
  const { logout, userProfile } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      setStep(4);
    } catch {
      // Error handled by AuthContext
    }
  };
  return (
    <div className="font-sans text-[#1a1c1c] min-h-screen flex flex-col bg-[#f9f9f9] bg-[radial-gradient(#cbc3d7_2px,transparent_2px)] [background-size:24px_24px] selection:bg-[#6b38d4] selection:text-white">
      {/* TopNavBar */}
      <TopNavBar setStep={setStep} active="akun" />

      <main className="flex-1 max-w-[1440px] mx-auto w-full px-4 md:px-6 py-6 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10 relative">
        {/* Left Sidebar */}
        <aside className="lg:col-span-4 flex flex-col gap-4 md:gap-6 relative z-10">
          {/* Profile Summary Card */}
          <div className="bg-[#8455ef] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] rounded-lg p-4 md:p-6 relative overflow-hidden">
            <img alt="" className="absolute bottom-0 right-0 w-32 opacity-20 transform translate-x-4 translate-y-4" src="https://lh3.googleusercontent.com/aida/ADBb0uhhdsaa_vd0jiwrnUlVBzUVCUYkD72B6st7wqRnKdX7cZazCUrmOQxQrwpuVb0RvceGY3ow150GwT99FwZokL0TsubU5ZctPe_yKsx-6iFoXz8mTe2poeswKot6Xe4xzMq3tpF-NHULt1lPat_tDCeOb9nsndRygM6x9ik8mVJLLomhpeFsYx7ndeFeIIalMgVBk9VI08DznOz9axicsHE0ByJgL72fBF13B1RxutMU1_xK_V8GPiMOJeM2"/>
            <div className="flex items-center gap-4 md:gap-6 mb-6 relative z-10">
              <div className="w-20 h-20 bg-[#fcdf46] rounded-full border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] flex items-center justify-center overflow-hidden flex-shrink-0">
                <span className="material-symbols-outlined text-4xl text-[#1a1c1c]">person</span>
              </div>
              <div>
                <h2 className="font-display text-[20px] md:text-[24px] font-bold text-white mb-1 leading-tight">Tubagus Iqbal Husaeni</h2>
                <div className="flex items-center gap-1 text-white">
                  <span className="font-sans font-bold text-[12px] bg-[#6d5e00] text-white px-2 py-1 rounded-sm border-[3px] border-[#1a1c1c]">Pencari/Penghuni</span>
                  <span className="material-symbols-outlined text-[#fcdf46]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                </div>
              </div>
            </div>
            <div className="flex gap-3 relative z-10">
              <button className="flex-1 bg-white text-[#1a1c1c] font-sans font-bold text-[14px] py-2 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] rounded-sm text-center hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer">Ubah Foto</button>
              <button className="flex-1 bg-[#6d5e00] text-white font-sans font-bold text-[14px] py-2 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] rounded-sm text-center hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer">Edit Profil</button>
            </div>
          </div>

          {/* Account Menu */}
          <div className="bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] rounded-lg flex flex-col">
            <a href="#" className="flex items-center gap-3 px-4 md:px-6 py-4 border-b-[3px] border-[#1a1c1c] bg-[#fcdf46] font-sans font-bold text-[14px] transition-colors rounded-t-md">
              <span className="material-symbols-outlined">person</span>
              Informasi Akun
              <span className="material-symbols-outlined ml-auto">chevron_right</span>
            </a>
            <a href="#" className="flex items-center gap-3 px-4 md:px-6 py-4 border-b-[3px] border-[#1a1c1c] hover:bg-[#f3f3f4] font-sans text-[14px] md:text-[16px] transition-colors">
              <span className="material-symbols-outlined">group</span>
              Data Penghuni
            </a>
            <a href="#" className="flex items-center gap-3 px-4 md:px-6 py-4 border-b-[3px] border-[#1a1c1c] hover:bg-[#f3f3f4] font-sans text-[14px] md:text-[16px] transition-colors">
              <span className="material-symbols-outlined">lock</span>
              Keamanan
            </a>
            <a href="#" className="flex items-center gap-3 px-4 md:px-6 py-4 border-b-[3px] border-[#1a1c1c] hover:bg-[#f3f3f4] font-sans text-[14px] md:text-[16px] transition-colors">
              <span className="material-symbols-outlined">verified_user</span>
              Verifikasi Akun
            </a>
            <a href="#" className="flex items-center gap-3 px-4 md:px-6 py-4 border-b-[3px] border-[#1a1c1c] hover:bg-[#f3f3f4] font-sans text-[14px] md:text-[16px] transition-colors">
              <span className="material-symbols-outlined">payments</span>
              Pembayaran
            </a>
            <a href="#" className="flex items-center gap-3 px-4 md:px-6 py-4 border-b-[3px] border-[#1a1c1c] hover:bg-[#f3f3f4] font-sans text-[14px] md:text-[16px] transition-colors">
              <span className="material-symbols-outlined">notifications</span>
              Notifikasi
            </a>
            <a href="#" className="flex items-center gap-3 px-4 md:px-6 py-4 border-b-[3px] border-[#1a1c1c] hover:bg-[#f3f3f4] font-sans text-[14px] md:text-[16px] transition-colors">
              <span className="material-symbols-outlined">help</span>
              Bantuan
            </a>
            <button 
              onClick={handleLogout} 
              className="flex items-center gap-3 px-4 md:px-6 py-4 text-[#ba1a1a] hover:bg-[#ffdad6] font-sans text-[14px] md:text-[16px] transition-colors rounded-b-md cursor-pointer text-left w-full border-none outline-none"
            >
              <span className="material-symbols-outlined">logout</span>
              Keluar
            </button>
          </div>

          {/* Decorative Card */}
          <div className="bg-[#6d5e00] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] rounded-lg p-4 md:p-6 text-center relative overflow-hidden mt-6 hidden lg:block">
            <img alt="" className="w-full h-32 object-cover border-[3px] border-[#1a1c1c] mb-3 bg-white" src="https://lh3.googleusercontent.com/aida/ADBb0ujt9uab9YfFqvJelqXw8jMgmmBvtjiB7_MAzEA79GUqYYayOF9M-UyL5-5blbNqtW4lIOMbsj-B5vYeaGDJ6GlOb9zAgOqQhzcyj16clnwx5hzDy1IbGnjv_zSLs05qMzw-AlPuOzN_S8RhB5EKYalGOFbas_FIqFUPX7bRUZTy4LndaDKWxm6WySVfg8epYd_2xkXKqsT6LOvgHroCTMCVkeQsr14XQxlyUCBAtiJjdp3hKC1XZCMp5nI"/>
            <h3 className="font-display text-[20px] md:text-[24px] font-bold text-white mb-1">Cari Hunian Baru?</h3>
            <p className="font-sans text-[14px] md:text-[16px] text-white mb-6">Jelajahi ribuan kontrakan menarik.</p>
            <button className="bg-white text-[#1a1c1c] font-sans font-bold text-[14px] py-3 px-4 md:px-6 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] rounded-sm w-full hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer">Mulai Cari</button>
          </div>
        </aside>

        {/* Right Content Area */}
        <section className="lg:col-span-8 flex flex-col gap-6 md:gap-10 relative z-10">
          {/* Section 1: Informasi Akun */}
          <div className="bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 md:p-6 lg:p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#fcdf46] rounded-bl-full border-b-[3px] border-l-[3px] border-[#1a1c1c] shadow-[-4px_4px_0_0_#1a1c1c] z-0"></div>
            <div className="relative z-10 flex justify-between items-start mb-10">
              <h2 className="font-display text-[24px] md:text-[32px] font-bold text-[#1a1c1c]">Informasi Akun</h2>
              <span className="material-symbols-outlined text-4xl text-[#6b38d4] p-3 bg-[#e9ddff] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] rounded-lg">manage_accounts</span>
            </div>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 relative z-10">
              <div className="flex flex-col gap-1">
                <label className="font-sans font-bold text-[14px] text-[#1a1c1c] uppercase tracking-wide">Nama Lengkap</label>
                <input className="w-full bg-white border-[3px] border-[#1a1c1c] p-3 font-sans text-[14px] md:text-[16px] focus:outline-none focus:ring-0 focus:border-[#6b38d4] focus:shadow-[4px_4px_0px_0px_#6b38d4] transition-all" type="text" defaultValue="Tubagus Iqbal Husaeni"/>
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-sans font-bold text-[14px] text-[#1a1c1c] uppercase tracking-wide">Email</label>
                <input className="w-full bg-white border-[3px] border-[#1a1c1c] p-3 font-sans text-[14px] md:text-[16px] focus:outline-none focus:ring-0 focus:border-[#6b38d4] focus:shadow-[4px_4px_0px_0px_#6b38d4] transition-all" type="email" defaultValue="tubagus.iqbal@example.com"/>
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-sans font-bold text-[14px] text-[#1a1c1c] uppercase tracking-wide">No. Handphone</label>
                <input className="w-full bg-white border-[3px] border-[#1a1c1c] p-3 font-sans text-[14px] md:text-[16px] focus:outline-none focus:ring-0 focus:border-[#6b38d4] focus:shadow-[4px_4px_0px_0px_#6b38d4] transition-all" type="tel" defaultValue="081234567890"/>
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-sans font-bold text-[14px] text-[#1a1c1c] uppercase tracking-wide">Peran</label>
                <div className="relative">
                  <select className="w-full bg-white border-[3px] border-[#1a1c1c] p-3 font-sans text-[14px] md:text-[16px] focus:outline-none focus:ring-0 focus:border-[#6b38d4] focus:shadow-[4px_4px_0px_0px_#6b38d4] transition-all appearance-none cursor-pointer">
                    <option>Pencari/Penghuni</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">expand_more</span>
                </div>
              </div>
              <div className="flex flex-col gap-1 md:col-span-2">
                <label className="font-sans font-bold text-[14px] text-[#1a1c1c] uppercase tracking-wide">Alamat</label>
                <textarea className="w-full bg-white border-[3px] border-[#1a1c1c] p-3 font-sans text-[14px] md:text-[16px] focus:outline-none focus:ring-0 focus:border-[#6b38d4] focus:shadow-[4px_4px_0px_0px_#6b38d4] transition-all" rows={3} defaultValue={"Jl. Merdeka No. 45, Bandung"}></textarea>
              </div>
              <div className="md:col-span-2 flex justify-end mt-4">
                <button type="button" className="bg-[#6b38d4] text-white font-sans font-bold text-[14px] py-3 px-6 md:px-10 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] cursor-pointer hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all">Simpan Perubahan</button>
              </div>
            </form>
          </div>

          {/* Decorative Illustration Box */}
          <div className="bg-[#6dfe9c] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10">
            <div className="flex-1">
              <h2 className="font-display text-[24px] md:text-[32px] font-bold mb-3 text-[#1a1c1c]">Butuh Bantuan Teknis?</h2>
              <p className="font-sans text-[14px] md:text-[16px] mb-6 text-[#1a1c1c]">Ajukan tiket perawatan untuk masalah di kontrakanmu. Cepat & mudah!</p>
              <button className="bg-white text-[#1a1c1c] font-sans font-bold text-[14px] py-3 px-6 md:px-10 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer">Buat Tiket Baru</button>
            </div>
            <div className="w-56 h-56 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] bg-white rotate-3 hover:rotate-0 transition-transform p-2">
              <img alt="" className="w-full h-full object-cover border-[3px] border-[#1a1c1c]" src="https://lh3.googleusercontent.com/aida/ADBb0ui_4nvBdAtWyzpLwpuNxl0hAb086yc_qhSJcs10vIKx6Z1Uk_Q1XOCGbKGKwDmayLwWFqljDckF1qUX1GIX-DlGT_yoglown_LLeWGI7NjpOTw_WtLJI2gxABk7DV9OZ1VNLQ7d11DG2H3LWpmokf5eMq3W5UkLPWbkLDEYbq6iqeM9kHscbTXAhKy_V_ooc4cqtWG6FWZSzroIiL7uhrsDF4GujgPmERuyxtlOoO5WBucNhtJ7msmY73D-"/>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#6d5e00] text-white w-full border-t-[3px] border-[#1a1c1c] mt-auto px-6 md:px-10 py-4 md:py-6">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
          <span className="font-display font-medium text-[16px] md:text-[20px] text-white">© 2024 KONTRAKIN. Indonesia's Boldest Room Rental Marketplace.</span>
          <div className="flex gap-4 md:gap-6 font-sans text-[14px] md:text-[16px]">
            <a href="#" className="text-white hover:text-[#fcdf46] transition-colors">About</a>
            <a href="#" className="text-white hover:text-[#fcdf46] transition-colors">Help</a>
            <a href="#" className="text-white hover:text-[#fcdf46] transition-colors">Privacy</a>
            <a href="#" className="text-white hover:text-[#fcdf46] transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
