import { Dispatch, SetStateAction, useState } from 'react';
import TopNavBar from './TopNavBar';

export default function TenantRentConfig({ setStep }: { setStep: Dispatch<SetStateAction<number>> }) {
  const [occupants, setOccupants] = useState(1);
  
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const defaultDate = tomorrow.toISOString().split('T')[0];

  return (
    <div className="bg-[#f9f9f9] text-[#1a1c1c] min-h-screen font-sans selection:bg-[#6b38d4] selection:text-white">
      {/* TopNavBar */}
      <TopNavBar setStep={setStep} active="Cari" />

      <main className="max-w-[1440px] mx-auto px-4 md:px-6 py-6 md:py-10">
        {/* Header Section */}
        <div className="mb-10">
          <h1 className="font-display text-[24px] md:text-[32px] md:text-[48px] leading-[40px] md:leading-[56px] font-bold mb-2 uppercase">Konfigurasi Sewa</h1>
          <p className="font-sans text-[14px] md:text-[18px] leading-[28px] text-[#494454] max-w-2xl">Atur detail penyewaan kontrakan petakmu sebelum lanjut ke pembayaran.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10">
          {/* Left Column: Form Configuration */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Illustration & Form Entry */}
            <div className="border-[3px] border-[#1a1c1c] bg-[#6dfe9c] shadow-[4px_4px_0_0_#1a1c1c] p-4 md:p-6 md:p-10 flex flex-col md:flex-row gap-4 md:gap-6 items-center">
              <div className="w-full md:w-1/3">
                <img alt="Configuration Illustration" className="w-full h-auto border-[3px] border-[#1a1c1c] bg-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6yNlfscj8V695L9r_HDiRBU8CjY_5JZ8kmLviWlpVbkO75GhW56mT0eq2GPQjxcGRdsFe1RP53uZaH0WP3CjUogfvBjXdoEZl2TKne734evYTSDF8RS_i6PhSjfOcoqA0eIJvAe92oEtxhcvrhQyw7EjHcd7R8I3_ZS52JzourJtVO72NvZ18ge_clGAXavNQYYFXI_ZiUb5CVUDZJxL58NhezH8IqNuFSXU5WP0jpQIbGfyfOVvrg67oHSwIsN6Xc60klXn4x6NE"/>
              </div>
              <div className="w-full md:w-2/3">
                <h3 className="font-display text-[20px] md:text-[24px] font-bold mb-3">Detail Penyewa</h3>
                <p className="font-sans text-[14px] md:text-[16px] mb-6">Pastikan data yang kamu masukkan sesuai untuk kenyamanan bersama di lingkungan kontrakan.</p>
              </div>
            </div>

            {/* Form Card */}
            <div className="border-[3px] border-[#1a1c1c] bg-white shadow-[4px_4px_0_0_#1a1c1c] p-4 md:p-6 md:p-10 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-sans font-bold text-[14px] uppercase text-[#1a1c1c]">Tanggal Mulai Sewa</label>
                  <input className="border-[3px] border-[#1a1c1c] p-3 font-sans bg-white focus:outline-none focus:shadow-[4px_4px_0_0_#6b38d4] transition-shadow w-full" type="date" defaultValue={defaultDate}/>
                </div>
                <div className="flex flex-col gap-2 relative">
                  <label className="font-sans font-bold text-[14px] uppercase text-[#1a1c1c]">Durasi Sewa (Bulan)</label>
                  <div className="relative">
                    <select className="border-[3px] border-[#1a1c1c] p-3 font-sans bg-white focus:outline-none focus:shadow-[4px_4px_0_0_#6b38d4] transition-shadow w-full appearance-none cursor-pointer" defaultValue="12 Bulan">
                      <option>1 Bulan</option>
                      <option>3 Bulan</option>
                      <option>6 Bulan</option>
                      <option>12 Bulan</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">expand_more</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="font-sans font-bold text-[14px] uppercase text-[#1a1c1c]">Jumlah Penghuni</label>
                <div className="flex items-center border-[3px] border-[#1a1c1c] w-fit bg-white shadow-[2px_2px_0_0_#1a1c1c]">
                  <button className="px-4 py-2 hover:bg-[#e2e2e2] transition-colors border-r-[3px] border-[#1a1c1c] cursor-pointer" onClick={() => setOccupants(Math.max(1, occupants - 1))}>-</button>
                  <input className="w-16 text-center font-sans font-bold text-[14px] md:text-[16px] border-none focus:outline-none focus:ring-0 bg-transparent" max="4" min="1" type="number" value={occupants} readOnly/>
                  <button className="px-4 py-2 hover:bg-[#e2e2e2] transition-colors border-l-[3px] border-[#1a1c1c] cursor-pointer" onClick={() => setOccupants(Math.min(4, occupants + 1))}>+</button>
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="font-sans font-bold text-[14px] uppercase text-[#1a1c1c]">Catatan Tambahan</label>
                <textarea className="border-[3px] border-[#1a1c1c] p-3 font-sans bg-white focus:outline-none focus:shadow-[4px_4px_0_0_#6b38d4] transition-shadow w-full resize-y" placeholder="Contoh: Saya membawa motor, mohon akses parkir." rows={3}></textarea>
              </div>
            </div>

            {/* Add-ons Section */}
            <div className="border-[3px] border-[#1a1c1c] bg-white shadow-[4px_4px_0_0_#1a1c1c] overflow-hidden">
              <div className="bg-[#fcdf46] p-4 border-b-[3px] border-[#1a1c1c]">
                <h3 className="font-sans font-bold text-[14px] uppercase">Layanan Tambahan (Wajib & Opsional)</h3>
              </div>
              <div className="p-4 md:p-6 space-y-6">
                
                <div className="flex items-center justify-between p-4 bg-[#eeeeee] border-[3px] border-[#1a1c1c]">
                  <div className="flex items-center gap-4">
                    <span className="material-symbols-outlined text-[#6b38d4] text-[24px] md:text-[32px]">security</span>
                    <div>
                      <p className="font-sans font-bold text-[14px]">Biaya Keamanan & Kebersihan</p>
                      <p className="font-sans text-[12px] text-[#494454]">Wajib dibayarkan setiap bulan</p>
                    </div>
                  </div>
                  <p className="font-display font-bold text-[16px] md:text-[20px]">Rp 50.000</p>
                </div>
                
                <div className="flex items-center justify-between p-4 border-[3px] border-[#1a1c1c] hover:bg-[#e9ddff] transition-all cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-6 h-6 border-[3px] border-[#1a1c1c] flex items-center justify-center bg-white group-hover:bg-[#6b38d4] transition-colors">
                      <span className="material-symbols-outlined text-white text-[12px] opacity-0 group-hover:opacity-100 transition-opacity" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                    </div>
                    <div>
                      <p className="font-sans font-bold text-[14px]">Token Listrik (Prepaid)</p>
                      <p className="font-sans text-[12px] text-[#494454]">Beli token mandiri melalui aplikasi</p>
                    </div>
                  </div>
                  <p className="font-sans font-bold text-[14px] text-[#494454] italic">Beban Penghuni</p>
                </div>
                
                <div className="flex items-center justify-between p-4 border-[3px] border-[#1a1c1c] hover:bg-[#e9ddff] transition-all cursor-pointer group bg-[#e9ddff]/50">
                  <div className="flex items-center gap-4">
                    <div className="w-6 h-6 border-[3px] border-[#1a1c1c] flex items-center justify-center bg-[#6b38d4]">
                      <span className="material-symbols-outlined text-white text-[12px]" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                    </div>
                    <div>
                      <p className="font-sans font-bold text-[14px]">Biaya Air (Flat)</p>
                      <p className="font-sans text-[12px] text-[#494454]">Pemakaian air tak terbatas</p>
                    </div>
                  </div>
                  <p className="font-display font-bold text-[16px] md:text-[20px]">Rp 35.000</p>
                </div>

              </div>
            </div>
          </div>

          {/* Right Column: Summary Sticky */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              
              {/* Property Summary Card */}
              <div className="border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] bg-white overflow-hidden">
                <img alt="Property Image" className="w-full h-48 object-cover border-b-[3px] border-[#1a1c1c]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXa1ZrEU5Jj55MttIP9fYJo1PXOMv412wq3tTye2sHlHTBnLK_Km__A0qlDADZ82zRIZeTO4cdegsqDKealk4iBjn8o7-VFQda-o1c3PJlGJu8kmncaEZ1VlG9AkunpNsMFokuf1jy8C1KU6b3gibCiR5R75NZIaP4Sln8eX1nrecbot0L_WkYcNLZB69QcrkVzqLrM-FqGUvAK8qlTi8MnMMyO7QWvLqiFAbUBCFRSWPu9-ygmUJP3DW-TV_vZNhDWYYuzGss8H5N"/>
                <div className="p-4 md:p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="bg-[#6b38d4] text-white text-[10px] font-bold uppercase px-2 py-1 mb-2 inline-block">Kontrakan Petak</span>
                      <h4 className="font-display font-bold text-[20px] md:text-[24px]">Graha Asri Petak C-12</h4>
                    </div>
                    <div className="text-right">
                      <span className="material-symbols-outlined text-[#6d5e00]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <p className="font-sans font-bold text-[14px]">4.8</p>
                    </div>
                  </div>
                  <div className="flex gap-4 text-[14px] font-sans border-t-[2px] border-[#1a1c1c]/10 pt-4">
                    <div className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px] md:text-[16px]">bed</span> 1 KT</div>
                    <div className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px] md:text-[16px]">shower</span> 1 KM</div>
                    <div className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px] md:text-[16px]">aspect_ratio</span> 24m²</div>
                  </div>
                </div>
              </div>

              {/* Booking Summary */}
              <div className="border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 md:p-6 space-y-6 bg-white">
                <h3 className="font-sans font-bold text-[14px] uppercase border-b-[3px] border-[#1a1c1c] pb-2">Rincian Pembayaran</h3>
                <div className="space-y-3">
                  <div className="flex justify-between font-sans text-[14px] md:text-[16px]">
                    <span>Sewa Bulanan (x12)</span>
                    <span>Rp 15.600.000</span>
                  </div>
                  <div className="flex justify-between font-sans text-[14px] md:text-[16px]">
                    <span>Biaya Keamanan (Total)</span>
                    <span>Rp 600.000</span>
                  </div>
                  <div className="flex justify-between font-sans text-[14px] md:text-[16px]">
                    <span>Biaya Air (Total)</span>
                    <span>Rp 420.000</span>
                  </div>
                  <div className="flex justify-between font-sans text-[14px] md:text-[16px] text-[#006a34] font-bold">
                    <span>Diskon Kontrak Panjang</span>
                    <span>-Rp 500.000</span>
                  </div>
                </div>
                <div className="pt-6 border-t-[3px] border-[#1a1c1c] border-dashed">
                  <div className="flex justify-between items-end">
                    <span className="font-sans font-bold text-[14px] uppercase">Total Bayar</span>
                    <span className="font-display font-bold text-[22px] md:text-[28px] md:text-[32px] text-[#6b38d4]">Rp 16.120.000</span>
                  </div>
                </div>
                <button 
                  onClick={() => setStep(14)}
                  className="w-full bg-[#6b38d4] text-white font-display font-semibold text-[16px] md:text-[20px] py-4 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all flex items-center justify-center gap-3 cursor-pointer hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c]"
                >
                  Lanjut ke Pembayaran
                  <span className="material-symbols-outlined">payments</span>
                </button>
                <p className="text-center text-[10px] text-[#494454] font-medium px-4 font-sans">Dengan menekan tombol di atas, Anda menyetujui Ketentuan Penggunaan dan Kebijakan Privasi Kontrakin.</p>
              </div>

            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 md:py-10 px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 bg-[#fcdf46] border-t-[3px] border-[#1a1c1c] mt-10 text-[#726200]">
        <div className="flex flex-col gap-2 items-center md:items-start">
          <div className="font-display text-[20px] md:text-[24px] font-black italic uppercase text-[#1a1c1c]">Kontrakin</div>
          <p className="font-sans text-[14px]">© 2024 Kontrakin Indonesia. Bold Living.</p>
        </div>
        <div className="flex gap-4 md:gap-6">
          <a className="font-sans font-bold text-[14px] md:text-[16px] text-[#1a1c1c] hover:text-[#6b38d4] hover:underline underline-offset-4 decoration-2 transition-all cursor-pointer" href="#">About</a>
          <a className="font-sans font-bold text-[14px] md:text-[16px] text-[#1a1c1c] hover:text-[#6b38d4] hover:underline underline-offset-4 decoration-2 transition-all cursor-pointer" href="#">Help</a>
          <a className="font-sans font-bold text-[14px] md:text-[16px] text-[#1a1c1c] hover:text-[#6b38d4] hover:underline underline-offset-4 decoration-2 transition-all cursor-pointer" href="#">Privacy</a>
          <a className="font-sans font-bold text-[14px] md:text-[16px] text-[#1a1c1c] hover:text-[#6b38d4] hover:underline underline-offset-4 decoration-2 transition-all cursor-pointer" href="#">Contact</a>
        </div>
        <div className="flex gap-4">
          <div className="w-10 h-10 border-[3px] border-[#1a1c1c] bg-white flex items-center justify-center shadow-[2px_2px_0_0_#1a1c1c] cursor-pointer hover:bg-[#e9ddff] transition-colors">
            <img alt="FB" className="w-5 h-5 mx-auto" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsIy_Dy85giU-v6nCjBes73wRcn61lSuvk7XVVBoWS7AMOtr3pHAj1wiLc6yCFVpdcwQqF1PNpF1B8tLl7XnsuF-PQunLzqbfSPcUyraympJc96frKLVJpBU0uIXnSW_L5N4kiOwm5k45lzAhebGEd5yuDLIAsDBQEIxyrlmFPLTFmhGOWzc2l8ZIuH5GGGZVv5ln0SjXd1MG-7au1kDaIZNyl-z8KIQ99FZNFFgH7MzduEGDOLaDT4BDC7FJNUuhPN0pbzZanyHmr"/>
          </div>
          <div className="w-10 h-10 border-[3px] border-[#1a1c1c] bg-white flex items-center justify-center shadow-[2px_2px_0_0_#1a1c1c] cursor-pointer hover:bg-[#e9ddff] transition-colors">
            <img alt="IG" className="w-5 h-5 mx-auto" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_SsHvmqIHeFjMgrzMij-3e1FyRSfzJDRu3F1T8_ZLmorzHy0mhsSR_DjLtTSHMiCS-yewS_jcFpBma_CYhCVHaCePJlFQyH9AYriykKAdCl9G0SUINKV39mVqK9NIVIYO0q2PiyfS8rdfs-USkYAzzMUIdM_kQNrBSM692xEdkAsPvSZg-LBHaWEnIMDy38YbQ-ZMu5j_n3N0LE_Y9Okyx1c-dgl0UTAuNJgKIFxuZCxMPp3CdlI58ycGaC1DvN5Y1tcTV0pF2HbH"/>
          </div>
        </div>
      </footer>
    </div>
  );
}
