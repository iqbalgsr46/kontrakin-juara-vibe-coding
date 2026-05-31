import { Dispatch, SetStateAction, useState } from 'react';
import TopNavBar from './TopNavBar';

export default function TenantChat({ setStep }: { setStep: Dispatch<SetStateAction<number>> }) {
  const [selectedChat, setSelectedChat] = useState<boolean>(false);

  return (
    <div className="bg-[#f9f9f9] text-[#1a1c1c] h-screen flex flex-col font-sans selection:bg-[#6b38d4] selection:text-white overflow-hidden">
      {/* TopNavBar */}
      <TopNavBar setStep={setStep} active="Chat" />

      {/* Main Chat Layout */}
      <main className="flex flex-col md:flex-row flex-grow w-full overflow-hidden bg-[#f9f9f9]">
        
        {/* Left Sidebar - Chat List */}
        <aside className={`w-full md:w-[380px] lg:w-[420px] shrink-0 flex-col md:border-r-[3px] border-[#1a1c1c] bg-[#f9f9f9] overflow-hidden h-full ${selectedChat ? 'hidden md:flex' : 'flex'}`}>
          
          {/* Search Bar */}
          <div className="p-4 md:p-6">
            <div className="flex items-center bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] px-4 py-3 focus-within:shadow-[6px_6px_0_0_#6b38d4] focus-within:-translate-y-[2px] focus-within:-translate-x-[2px] transition-all">
              <input 
                type="text" 
                placeholder="Cari percakapan..." 
                className="flex-grow bg-transparent outline-none font-sans text-[14px] md:text-[16px] placeholder-[#7b7486] text-[#1a1c1c]"
              />
              <span className="material-symbols-outlined text-[#1a1c1c] font-bold">search</span>
            </div>
          </div>

          {/* Chat List Items */}
          <div className="flex-grow overflow-y-auto px-4 md:px-6 pb-6 flex flex-col gap-4">
            
            {/* Active Chat Item */}
            <div onClick={() => setSelectedChat(true)} className="bg-[#e9ddff] border-[3px] border-[#1a1c1c] shadow-[6px_6px_0_0_#1a1c1c] p-4 flex gap-4 cursor-pointer relative transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0_0_#1a1c1c]">
              <div className="relative shrink-0">
                <div className="w-14 h-14 border-[3px] border-[#1a1c1c] bg-[#e2e2e2] overflow-hidden">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAB9tMh6u52k9Yt7LwJ7xR4wGj4T8OqXy4E1lq_h3K_yR4Iu_W_e4R3C1mXvUuX6S3P_lJk6Z4B_O1H_J8XyH7K4W7C5c-F5f8x0G8a3b8N_T2r_C0s4Qx4B6N_K4K_J4J9Q4I4G8G4" alt="Bapak Andi" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#6dfe9c] border-[2px] border-[#1a1c1c] rounded-full"></div>
              </div>
              <div className="flex-grow flex flex-col justify-center min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-display font-bold text-[14px] md:text-[18px] text-[#1a1c1c] truncate">Bapak Andi</h3>
                  <span className="font-sans font-bold text-[12px] text-[#1a1c1c]">14:20</span>
                </div>
                <p className="font-sans font-bold text-[12px] text-[#6b38d4] truncate">Kontrakan Petak Melati</p>
                <p className="font-sans text-[14px] text-[#494454] truncate">Bisa survei besok jam 10?</p>
              </div>
              <div className="absolute top-1/2 -translate-y-1/2 right-4 flex items-center justify-center w-6 h-6 bg-[#6b38d4] text-white border-[2px] border-[#1a1c1c] rounded-full font-sans font-bold text-[12px]">
                3
              </div>
            </div>

            {/* Inactive Chat Item 1 */}
            <div onClick={() => setSelectedChat(true)} className="bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 flex gap-4 cursor-pointer transition-all hover:bg-[#e2e2e2]">
              <div className="relative shrink-0">
                <div className="w-14 h-14 border-[3px] border-[#1a1c1c] bg-[#ffe24c] overflow-hidden flex items-end justify-center">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2eFw4_s4t5v_z7z_Q9wYq1L4U3c-C6X9N8_L_C8k_s3G9R4Q3C7Z8_S9M7m9s_Y7W3T3L9s3M_H8N3Q7T7N8H3w_K3L_F7G8x9G7c3_z4s8Y3T3P3C_z_T7R3e4s3T9W_W3G4S9R7W8L7H4N8G" alt="Ibu Siti" className="w-[85%] h-[85%] object-cover" />
                </div>
              </div>
              <div className="flex-grow flex flex-col justify-center min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-display font-bold text-[14px] md:text-[18px] text-[#1a1c1c] truncate">Ibu Siti</h3>
                  <span className="font-sans font-bold text-[12px] text-[#494454]">Kemarin</span>
                </div>
                <p className="font-sans font-bold text-[12px] text-[#494454] truncate">Kost Putri Mawar</p>
                <p className="font-sans text-[14px] text-[#494454] truncate">Baik, saya tunggu pembayarannya.</p>
              </div>
            </div>

            {/* Inactive Chat Item 2 */}
            <div onClick={() => setSelectedChat(true)} className="bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 flex gap-4 cursor-pointer transition-all hover:bg-[#e2e2e2]">
              <div className="relative shrink-0">
                <div className="w-14 h-14 border-[3px] border-[#1a1c1c] bg-[#ffdad6] overflow-hidden flex items-end justify-center">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9s4s9T8_N4K4W9Y4N4K9w_M9R_s4_C_H4K9G9Y_T4G4X3N4G3T_K9M_G4S9K9C3M3L3H_S8Q3W9H_T9L4H3_N_N9_L8_Y8K8s9R8M9" alt="Mas Eko" className="w-[85%] h-[85%] object-cover" />
                </div>
              </div>
              <div className="flex-grow flex flex-col justify-center min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-display font-bold text-[14px] md:text-[18px] text-[#1a1c1c] truncate">Mas Eko</h3>
                  <span className="font-sans font-bold text-[12px] text-[#494454]">Senin</span>
                </div>
                <p className="font-sans font-bold text-[12px] text-[#494454] truncate">Paviliun Setiabudi</p>
                <p className="font-sans text-[14px] text-[#494454] truncate">Kunci sudah di titip ke satpam.</p>
              </div>
            </div>

            {/* Empty State / Watermark in sidebar */}
            <div className="mt-auto pt-10 pb-4 flex flex-col items-center justify-center opacity-20 pointer-events-none">
              <span className="material-symbols-outlined text-[64px] mb-2">forum</span>
              <span className="font-display font-black text-[20px] md:text-[24px] tracking-widest uppercase">Ayo Ngobrol!</span>
            </div>

          </div>
        </aside>

        {/* Right Content - Chat Window */}
        <section className={`flex-grow flex-col bg-white relative h-full ${selectedChat ? 'flex' : 'hidden md:flex'}`}>
          
          {/* Background Pattern */}
          <div className="absolute inset-0 z-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1a1c1c 1.5px, transparent 1.5px)', backgroundSize: '24px 24px', opacity: 0.8 }}></div>

          {/* Chat Header */}
          <div className="relative z-10 bg-white border-b-[3px] border-[#1a1c1c] p-3 md:p-4 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-2 md:gap-4 min-w-0">
              <button 
                onClick={() => setSelectedChat(false)} 
                className="md:hidden w-8 h-8 flex items-center justify-center border-[2px] border-[#1a1c1c] bg-white active:bg-[#e2e2e2] shrink-0"
              >
                <span className="material-symbols-outlined text-[#1a1c1c] font-bold text-[18px]">arrow_back</span>
              </button>
              <div className="relative shrink-0">
                <div className="w-10 h-10 md:w-14 md:h-14 border-[2px] md:border-[3px] border-[#1a1c1c] bg-[#e2e2e2] overflow-hidden">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAB9tMh6u52k9Yt7LwJ7xR4wGj4T8OqXy4E1lq_h3K_yR4Iu_W_e4R3C1mXvUuX6S3P_lJk6Z4B_O1H_J8XyH7K4W7C5c-F5f8x0G8a3b8N_T2r_C0s4Qx4B6N_K4K_J4J9Q4I4G8G4" alt="Bapak Andi" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="flex flex-col justify-center min-w-0">
                <h2 className="font-display font-bold text-[16px] md:text-[24px] text-[#1a1c1c] leading-none mb-1 truncate">Bapak Andi</h2>
                <div className="flex items-center gap-1 font-sans font-bold text-[10px] md:text-[12px] text-[#006a34] uppercase tracking-wide">
                  <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#006a34]"></div> Online
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 md:gap-4 shrink-0 pl-2">
              <div className="hidden md:flex flex-col items-end mr-2">
                <span className="font-sans font-medium text-[12px] text-[#494454]">Sedang melihat:</span>
                <span className="font-sans font-bold text-[14px] text-[#6b38d4] uppercase tracking-wide">Kontrakan Petak Melati</span>
              </div>
              <div className="w-10 h-10 md:w-14 md:h-14 border-[2px] md:border-[3px] border-[#1a1c1c] bg-[#e2e2e2] overflow-hidden shrink-0 hidden sm:block">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdMdR63d3vIGGPwi8CjAEAPyELhQIcgeIh9TTIU7RUYVJmPjLSmUrJu_ZPMF7Yxi1BjhO7X4GQ7z2MdGzJN4odVMSsepQCNMmxN2NDltTdCZN6Ayfi8QzwzW0NHGO3TsfntmXeZAFPr4oYZc4Q7YjyLckjoN0oVcGAuqUEvGSYPHQd_Hr8j2TeN_6An_iiHqFTL2S78-s4_SgiPlF8Jx7oJbvdCZd2HPsC6MyQzmAD12oFktPWDtNLRPgVudkBaeetV3gL-I3-0NOj" alt="Property" className="w-full h-full object-cover" />
              </div>
              <button className="w-8 h-8 md:w-12 md:h-12 bg-white border-[2px] md:border-[3px] border-[#1a1c1c] flex items-center justify-center shadow-[2px_2px_0_0_#1a1c1c] md:shadow-[4px_4px_0_0_#1a1c1c] cursor-pointer hover:-translate-y-1 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all">
                <span className="material-symbols-outlined text-[#1a1c1c] font-bold text-[18px] md:text-[24px]">more_vert</span>
              </button>
            </div>
          </div>

          {/* Chat Messages Area */}
          <div className="relative z-10 flex-grow overflow-y-auto p-4 md:p-6 flex flex-col gap-4 md:gap-6">
            
            {/* Date Divider */}
            <div className="flex justify-center my-2">
              <span className="bg-white border-[3px] border-[#1a1c1c] font-sans font-bold text-[12px] text-[#1a1c1c] px-4 md:px-6 py-2 uppercase tracking-widest shadow-[4px_4px_0_0_#1a1c1c]">
                Hari Ini
              </span>
            </div>

            {/* Message Item - Incoming */}
            <div className="flex gap-2 md:gap-4 items-end max-w-[85%] self-start group">
              <div className="w-8 h-8 md:w-10 md:h-10 border-[2px] md:border-[3px] border-[#1a1c1c] bg-[#e2e2e2] overflow-hidden shrink-0 hidden sm:block">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAB9tMh6u52k9Yt7LwJ7xR4wGj4T8OqXy4E1lq_h3K_yR4Iu_W_e4R3C1mXvUuX6S3P_lJk6Z4B_O1H_J8XyH7K4W7C5c-F5f8x0G8a3b8N_T2r_C0s4Qx4B6N_K4K_J4J9Q4I4G8G4" alt="Bapak Andi" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col gap-0.5">
                <div className="bg-[#fcdf46] border-[2px] md:border-[3px] border-[#1a1c1c] p-3 md:p-4 shadow-[3px_3px_0_0_#1a1c1c] md:shadow-[6px_6px_0_0_#1a1c1c] font-sans text-[12px] md:text-[16px] text-[#1a1c1c] leading-relaxed relative">
                  {/* Speech bubble pointer */}
                  <div className="absolute top-1/2 -translate-y-1/2 -left-2 md:-left-3 w-0 h-0 border-y-[4px] md:border-y-[8px] border-y-transparent border-r-[8px] md:border-r-[12px] border-r-[#1a1c1c]"></div>
                  Halo, selamat siang. Tentu saja boleh.
                </div>
                <span className="font-sans font-bold text-[10px] md:text-[12px] text-[#494454] mt-1 ml-1">14:15</span>
              </div>
            </div>

            {/* Message Item - Outgoing */}
            <div className="flex gap-2 md:gap-4 items-end max-w-[85%] self-end group">
              <div className="flex flex-col gap-0.5 items-end">
                <div className="bg-[#6b38d4] border-[2px] md:border-[3px] border-[#1a1c1c] p-3 md:p-4 shadow-[-3px_3px_0_0_#1a1c1c] md:shadow-[-6px_6px_0_0_#1a1c1c] font-sans text-[12px] md:text-[16px] text-white leading-relaxed relative text-right">
                  {/* Speech bubble pointer */}
                  <div className="absolute top-1/2 -translate-y-1/2 -right-2 md:-right-3 w-0 h-0 border-y-[4px] md:border-y-[8px] border-y-transparent border-l-[8px] md:border-l-[12px] border-l-[#1a1c1c]"></div>
                  Besok jam 10 pagi Bapak ada waktu luang untuk menunjukkan lokasinya?
                </div>
                <span className="font-sans font-bold text-[10px] md:text-[12px] text-[#494454] mt-1 mr-1">14:18</span>
              </div>
              <div className="w-8 h-8 md:w-10 md:h-10 border-[2px] md:border-[3px] border-[#1a1c1c] bg-[#e2e2e2] overflow-hidden shrink-0 hidden sm:block">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYWKtufONP6dFzPhTKW4nRDuTGfLrCXF3l6v2iL8Hz97UDps4I-DYWNHNEDM5_RdZURqDITAwcR0VZs3mmvFjBcIzRRKU1L8qGL2FiEoQyMhDfWTsDGSl11qcijglliMwfIEJSfHnkOLhjSu2Iu1DBDzo7Bjl64b1nMgwF-CP-TIz-y8a76GglNUX6O2A2tdEt4r4r8wlqGuJExEWjcV2wgaXK5FcxES7TMkKqSraR97uxadew3xR_6IWTUiT1H9zbrwGu0kF-JOYK" alt="Me" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Message Item - Incoming */}
            <div className="flex gap-2 md:gap-4 items-end max-w-[85%] self-start group">
              <div className="w-8 h-8 md:w-10 md:h-10 border-[2px] md:border-[3px] border-[#1a1c1c] bg-[#ffe24c] rounded-full overflow-hidden shrink-0 hidden sm:block">
                {/* Yellow circle avatar placeholder in the screenshot */}
              </div>
              <div className="flex flex-col gap-0.5">
                <div className="bg-[#fcdf46] border-[2px] md:border-[3px] border-[#1a1c1c] p-3 md:p-4 shadow-[3px_3px_0_0_#1a1c1c] md:shadow-[6px_6px_0_0_#1a1c1c] font-sans text-[12px] md:text-[16px] text-[#1a1c1c] leading-relaxed relative">
                  <div className="absolute top-1/2 -translate-y-1/2 -left-2 md:-left-3 w-0 h-0 border-y-[4px] md:border-y-[8px] border-y-transparent border-r-[8px] md:border-r-[12px] border-r-[#1a1c1c]"></div>
                  Bisa survei besok jam 10? Saya sedang ada di area situ juga jam segitu.
                </div>
                <span className="font-sans font-bold text-[10px] md:text-[12px] text-[#494454] mt-1 ml-1">14:20</span>
              </div>
            </div>

          </div>

          {/* Bottom Input Area */}
          <div className="relative z-10 bg-white border-t-[3px] border-[#1a1c1c] p-4 shrink-0 shadow-[0_-4px_0_0_#1a1c1c]">
            
            {/* Quick Replies */}
            <div className="flex gap-2 md:gap-3 overflow-x-auto pb-3 md:pb-4 hide-scrollbar">
              <button className="whitespace-nowrap bg-white border-[2px] border-[#1a1c1c] px-3 md:px-4 py-1.5 md:py-2 font-sans font-bold text-[10px] md:text-[12px] text-[#1a1c1c] uppercase tracking-wider hover:bg-[#e9ddff] transition-colors cursor-pointer shrink-0">
                Apakah kontrakan masih tersedia?
              </button>
              <button className="whitespace-nowrap bg-white border-[2px] border-[#1a1c1c] px-3 md:px-4 py-1.5 md:py-2 font-sans font-bold text-[10px] md:text-[12px] text-[#1a1c1c] uppercase tracking-wider hover:bg-[#e9ddff] transition-colors cursor-pointer shrink-0">
                Bisa survei lokasi?
              </button>
              <button className="whitespace-nowrap bg-white border-[2px] border-[#1a1c1c] px-3 md:px-4 py-1.5 md:py-2 font-sans font-bold text-[10px] md:text-[12px] text-[#1a1c1c] uppercase tracking-wider hover:bg-[#e9ddff] transition-colors cursor-pointer shrink-0">
                Boleh bawa hewan peliharaan?
              </button>
            </div>

            {/* Input Box */}
            <div className="flex gap-2 md:gap-3 items-end max-w-full">
              <button className="w-10 h-10 md:w-14 md:h-14 bg-white border-[2px] md:border-[3px] border-[#1a1c1c] flex items-center justify-center shrink-0 cursor-pointer hover:bg-[#e2e2e2] transition-colors">
                <span className="material-symbols-outlined text-[#1a1c1c] font-bold text-[18px] md:text-[24px]">attach_file</span>
              </button>
              
              <div className="flex-grow flex items-center bg-white border-[2px] md:border-[3px] border-[#1a1c1c] h-10 md:h-14 px-2 md:px-4 focus-within:shadow-[2px_2px_0_0_#6b38d4] md:focus-within:shadow-[4px_4px_0_0_#6b38d4] focus-within:-translate-y-[2px] focus-within:-translate-x-[2px] transition-all min-w-0">
                <input 
                  type="text" 
                  placeholder="Ketik pesan..." 
                  className="flex-grow bg-transparent outline-none font-sans text-[12px] md:text-[16px] text-[#1a1c1c] placeholder-[#7b7486] min-w-0 w-full"
                />
                <button className="text-[#6b38d4] hover:text-[#23005c] transition-colors cursor-pointer flex items-center justify-center p-1 md:p-2 shrink-0">
                  <span className="material-symbols-outlined font-bold text-[18px] md:text-[24px]">sentiment_satisfied</span>
                </button>
              </div>

              <button className="bg-[#6b38d4] text-white border-[2px] md:border-[3px] border-[#1a1c1c] h-10 md:h-14 px-3 md:px-6 flex items-center justify-center gap-1 md:gap-2 shadow-[2px_2px_0_0_#1a1c1c] md:shadow-[4px_4px_0_0_#1a1c1c] cursor-pointer hover:-translate-y-1 hover:shadow-[3px_3px_0_0_#1a1c1c] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all shrink-0">
                <span className="hidden md:block font-sans font-bold text-[14px] md:text-[16px] uppercase tracking-wider">Kirim</span>
                <span className="material-symbols-outlined font-bold text-[16px] md:text-[20px]">send</span>
              </button>
            </div>

          </div>

        </section>
      </main>

      {/* Adding a global style for hide-scrollbar */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}
