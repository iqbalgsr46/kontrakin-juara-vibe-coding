import { Dispatch, SetStateAction } from 'react';
import TopNavBar from './TopNavBar';

export default function TenantPropertyDetail({ setStep }: { setStep: Dispatch<SetStateAction<number>> }) {
  return (
    <div className="bg-[#f9f9f9] text-[#1a1c1c] font-sans min-h-screen overflow-x-hidden selection:bg-[#6b38d4] selection:text-white">
      {/* TopNavBar */}
      <TopNavBar setStep={setStep} active="Cari" />

      {/* Content Wrapper */}
      <main className="max-w-[1440px] mx-auto px-4 md:px-6 py-6 md:py-10">
        {/* Breadcrumb & Title */}
        <div className="mb-10">
          <nav className="flex items-center gap-2 mb-4 font-sans font-bold text-[14px]">
            <button onClick={() => setStep(9)} className="text-[#7b7486] hover:text-[#1a1c1c] cursor-pointer bg-transparent border-none p-0">Home</button>
            <span className="material-symbols-outlined text-[14px] text-[#7b7486]">chevron_right</span>
            <button onClick={() => setStep(11)} className="text-[#7b7486] hover:text-[#1a1c1c] cursor-pointer bg-transparent border-none p-0">Cari Kontrakan</button>
            <span className="material-symbols-outlined text-[14px] text-[#7b7486]">chevron_right</span>
            <span className="text-[#6b38d4]">Detail Properti</span>
          </nav>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6">
            <div>
              <h1 className="font-display text-[24px] md:text-[32px] md:text-[40px] leading-[40px] md:leading-[48px] font-bold mb-2">Kontrakan Petak Melati</h1>
              <div className="flex items-center gap-2 text-[#7b7486]">
                <span className="material-symbols-outlined text-[14px] md:text-[18px]">location_on</span>
                <span className="font-sans text-[14px] md:text-[16px]">Cikarang, Bekasi</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <span className="bg-[#008644] text-[#f6fff3] px-4 py-1 border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] uppercase">Tersedia</span>
              <span className="bg-[#fcdf46] text-[#726200] px-4 py-1 border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px]">Lantai 1</span>
            </div>
          </div>
        </div>

        {/* Bento Image Gallery */}
        <section className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 md:gap-6 h-[400px] md:h-[600px] mb-16 overflow-hidden">
          <div className="md:col-span-2 md:row-span-2 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] overflow-hidden group">
            <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Kontrakan Interior" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhoURyizAp2fYzyiKaWPET_HVZWIbgaR8SbczqJs_iibTgji-7_99g88lQx4TB6gUwJkO9WQ_f-5_oJZohC7MnUv-FGQ7SxlRdAkiFIv8QrR1mkwHEZ-bINpFlF6zCmulzDXd1FeWYYyNkDmWGHds2KAl82nOyh2DZxODPrweIvAcu5HwlvoXo2SpRaY6-xCe7C6t1Q64L60vrWDE9VKGc6-UvTIlBO7X4Xf8GNexCce_pz--xr9JR77NVOOdVMQZj9XkSj-DzSxWn"/>
          </div>
          <div className="hidden md:block border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] overflow-hidden group">
            <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Kitchen" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZ0cMPN72nNZxZN0vP4yLgQLzAvKQaMppH0yZELf4jsDmCmYjRpAcYGCiQsJr3DsykYRodUsahCxJ_3az3bo3cknt5dFd9yBop81CJd5Uj_fSCkdaFOIQMX-mlhEMYbx2jpsRJpJOe9T_wxMhOrxYAzm7QC3pdcthb9wI9laG-LFMDxpUuRrnxPte1odVh4UF3RGRbOYx_l36GDYPM0gIcs8ric-UpjNGEoxK8_h3I4DU4KMFoYEKZsKlm2G1Y7QYoP2pHEsHgIau6"/>
          </div>
          <div className="hidden md:block border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] overflow-hidden group">
            <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Bathroom" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3dVRYDEJ_ca6RkBr-YovNW35hPxkZsUp8CbIqrnVqFrKAaDO1OCjO_7YSiqI3MdUuhczI4bY3eZiU8p4SmDzZ_fMXregaQzy2G3MjSma7gm2SEvIoCtl1uauwuDWLl0ISvZQU9mSpOIUpVc3Nr7p5CTg0DQP26_Z7kkPn4bI_8qUBi0L2OedZvU1SR1f0g2GFcut4inGo4Kduwx8zuDV4uY8EZzKja7ZXM7f1fP-aLxeaejiJm79xoRYKkD4fijEsioCE2niNPLxC"/>
          </div>
          <div className="hidden md:block md:col-span-2 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] overflow-hidden group relative">
            <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Bedroom" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqqH-MbTiX1_gpQo3Hq4ssPqBPoCDD1UJCcQCtR-QCGgPTeVsP32-BhoV_TA4ACbW3Q_jNZcqkbCLSYSgZxEiBecYLWA711_cPtJm0GuUTEuoPyBkzR-wnKsS6Gj2-vsPUNCMCnlc4yrcJP8DXQU5TQ4pc5JmAE-yM79CcMNlVGX_ryx0t-bn5FHhaK16mE6-w09Z0kvU8RC05sZHvBWWDV8gtzT2xbq8RviyplKpGyc87w1dktf3eAfDqiIdh0sbeQJrv1q2kCVeB"/>
            <button className="absolute bottom-6 right-6 bg-white border-[3px] border-[#1a1c1c] px-4 py-2 font-sans font-bold text-[14px] shadow-[2px_2px_0_0_#1a1c1c] flex items-center gap-3 cursor-pointer hover:bg-[#e2e2e2] transition-colors active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
              <span className="material-symbols-outlined text-[16px] md:text-[20px]">grid_view</span>
              Lihat 12 Foto
            </button>
          </div>
        </section>

        {/* Main Info & Booking Sticky */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 relative">
          {/* Left: Description & Details */}
          <div className="lg:col-span-2 space-y-16">
            
            {/* Description Section */}
            <section>
              <div className="bg-[#e2e2e2] p-3 border-[3px] border-[#1a1c1c] mb-6 inline-block">
                <h2 className="font-display text-[20px] md:text-[24px] font-bold">Deskripsi</h2>
              </div>
              <div className="bg-white p-4 md:p-6 md:p-8 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] relative overflow-hidden">
                {/* Playful Accents */}
                <div className="absolute -top-4 -right-4 opacity-10 pointer-events-none">
                  <span className="material-symbols-outlined text-[120px]" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
                </div>
                <p className="font-sans text-[14px] md:text-[16px] text-[#1a1c1c] leading-relaxed relative z-10">
                  Kontrakan Petak Melati menawarkan hunian yang nyaman dan strategis di jantung kota Cikarang. Cocok bagi pekerja industri maupun pasangan muda. Unit ini didesain dengan sirkulasi udara yang baik dan pencahayaan maksimal untuk memastikan kenyamanan Anda selama tinggal. Berada di lingkungan yang aman dengan akses mudah ke area komersial.
                </p>
              </div>
            </section>

            {/* Facilities Grid */}
            <section>
              <div className="bg-[#008644] p-3 border-[3px] border-[#1a1c1c] mb-6 inline-block">
                <h2 className="font-display text-[20px] md:text-[24px] font-bold text-white">Fasilitas Utama</h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
                <div className="bg-white border-[3px] border-[#1a1c1c] p-4 md:p-6 flex flex-col items-center gap-3 shadow-[2px_2px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] transition-all">
                  <span className="material-symbols-outlined text-[#6b38d4] text-4xl">water_drop</span>
                  <span className="font-sans font-bold text-[14px]">Air Bersih</span>
                </div>
                <div className="bg-white border-[3px] border-[#1a1c1c] p-4 md:p-6 flex flex-col items-center gap-3 shadow-[2px_2px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] transition-all">
                  <span className="material-symbols-outlined text-[#6b38d4] text-4xl">bolt</span>
                  <span className="font-sans font-bold text-[14px]">Listrik 900W</span>
                </div>
                <div className="bg-white border-[3px] border-[#1a1c1c] p-4 md:p-6 flex flex-col items-center gap-3 shadow-[2px_2px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] transition-all">
                  <span className="material-symbols-outlined text-[#6b38d4] text-4xl">bathtub</span>
                  <span className="font-sans font-bold text-[14px]">KM Dalam</span>
                </div>
                <div className="bg-white border-[3px] border-[#1a1c1c] p-4 md:p-6 flex flex-col items-center gap-3 shadow-[2px_2px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] transition-all">
                  <span className="material-symbols-outlined text-[#6b38d4] text-4xl">cooking</span>
                  <span className="font-sans font-bold text-[14px]">Dapur Mini</span>
                </div>
                <div className="bg-white border-[3px] border-[#1a1c1c] p-4 md:p-6 flex flex-col items-center gap-3 shadow-[2px_2px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] transition-all">
                  <span className="material-symbols-outlined text-[#6b38d4] text-4xl">moped</span>
                  <span className="font-sans font-bold text-[14px]">Parkir Motor</span>
                </div>
              </div>
            </section>

            {/* Information Section */}
            <section>
              <div className="bg-[#fcdf46] p-3 border-[3px] border-[#1a1c1c] mb-6 inline-block shadow-[2px_2px_0_0_#1a1c1c]">
                <h2 className="font-display text-[20px] md:text-[24px] font-bold">Informasi Unit</h2>
              </div>
              <div className="bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c]">
                <div className="flex justify-between p-4 md:p-6 border-b-[3px] border-[#1a1c1c]">
                  <span className="font-sans font-bold text-[14px] text-[#7b7486]">Luas Unit</span>
                  <span className="font-sans text-[14px] md:text-[16px] font-bold">24 m² (3x8)</span>
                </div>
                <div className="flex justify-between p-4 md:p-6 border-b-[3px] border-[#1a1c1c]">
                  <span className="font-sans font-bold text-[14px] text-[#7b7486]">Tipe Kontrakan</span>
                  <span className="font-sans text-[14px] md:text-[16px] font-bold">Petak (3 Ruangan)</span>
                </div>
                <div className="flex justify-between p-4 md:p-6 border-b-[3px] border-[#1a1c1c]">
                  <span className="font-sans font-bold text-[14px] text-[#7b7486]">Tahun Dibangun</span>
                  <span className="font-sans text-[14px] md:text-[16px] font-bold">2022</span>
                </div>
                <div className="flex justify-between p-4 md:p-6">
                  <span className="font-sans font-bold text-[14px] text-[#7b7486]">Minimal Sewa</span>
                  <span className="font-sans text-[14px] md:text-[16px] font-bold">3 Bulan</span>
                </div>
              </div>
            </section>

            {/* Location / Map */}
            <section>
              <div className="bg-[#6b38d4] p-3 border-[3px] border-[#1a1c1c] mb-6 inline-block shadow-[2px_2px_0_0_#1a1c1c]">
                <h2 className="font-display text-[20px] md:text-[24px] font-bold text-white">Lokasi</h2>
              </div>
              <div className="h-[300px] w-full border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] relative bg-[#eeeeee] overflow-hidden">
                <img className="w-full h-full object-cover grayscale opacity-80" alt="Map" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDD_6niAQF6_rnkZNA0DfirgQvVZiHYMJlPNxjRssxtoGBxXo_ouYiRdRZvSKPVelg7x2dwe0_Nl7fmlGhYBMqIsjNDovCj384rgmngRWXmVRxnXYlX5afJM-qvn4G4WthZIkmoQARRssYH9BqF5uHLnui6P664bu_kwCqnSlvG3HxGGyQllo4t0wXvIdy9xScsNfPUTLv6fLPuunqyVcf8McuVHFMUl01HalzIL7xY38e6TIQRjT_ExW4sxECyvsrmAiWYweThwqzB"/>
                
                {/* Fake marker */}
                <div className="absolute top-1/2 left-1/2 -mt-4 -ml-4 w-8 h-8 bg-red-500 rounded-full border-2 border-black flex justify-center items-center">
                   <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>

                <div className="absolute top-6 left-6 bg-white border-[3px] border-[#1a1c1c] p-3 shadow-[2px_2px_0_0_#1a1c1c] flex items-center gap-3">
                  <span className="material-symbols-outlined text-[#6b38d4]">directions</span>
                  <span className="font-sans font-bold text-[14px]">Jalan Melati No. 45, Cikarang Selatan</span>
                </div>
              </div>
            </section>

            {/* Reviews Section */}
            <section>
              <div className="bg-[#e2e2e2] p-3 border-[3px] border-[#1a1c1c] mb-6 inline-block">
                <h2 className="font-display text-[20px] md:text-[24px] font-bold">Ulasan (4)</h2>
              </div>
              <div className="space-y-6">
                <div className="bg-white p-4 md:p-6 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c]">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#8455ef] border-[2px] border-[#1a1c1c] flex items-center justify-center text-white font-bold font-sans">R</div>
                      <span className="font-sans font-bold text-[14px]">Rahmat Hidayat</span>
                    </div>
                    <div className="flex text-[#6d5e00] gap-1">
                      <span className="material-symbols-outlined text-[14px] md:text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="material-symbols-outlined text-[14px] md:text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="material-symbols-outlined text-[14px] md:text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="material-symbols-outlined text-[14px] md:text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="material-symbols-outlined text-[14px] md:text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    </div>
                  </div>
                  <p className="font-sans text-[14px] md:text-[16px]">Sangat puas! Kamar bersih, air lancar jaya. Pemiliknya ramah banget, kalau ada apa-apa cepat ditanggapi.</p>
                </div>
                
                <div className="bg-white p-4 md:p-6 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c]">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#006a34] border-[2px] border-[#1a1c1c] flex items-center justify-center text-white font-bold font-sans">A</div>
                      <span className="font-sans font-bold text-[14px]">Anita Sari</span>
                    </div>
                    <div className="flex text-[#6d5e00] gap-1">
                      <span className="material-symbols-outlined text-[14px] md:text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="material-symbols-outlined text-[14px] md:text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="material-symbols-outlined text-[14px] md:text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="material-symbols-outlined text-[14px] md:text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="material-symbols-outlined text-[14px] md:text-[18px]">star</span>
                    </div>
                  </div>
                  <p className="font-sans text-[14px] md:text-[16px]">Lokasi tenang dan dekat pasar. Parkiran motor aman karena ada pagar.</p>
                </div>
              </div>
            </section>
          </div>

          {/* Right: Sticky Booking Card */}
          <div className="lg:col-span-1">
            <aside className="sticky top-28 space-y-6">
              <div className="bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] overflow-hidden">
                <div className="bg-[#6b38d4] p-4 md:p-6 border-b-[3px] border-[#1a1c1c]">
                  <p className="text-white font-sans font-bold text-[14px] mb-1">Mulai dari</p>
                  <h3 className="text-white font-display text-[24px] md:text-[32px] font-bold leading-tight">Rp 850.000 <span className="font-sans font-normal text-[14px] text-[#e9ddff]">/ bulan</span></h3>
                </div>
                <div className="p-4 md:p-6 space-y-6">
                  
                  <div className="relative">
                    <select className="w-full bg-[#eeeeee] border-[3px] border-[#1a1c1c] p-4 font-sans font-bold text-[14px] cursor-pointer appearance-none shadow-[2px_2px_0_0_#1a1c1c] focus:outline-none focus:shadow-[4px_4px_0_0_#6b38d4] transition-all">
                      <option>12 Bulan (Hemat 5%)</option>
                      <option>6 Bulan</option>
                      <option>3 Bulan (Minimal)</option>
                    </select>
                    <span className="block absolute left-4 top-1 text-[10px] uppercase font-bold text-[#7b7486]">Durasi Sewa</span>
                    <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">expand_more</span>
                  </div>

                  <button onClick={() => setStep(13)} className="w-full bg-[#6b38d4] text-white py-4 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-display font-semibold text-[16px] md:text-[20px] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] transition-all active:translate-x-[4px] active:translate-y-[4px] active:shadow-none cursor-pointer">
                    Booking Sekarang
                  </button>

                  <div className="grid grid-cols-2 gap-4">
                    <button className="bg-[#fcdf46] text-[#1a1c1c] py-3 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans font-bold text-[14px] flex items-center justify-center gap-2 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] transition-all active:translate-x-[4px] active:translate-y-[4px] active:shadow-none cursor-pointer">
                      <span className="material-symbols-outlined text-[16px] md:text-[20px]">chat</span>
                      Chat Pemilik
                    </button>
                    <button className="bg-white text-[#1a1c1c] py-3 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans font-bold text-[14px] flex items-center justify-center gap-2 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] transition-all active:translate-x-[4px] active:translate-y-[4px] active:shadow-none hover:text-[#ba1a1a] hover:bg-[#ffdad6] cursor-pointer">
                      <span className="material-symbols-outlined text-[16px] md:text-[20px]">favorite</span>
                      Simpan
                    </button>
                  </div>

                  <hr className="border-t-[3px] border-[#1a1c1c] border-dashed my-4"/>
                  
                  {/* Owner Info */}
                  <button onClick={() => setStep(23)} className="w-full flex items-center gap-4 text-left cursor-pointer hover:bg-[#e9ddff] transition-colors p-3 -ml-3 rounded-md hover:shadow-[inset_0_0_0_3px_#1a1c1c]">
                    <div className="relative">
                      <div className="w-14 h-14 bg-[#e2e2e2] border-[3px] border-[#1a1c1c] rounded-full overflow-hidden">
                        <img className="w-full h-full object-cover" alt="Owner" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAIzwb7xLzOEhVYo7pRNVUS7XWUUQmKbhp1xyaz_XOlXInqXITA60pZD7Y-LSEBXrwqVuvT0o33P_kQlsb-vJ72bmYlxmd3GezhCIZWSmPiyybsl9tP-9akgPj_qFlm5Hpt3pfTCf2KKGe8N9xEP32_eZ-eohaWy4Gpc_ZVxy75_u3ficf70s-2DZcARh79hRgLOnHLBMNl01YSc6aIttg9DmK8D4F2U7_BOvqPzCIkeVN3FoecTcSmnN8b5aVCA064Cs6ShC1t5Jd"/>
                      </div>
                      <div className="absolute -bottom-1 -right-1 bg-[#006a34] text-white border-[2px] border-[#1a1c1c] rounded-full w-6 h-6 flex items-center justify-center">
                        <span className="material-symbols-outlined text-[14px]">verified</span>
                      </div>
                    </div>
                    <div>
                      <p className="font-sans font-bold text-[14px] text-[#1a1c1c]">Bapak Andi S.</p>
                      <p className="font-sans text-[12px] text-[#7b7486]">Owner Terverifikasi</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Playful Character Accent Card */}
              <div className="bg-[#e9ddff] p-4 md:p-6 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] relative overflow-hidden hidden md:block mt-6">
                <div className="z-10 relative">
                  <h4 className="font-display text-[20px] md:text-[24px] font-bold text-[#1a1c1c] mb-2">Cari Hunian Aman?</h4>
                  <p className="font-sans text-[14px] md:text-[16px] text-[#23005c] mb-6">Kontrakin bantu verifikasi semua berkas pemilik untuk keamananmu.</p>
                  <button className="bg-white border-[3px] border-[#1a1c1c] px-4 py-2 font-sans font-bold text-[14px] shadow-[2px_2px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all cursor-pointer">Pelajari Lebih Lanjut</button>
                </div>
                {/* Simple Geometric "Character" Mascot made with HTML/CSS */}
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-[#6d5e00] border-[3px] border-[#1a1c1c] rotate-12 flex items-center justify-center shadow-[4px_4px_0_0_#1a1c1c]">
                  <div className="flex gap-2">
                    <div className="w-4 h-4 bg-white rounded-full"></div>
                    <div className="w-4 h-4 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 md:py-10 px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 bg-[#fcdf46] border-t-[3px] border-[#1a1c1c] mt-16">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-display text-[20px] md:text-[24px] font-black uppercase italic text-[#1a1c1c]">Kontrakin</span>
          <p className="font-sans text-[14px] text-[#726200] font-medium">© 2024 Kontrakin Indonesia. Bold Living.</p>
        </div>
        <div className="flex gap-4 md:gap-6">
          <a href="#" className="font-sans font-bold text-[14px] md:text-[16px] text-[#1a1c1c] hover:text-[#6b38d4] hover:underline underline-offset-4 decoration-2 transition-all">About</a>
          <a href="#" className="font-sans font-bold text-[14px] md:text-[16px] text-[#1a1c1c] hover:text-[#6b38d4] hover:underline underline-offset-4 decoration-2 transition-all">Help</a>
          <a href="#" className="font-sans font-bold text-[14px] md:text-[16px] text-[#1a1c1c] hover:text-[#6b38d4] hover:underline underline-offset-4 decoration-2 transition-all">Privacy</a>
          <a href="#" className="font-sans font-bold text-[14px] md:text-[16px] text-[#1a1c1c] hover:text-[#6b38d4] hover:underline underline-offset-4 decoration-2 transition-all">Contact</a>
        </div>
      </footer>

      {/* Floating Action Button (Responsive Context) */}
      <div className="md:hidden fixed bottom-6 right-6 z-50">
        <button onClick={() => setStep(13)} className="bg-[#6b38d4] text-white p-4 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none flex items-center gap-3 transition-all cursor-pointer rounded-full">
          <span className="material-symbols-outlined text-[20px] md:text-[24px]">local_mall</span>
          <span className="font-sans font-bold text-[14px] md:text-[16px] uppercase mr-2">Booking</span>
        </button>
      </div>
    </div>
  );
}
