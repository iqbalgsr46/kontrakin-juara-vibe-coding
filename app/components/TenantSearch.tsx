import { Dispatch, SetStateAction } from 'react';
import TopNavBar from './TopNavBar';

export default function TenantSearch({ setStep }: { setStep: Dispatch<SetStateAction<number>> }) {
  return (
    <div className="bg-[#f9f9f9] text-[#1a1c1c] font-sans min-h-screen selection:bg-[#6b38d4] selection:text-white">
      <TopNavBar setStep={setStep} active="Cari" />

      <main className="max-w-[1440px] mx-auto px-4 md:px-6 py-6 md:py-10">
        {/* Hero Search Section */}
        <section className="mb-16 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 items-center">
          <div className="space-y-6">
            <h2 className="font-display text-[24px] md:text-[32px] md:text-[40px] leading-[40px] md:leading-[48px] font-bold text-[#1a1c1c]">Cari Kontrakan</h2>
            <p className="font-sans text-[14px] md:text-[18px] leading-[28px] text-[#494454] max-w-xl">Temukan kontrakan petak yang sesuai dengan kebutuhan dan budgetmu.</p>
            <div className="relative flex flex-col sm:flex-row gap-2">
              <div className="flex-grow flex border-[3px] border-[#1a1c1c] bg-white shadow-[4px_4px_0_0_#1a1c1c] focus-within:shadow-[6px_6px_0_0_#6b38d4] focus-within:-translate-y-[2px] focus-within:-translate-x-[2px] transition-all">
                <span className="material-symbols-outlined flex items-center px-4 text-[#7b7486]">search</span>
                <input className="w-full py-4 px-2 outline-none border-none font-sans text-[14px] md:text-[16px] bg-transparent" placeholder="Cari lokasi, nama kontrakan..." type="text"/>
              </div>
              <button className="bg-[#6b38d4] text-white px-6 md:px-10 py-4 font-sans font-bold text-[14px] md:text-[16px] uppercase border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer">Cari</button>
            </div>
            <div className="flex flex-wrap gap-3 pt-4 items-center">
              <span className="font-sans font-bold text-[14px]">Quick filters:</span>
              <button className="px-4 py-2 bg-[#fcdf46] border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] hover:bg-[#6d5e00] hover:text-white transition-colors cursor-pointer shadow-[2px_2px_0_0_#1a1c1c] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px]">Dekat Kampus</button>
              <button className="px-4 py-2 bg-[#008644] text-white border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] transition-colors cursor-pointer shadow-[2px_2px_0_0_#1a1c1c] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px]">Dekat Kawasan Industri</button>
              <button className="px-4 py-2 bg-white border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] hover:bg-[#e2e2e2] transition-colors cursor-pointer shadow-[2px_2px_0_0_#1a1c1c] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px]">Pasutri</button>
            </div>
          </div>
          <div className="hidden lg:flex justify-center">
            <div className="w-full max-w-md border-[3px] border-[#1a1c1c] bg-white shadow-[8px_8px_0_0_#1a1c1c] p-4 md:p-6 rotate-3 relative hover:rotate-0 transition-transform duration-300">
              <img className="w-full h-auto aspect-square object-contain" alt="Tenant searching on laptop" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGkgwMzJpGm6NLUKiIGYBOdGnhHKqd_uJWeYUt52rX7S_X00eoCAIRCu8OvwRdiVRE11MMVMNA2GMjYgc6IzGCRq5nahRGU5w3FN798IdO3E4P6zC7p8lIG_T04MEV_J79ZaeXTdNvZoF4q_hgKbJAyYEItBQwoYU61TP-LdFKoYLvvBXQR5SlkgXmlqUHBJGI5tu_hsV087l9ATzDa5ak4VZvbC2dd-HWvTXGec-69za6eeYn7nVpV4F-2fS4qw7FwOsiQa-NJ8aC"/>
              <div className="absolute -bottom-4 -left-4 bg-[#6d5e00] text-white border-[3px] border-[#1a1c1c] p-3 -rotate-6 font-display font-black uppercase text-[14px] md:text-[18px] shadow-[4px_4px_0_0_#1a1c1c]">
                Temukan Sekarang!
              </div>
            </div>
          </div>
        </section>

        {/* Filter & Content Layout */}
        <div className="flex flex-col lg:flex-row gap-6 md:gap-10">
          {/* Sidebar Filter */}
          <aside className="w-full lg:w-72 space-y-6 shrink-0">
            <div className="border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] bg-[#f3f3f4] p-4 md:p-6 sticky top-28">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-sans font-bold text-[14px] uppercase tracking-widest text-[#1a1c1c]">Filter Lanjutan</h3>
                <span className="material-symbols-outlined">tune</span>
              </div>
              <div className="space-y-8">
                <div>
                  <label className="block font-sans font-bold uppercase text-[12px] mb-2 text-[#1a1c1c]">Lokasi</label>
                  <div className="relative">
                    <select className="w-full bg-white border-[3px] border-[#1a1c1c] p-3 font-sans text-[14px] md:text-[16px] appearance-none focus:outline-none focus:border-[#6b38d4] focus:shadow-[4px_4px_0_0_#6b38d4] transition-shadow shadow-[2px_2px_0_0_#1a1c1c] cursor-pointer cursor-pointer">
                      <option>Semua Lokasi</option>
                      <option>Jakarta Selatan</option>
                      <option>Jakarta Timur</option>
                      <option>Bekasi</option>
                      <option>Tangerang</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">expand_more</span>
                  </div>
                </div>
                <div>
                  <label className="block font-sans font-bold uppercase text-[12px] mb-2 text-[#1a1c1c]">Harga (Bulan)</label>
                  <div className="space-y-3">
                    <input className="w-full accent-[#6b38d4] h-2 bg-[#cbc3d7] rounded-none appearance-none cursor-pointer border-[1px] border-black" type="range"/>
                    <div className="flex justify-between font-sans font-bold text-[12px] text-[#1a1c1c]">
                      <span>Rp 500k</span>
                      <span>Rp 3jt+</span>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block font-sans font-bold uppercase text-[12px] mb-3 text-[#1a1c1c]">Tipe Petak</label>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <div className="relative mt-1">
                        <input type="checkbox" className="appearance-none w-5 h-5 border-[3px] border-[#1a1c1c] rounded-none bg-white cursor-pointer shadow-[2px_2px_0_0_#1a1c1c] checked:bg-[#6b38d4] flex-shrink-0 peer" />
                        <span className="material-symbols-outlined absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-[14px] font-bold opacity-0 peer-checked:opacity-100 pointer-events-none">check</span>
                      </div>
                      <span className="font-sans text-[14px] md:text-[16px]">1 Ruangan</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <div className="relative mt-1">
                        <input type="checkbox" defaultChecked className="appearance-none w-5 h-5 border-[3px] border-[#1a1c1c] rounded-none bg-white cursor-pointer shadow-[2px_2px_0_0_#1a1c1c] checked:bg-[#6b38d4] flex-shrink-0 peer" />
                        <span className="material-symbols-outlined absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-[14px] font-bold opacity-0 peer-checked:opacity-100 pointer-events-none">check</span>
                      </div>
                      <span className="font-sans text-[14px] md:text-[16px]">2 Ruangan</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <div className="relative mt-1">
                        <input type="checkbox" className="appearance-none w-5 h-5 border-[3px] border-[#1a1c1c] rounded-none bg-white cursor-pointer shadow-[2px_2px_0_0_#1a1c1c] checked:bg-[#6b38d4] flex-shrink-0 peer" />
                        <span className="material-symbols-outlined absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-[14px] font-bold opacity-0 peer-checked:opacity-100 pointer-events-none">check</span>
                      </div>
                      <span className="font-sans text-[14px] md:text-[16px]">3 Ruangan</span>
                    </label>
                  </div>
                </div>
                <div>
                  <label className="block font-sans font-bold uppercase text-[12px] mb-3 text-[#1a1c1c]">Fasilitas</label>
                  <div className="flex flex-wrap gap-2">
                    <button className="px-3 py-1 border-[3px] border-[#1a1c1c] bg-white text-[12px] font-sans font-bold hover:bg-[#e9ddff] transition-colors cursor-pointer shadow-[2px_2px_0_0_#1a1c1c] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]">Kamar Mandi Dalam</button>
                    <button className="px-3 py-1 border-[3px] border-[#1a1c1c] bg-[#6b38d4] text-white text-[12px] font-sans font-bold cursor-pointer shadow-[2px_2px_0_0_#1a1c1c] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]">Parkir Motor</button>
                    <button className="px-3 py-1 border-[3px] border-[#1a1c1c] bg-white text-[12px] font-sans font-bold cursor-pointer shadow-[2px_2px_0_0_#1a1c1c] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] hover:bg-[#e2e2e2]">Listrik Token</button>
                    <button className="px-3 py-1 border-[3px] border-[#1a1c1c] bg-white text-[12px] font-sans font-bold cursor-pointer shadow-[2px_2px_0_0_#1a1c1c] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] hover:bg-[#e2e2e2]">WIFI</button>
                  </div>
                </div>
                <button className="w-full bg-[#1a1c1c] text-white py-4 font-sans font-bold text-[14px] uppercase border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1a1c1c] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all cursor-pointer">Terapkan Filter</button>
              </div>
            </div>
          </aside>

          {/* Property Grid */}
          <div className="flex-grow">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <p className="font-sans text-[14px] md:text-[16px] text-[#1a1c1c]">Menampilkan <span className="font-bold">248</span> kontrakan di Jakarta</p>
              <div className="flex items-center gap-2">
                <span className="font-sans font-bold text-[12px] uppercase text-[#1a1c1c]">URUTKAN:</span>
                <div className="relative">
                  <select className="bg-transparent border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] py-2 px-3 pr-8 focus:outline-none cursor-pointer appearance-none shadow-[2px_2px_0_0_#1a1c1c]">
                    <option>Terbaru</option>
                    <option>Harga Terendah</option>
                    <option>Harga Tertinggi</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-[14px] md:text-[18px]">expand_more</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {/* Card 1 */}
              <div className="border-[3px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] bg-white group overflow-hidden flex flex-col hover:-translate-y-2 hover:shadow-[10px_10px_0_0_#1a1c1c] transition-all">
                <div className="relative h-56 overflow-hidden border-b-[3px] border-[#1a1c1c]">
                  <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Kontrakan Petak Melati" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBO5OWoYHt-nxiPb0pQNlZJcDQ24RNXXNlcYXO35fHTl5XA263quIYStrpNHCvg42j6an5hDW0CdRTRFBPP22P3F9yoB74lAkEuD-K-w47IvE8Kxr5dPtNVBuTE3VRRpQo8yZy_Td6nbwXtqppT5M19ggZYWlw-Q2q_voiEl9a4-sebQMMvkMfCYxnPVvotXruO6NoWsCtb0WBU-ovQq4jY7SQVnXXsPyfKafK01Q8AjK3qerD9V5m9yqkHeOYYkY8IAqxssJc-kv9R"/>
                  <div className="absolute top-3 left-3 bg-[#006a34] text-white px-3 py-1 border-[3px] border-[#1a1c1c] font-sans font-bold uppercase text-[12px] shadow-[2px_2px_0_0_#1a1c1c]">Tersedia</div>
                  <button className="absolute top-3 right-3 bg-white p-2 border-[3px] border-[#1a1c1c] flex items-center justify-center cursor-pointer hover:bg-[#ffdad6] hover:text-[#ba1a1a] transition-colors shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
                    <span className="material-symbols-outlined text-[16px] md:text-[20px]">favorite_border</span>
                  </button>
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2 gap-2">
                    <h4 className="font-display text-[22px] font-bold text-[#1a1c1c] leading-tight">Kontrakan Petak Melati</h4>
                    <span className="bg-[#fcdf46] px-2 py-1 border-[3px] border-[#1a1c1c] font-sans font-bold text-[10px] italic shadow-[2px_2px_0_0_#1a1c1c] flex-shrink-0 mt-1">BARU</span>
                  </div>
                  <p className="text-[#494454] font-sans text-[14px] mb-4 flex items-center gap-1 font-medium">
                    <span className="material-symbols-outlined text-[14px] md:text-[16px]">location_on</span> Jakarta Selatan
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <div className="px-2 py-1 bg-[#f3f3f4] border-[2px] border-[#1a1c1c] flex items-center gap-1 text-[11px] font-sans font-bold text-[#1a1c1c]">
                      <span className="material-symbols-outlined text-[14px]">water_drop</span> Air Bersih
                    </div>
                    <div className="px-2 py-1 bg-[#f3f3f4] border-[2px] border-[#1a1c1c] flex items-center gap-1 text-[11px] font-sans font-bold text-[#1a1c1c]">
                      <span className="material-symbols-outlined text-[14px]">bolt</span> Listrik Token
                    </div>
                    <div className="px-2 py-1 bg-[#f3f3f4] border-[2px] border-[#1a1c1c] flex items-center gap-1 text-[11px] font-sans font-bold text-[#1a1c1c]">
                      <span className="material-symbols-outlined text-[14px]">motorcycle</span> Parkir Motor
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t-[3px] border-[#1a1c1c] border-dashed mt-auto">
                    <div>
                      <span className="block text-[10px] uppercase font-sans font-bold text-[#7b7486] mb-1">Per Bulan</span>
                      <span className="text-[22px] font-display font-black text-[#6b38d4]">Rp 1.250.000</span>
                    </div>
                    <button className="bg-white border-[3px] border-[#1a1c1c] px-4 py-2 font-sans font-bold text-[14px] shadow-[4px_4px_0_0_#1a1c1c] hover:bg-[#6b38d4] hover:text-white transition-colors cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_0_#1a1c1c]">LIHAT DETAIL</button>
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="border-[3px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] bg-white group overflow-hidden flex flex-col hover:-translate-y-2 hover:shadow-[10px_10px_0_0_#1a1c1c] transition-all">
                <div className="relative h-56 overflow-hidden border-b-[3px] border-[#1a1c1c]">
                  <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Kontrakan Harmoni" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9-cAZzu-YWIMnamGjRB-Mn4M4rneenNfwBAu1rx7P5cJHRcXbpwuqVdYUoAe9jjUQogvUQs4JqjxJSiUsAfk8dCZnEZyfcnfZXthTVrfFFrHsZM4uEUcebXefZnaU7iROHWq57CDgEu_iKz_1ngcyyOQpfizC9aLLYs4uceLQEhUQjVq8iKwt0Yx_UD-2hcSpSGkj7y-9lc7em3_X5VM2dGqa7wgbB5e8WW3nCQjiJJqwlvsbqjvSa9MMeg7ZGE1W7vihiWcYZumc"/>
                  <div className="absolute top-3 left-3 bg-[#006a34] text-white px-3 py-1 border-[3px] border-[#1a1c1c] font-sans font-bold uppercase text-[12px] shadow-[2px_2px_0_0_#1a1c1c]">Tersedia</div>
                  <button className="absolute top-3 right-3 bg-white p-2 border-[3px] border-[#1a1c1c] flex items-center justify-center cursor-pointer hover:bg-[#ffdad6] hover:text-[#ba1a1a] transition-colors shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
                    <span className="material-symbols-outlined text-[16px] md:text-[20px]">favorite_border</span>
                  </button>
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-display text-[22px] font-bold text-[#1a1c1c] leading-tight">Kontrakan Harmoni</h4>
                  </div>
                  <p className="text-[#494454] font-sans text-[14px] mb-4 flex items-center gap-1 font-medium">
                    <span className="material-symbols-outlined text-[14px] md:text-[16px]">location_on</span> Jakarta Timur
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <div className="px-2 py-1 bg-[#f3f3f4] border-[2px] border-[#1a1c1c] flex items-center gap-1 text-[11px] font-sans font-bold text-[#1a1c1c]">
                      <span className="material-symbols-outlined text-[14px]">water_drop</span> Jetpump
                    </div>
                    <div className="px-2 py-1 bg-[#f3f3f4] border-[2px] border-[#1a1c1c] flex items-center gap-1 text-[11px] font-sans font-bold text-[#1a1c1c]">
                      <span className="material-symbols-outlined text-[14px]">wifi</span> Free WiFi
                    </div>
                    <div className="px-2 py-1 bg-[#f3f3f4] border-[2px] border-[#1a1c1c] flex items-center gap-1 text-[11px] font-sans font-bold text-[#1a1c1c]">
                      <span className="material-symbols-outlined text-[14px]">motorcycle</span> Parkir Motor
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t-[3px] border-[#1a1c1c] border-dashed mt-auto">
                    <div>
                      <span className="block text-[10px] uppercase font-sans font-bold text-[#7b7486] mb-1">Per Bulan</span>
                      <span className="text-[22px] font-display font-black text-[#6b38d4]">Rp 1.500.000</span>
                    </div>
                    <button onClick={() => setStep(12)} className="bg-white border-[3px] border-[#1a1c1c] px-4 py-2 font-sans font-bold text-[14px] shadow-[4px_4px_0_0_#1a1c1c] hover:bg-[#6b38d4] hover:text-white transition-colors cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_0_#1a1c1c]">LIHAT DETAIL</button>
                  </div>
                </div>
              </div>

               {/* Card 3 */}
               <div className="border-[3px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] bg-white group overflow-hidden flex flex-col hover:-translate-y-2 hover:shadow-[10px_10px_0_0_#1a1c1c] transition-all">
                <div className="relative h-56 overflow-hidden border-b-[3px] border-[#1a1c1c]">
                  <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Kontrakan Sejahtera" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSVXujY65t3mRs_QhVz6LsPHSljeCknE0-xjOsW0wRrd0HBCJmQ1cI5cqdHdoW4mc6JXYvvH0vk9DrnDPuXltJMUUY2Cf-7bf672qXSYZ5t46UhkjdJfyjHoVqaFkuLosDOkmbmdU9jg58CMJbOLQff14YIKgk7vE295HwehOFAkQ9Eu9xaFqw_eHbUAPaKCmAzCqlzTYg-pJ2FLWX1-MWEhhgQhK6jhQ2qwfYXhPrn1ZDH4YOqBf78hO7MyHFQNA7nMr4shDcMPS5"/>
                  <div className="absolute top-3 left-3 bg-[#006a34] text-white px-3 py-1 border-[3px] border-[#1a1c1c] font-sans font-bold uppercase text-[12px] shadow-[2px_2px_0_0_#1a1c1c]">Tersedia</div>
                  <button className="absolute top-3 right-3 bg-white p-2 border-[3px] border-[#1a1c1c] flex items-center justify-center cursor-pointer hover:bg-[#ffdad6] hover:text-[#ba1a1a] transition-colors shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
                    <span className="material-symbols-outlined text-[16px] md:text-[20px]">favorite_border</span>
                  </button>
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-display text-[22px] font-bold text-[#1a1c1c] leading-tight">Kontrakan Sejahtera</h4>
                  </div>
                  <p className="text-[#494454] font-sans text-[14px] mb-4 flex items-center gap-1 font-medium">
                    <span className="material-symbols-outlined text-[14px] md:text-[16px]">location_on</span> Bekasi
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <div className="px-2 py-1 bg-[#f3f3f4] border-[2px] border-[#1a1c1c] flex items-center gap-1 text-[11px] font-sans font-bold text-[#1a1c1c]">
                      <span className="material-symbols-outlined text-[14px]">water_drop</span> Air PDAM
                    </div>
                    <div className="px-2 py-1 bg-[#f3f3f4] border-[2px] border-[#1a1c1c] flex items-center gap-1 text-[11px] font-sans font-bold text-[#1a1c1c]">
                      <span className="material-symbols-outlined text-[14px]">bolt</span> 1300 Watt
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t-[3px] border-[#1a1c1c] border-dashed mt-auto">
                    <div>
                      <span className="block text-[10px] uppercase font-sans font-bold text-[#7b7486] mb-1">Per Bulan</span>
                      <span className="text-[22px] font-display font-black text-[#6b38d4]">Rp 950.000</span>
                    </div>
                    <button onClick={() => setStep(12)} className="bg-white border-[3px] border-[#1a1c1c] px-4 py-2 font-sans font-bold text-[14px] shadow-[4px_4px_0_0_#1a1c1c] hover:bg-[#6b38d4] hover:text-white transition-colors cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_0_#1a1c1c]">LIHAT DETAIL</button>
                  </div>
                </div>
              </div>

               {/* Card 4 */}
               <div className="border-[3px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] bg-white group overflow-hidden flex flex-col hover:-translate-y-2 hover:shadow-[10px_10px_0_0_#1a1c1c] transition-all">
                <div className="relative h-56 overflow-hidden border-b-[3px] border-[#1a1c1c]">
                  <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Maju Jaya House" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKspIbCk2QQLuj9iYO1knPEupDRfpiGJBK8YULWOn6enZJFrm6bRanJ_iPcJ847nQEAJxpxl88sDy2MZ4s2HqUoeH1V-31orquCUTCDHPB10045NuuUwbl9mK52bcVJWhsfTfasi2tfi5T-yZ0a1KyDusQD1-nHuwp94Sq8Q-T1t3_9_1xmS9toG8ssi0rLQdDDHuXo-Z64nMSO4pmPKohuxMIO-8ccwAgxg-vMPMivw7HahTqYWSPk1e6vmn_GknjiSlTlqU72YYt"/>
                  <div className="absolute top-3 left-3 bg-[#006a34] text-white px-3 py-1 border-[3px] border-[#1a1c1c] font-sans font-bold uppercase text-[12px] shadow-[2px_2px_0_0_#1a1c1c]">Tersedia</div>
                  <button className="absolute top-3 right-3 bg-white p-2 border-[3px] border-[#1a1c1c] flex items-center justify-center cursor-pointer hover:bg-[#ffdad6] hover:text-[#ba1a1a] transition-colors shadow-[2px_2px_0_0_#1a1c1c] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
                    <span className="material-symbols-outlined text-[16px] md:text-[20px]">favorite_border</span>
                  </button>
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-display text-[22px] font-bold text-[#1a1c1c] leading-tight">Maju Jaya House</h4>
                  </div>
                  <p className="text-[#494454] font-sans text-[14px] mb-4 flex items-center gap-1 font-medium">
                    <span className="material-symbols-outlined text-[14px] md:text-[16px]">location_on</span> Tangerang
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <div className="px-2 py-1 bg-[#f3f3f4] border-[2px] border-[#1a1c1c] flex items-center gap-1 text-[11px] font-sans font-bold text-[#1a1c1c]">
                      <span className="material-symbols-outlined text-[14px]">water_drop</span> Air Bersih
                    </div>
                    <div className="px-2 py-1 bg-[#f3f3f4] border-[2px] border-[#1a1c1c] flex items-center gap-1 text-[11px] font-sans font-bold text-[#1a1c1c]">
                      <span className="material-symbols-outlined text-[14px]">bolt</span> Token Sendiri
                    </div>
                    <div className="px-2 py-1 bg-[#f3f3f4] border-[2px] border-[#1a1c1c] flex items-center gap-1 text-[11px] font-sans font-bold text-[#1a1c1c]">
                      <span className="material-symbols-outlined text-[14px]">motorcycle</span> Parkir Luas
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t-[3px] border-[#1a1c1c] border-dashed mt-auto">
                    <div>
                      <span className="block text-[10px] uppercase font-sans font-bold text-[#7b7486] mb-1">Per Bulan</span>
                      <span className="text-[22px] font-display font-black text-[#6b38d4]">Rp 1.100.000</span>
                    </div>
                    <button onClick={() => setStep(12)} className="bg-white border-[3px] border-[#1a1c1c] px-4 py-2 font-sans font-bold text-[14px] shadow-[4px_4px_0_0_#1a1c1c] hover:bg-[#6b38d4] hover:text-white transition-colors cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_0_#1a1c1c]">LIHAT DETAIL</button>
                  </div>
                </div>
              </div>

            </div>

            {/* Pagination */}
            <div className="mt-16 flex justify-center items-center gap-3">
              <button className="w-12 h-12 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] flex items-center justify-center cursor-pointer hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all rounded-sm">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button className="w-12 h-12 bg-[#6b38d4] text-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] flex items-center justify-center font-sans font-bold text-[14px] md:text-[16px] cursor-default rounded-sm">1</button>
              <button className="w-12 h-12 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] flex items-center justify-center cursor-pointer hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all rounded-sm font-sans font-bold text-[14px] md:text-[16px] hover:bg-[#e2e2e2]">2</button>
              <button className="w-12 h-12 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] flex items-center justify-center cursor-pointer hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all rounded-sm font-sans font-bold text-[14px] md:text-[16px] hover:bg-[#e2e2e2]">3</button>
              <span className="px-2 font-sans font-bold text-[14px] md:text-[16px] text-[#1a1c1c]">...</span>
              <button className="w-12 h-12 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] flex items-center justify-center cursor-pointer hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all rounded-sm hover:bg-[#e2e2e2]">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 md:py-10 px-4 md:px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 bg-[#fcdf46] border-t-[3px] border-[#1a1c1c] mt-10">
        <div className="space-y-2 text-center md:text-left">
          <span className="font-display text-[20px] md:text-[24px] font-black tracking-tighter uppercase italic text-[#1a1c1c]">KONTRAKIN</span>
          <p className="font-sans text-[14px] text-[#726200] font-medium">© 2024 Kontrakin Indonesia. Bold Living.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          <a href="#" className="text-[#1a1c1c] font-sans font-bold hover:text-[#6d5e00] hover:underline decoration-2 underline-offset-4 transition-colors">About</a>
          <a href="#" className="text-[#1a1c1c] font-sans font-bold hover:text-[#6d5e00] hover:underline decoration-2 underline-offset-4 transition-colors">Help</a>
          <a href="#" className="text-[#1a1c1c] font-sans font-bold hover:text-[#6d5e00] hover:underline decoration-2 underline-offset-4 transition-colors">Privacy</a>
          <a href="#" className="text-[#1a1c1c] font-sans font-bold hover:text-[#6d5e00] hover:underline decoration-2 underline-offset-4 transition-colors">Contact</a>
        </div>
      </footer>
    </div>
  );
}
