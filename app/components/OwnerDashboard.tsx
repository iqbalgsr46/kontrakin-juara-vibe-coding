import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import OwnerTopNavBar from './OwnerTopNavBar';
import { useAuth } from '@/lib/auth-context';
import { db } from '@/lib/firebase';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { demoProperties } from '@/lib/demo-properties';

export default function OwnerDashboard({ setStep }: { setStep: Dispatch<SetStateAction<number>> }) {
  const { currentUser, userProfile } = useAuth();
  
  const [totalUnits, setTotalUnits] = useState(0);
  const [availableUnits, setAvailableUnits] = useState(0);

  useEffect(() => {
    if (!currentUser) return;

    if (currentUser.email === 'owner_demo@kontrakin.com' || currentUser.uid === 'demo-owner-uid') {
      // Use demo properties
      const ownerProps = demoProperties.filter(p => p.ownerId === 'demo_owner_1' || p.ownerName === 'Bapak Andi S.');
      let total = 0;
      let available = 0;
      ownerProps.forEach(p => {
        total += (p.totalUnits || 0);
        available += (p.availableUnits || 0);
      });
      setTotalUnits(total);
      setAvailableUnits(available);
      return;
    }

    const q = query(collection(db, 'properties'), where('ownerId', '==', currentUser.uid));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      let total = 0;
      let available = 0;
      
      snapshot.docs.forEach(doc => {
        const data = doc.data();
        total += (data.totalUnits || 0);
        available += (data.availableUnits || 0);
      });
      
      setTotalUnits(total);
      setAvailableUnits(available);
    });

    return () => unsubscribe();
  }, [currentUser]);
  return (
    <>
      <style>
        {`
          @keyframes slide-up {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-slide-up {
            animation: slide-up 0.5s ease-out forwards;
          }
          .stagger-1 { animation-delay: 0.1s; }
          .stagger-2 { animation-delay: 0.2s; }
          .stagger-3 { animation-delay: 0.3s; }
          .stagger-4 { animation-delay: 0.4s; }
          @keyframes float-smooth {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-8px) rotate(1deg); }
          }
          .hover-float-smooth:hover {
            animation: float-smooth 2s ease-in-out infinite;
          }
          @keyframes pulse-soft {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.03); }
          }
          .hover-pulse-soft:hover {
            animation: pulse-soft 1.5s ease-in-out infinite;
          }
          @keyframes gentle-swing {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(-3deg); }
            75% { transform: rotate(3deg); }
          }
          .hover-gentle-swing:hover {
            animation: gentle-swing 2.5s ease-in-out infinite;
          }
          @keyframes bg-pan {
            0% { background-position: 0px 0px; }
            100% { background-position: 40px 40px; }
          }
          .brutal-grid-bg {
            background-color: #f0f1f1;
            background-image: linear-gradient(#cbc3d7 2px, transparent 2px), linear-gradient(90deg, #cbc3d7 2px, transparent 2px);
            background-size: 40px 40px;
            animation: bg-pan 12s linear infinite;
          }
        `}
      </style>
      <div className="brutal-grid-bg text-[#1a1c1c] font-sans min-h-screen flex flex-col selection:bg-[#6b38d4] selection:text-white">
        <OwnerTopNavBar setStep={setStep} active="Dashboard" />

        <main className="max-w-[1440px] mx-auto px-4 md:px-6 py-8 w-full flex-grow space-y-8 relative z-10">
          
          {/* Welcome Banner */}
          <div className="bg-[#e9ddff] border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] p-8 md:p-12 relative overflow-hidden opacity-0 animate-slide-up">
            <div className="md:w-2/3 relative z-10 space-y-4">
              <h1 className="font-display text-[40px] md:text-[48px] font-black tracking-tight text-[#1a1c1c]">
                Halo, {userProfile?.displayName || userProfile?.email?.split('@')[0] || 'Pemilik'}!
              </h1>
              <p className="font-sans text-[16px] md:text-[18px] text-[#23005c] max-w-md">
                Selamat datang kembali. Mari pantau performa kontrakan Anda hari ini.
              </p>
              <div className="pt-4">
                <button className="bg-[#fcdf46] text-[#1a1c1c] px-8 py-3 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans font-bold text-[14px] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all duration-300 ease-out active:translate-y-[4px] active:translate-x-[4px] active:shadow-none cursor-pointer">
                  Lihat Laporan
                </button>
              </div>
            </div>
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-64 h-full hidden md:block z-10">
              <div className="absolute right-12 top-6 w-44 h-44 bg-white border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] rotate-6 overflow-hidden group cursor-pointer hover:rotate-0 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover-float-smooth">
                <img 
                  src="/owner_illustration.png" 
                  alt="Owner" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </div>
            {/* Floating Shapes */}
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#d0bcff] border-[4px] border-[#1a1c1c] rounded-full mix-blend-overlay hover-pulse-soft hidden sm:block"></div>
            <div className="absolute top-4 right-80 w-16 h-16 bg-[#fcdf46] border-[4px] border-[#1a1c1c] rotate-12 hover:rotate-[180deg] transition-all duration-700 hidden lg:block"></div>
            
            {/* Spinning decorative star */}
            <div className="absolute top-8 left-1/2 bg-[#6dfe9c] text-[#1a1c1c] w-12 h-12 border-[3px] border-[#1a1c1c] rounded-full flex items-center justify-center shadow-[4px_4px_0_0_#1a1c1c] animate-[spin_8s_linear_infinite] hover:animate-none hidden lg:flex cursor-pointer">
              <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6 opacity-0 animate-slide-up stagger-1 relative z-10">
            <div className="bg-[#e9ddff] border-[4px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 lg:p-6 flex flex-col justify-between hover:-translate-y-2 hover:shadow-[8px_8px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer hover-pulse-soft">
              <div className="flex justify-between items-start mb-4">
                <span className="font-sans font-bold text-[12px] uppercase tracking-wider text-[#23005c]">Pendapatan</span>
                <div className="w-10 h-10 bg-white border-[3px] border-[#1a1c1c] rounded-full flex items-center justify-center shadow-[2px_2px_0_0_#1a1c1c] hover-gentle-swing">
                  <span className="material-symbols-outlined text-[18px] text-[#5516be]">account_balance_wallet</span>
                </div>
              </div>
              <div>
                <div className="font-display font-black text-[28px] lg:text-[36px] leading-tight text-[#23005c]">Rp 12.5M</div>
                <div className="font-sans font-bold text-[10px] text-white bg-[#005227] border-[2px] border-[#1a1c1c] px-2 py-1 inline-flex items-center gap-1 mt-2 shadow-[2px_2px_0_0_#1a1c1c]">
                  <span className="material-symbols-outlined text-[12px]">trending_up</span> +5% Bulan Ini
                </div>
              </div>
            </div>

            <div className="bg-[#6dfe9c] border-[4px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 lg:p-6 flex flex-col justify-between hover:-translate-y-2 hover:shadow-[8px_8px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer hover-pulse-soft">
              <div className="flex justify-between items-start mb-4">
                <span className="font-sans font-bold text-[12px] uppercase tracking-wider text-[#00210c]">Total Unit</span>
                <div className="w-10 h-10 bg-white border-[3px] border-[#1a1c1c] rounded-full flex items-center justify-center shadow-[2px_2px_0_0_#1a1c1c] hover-gentle-swing">
                  <span className="material-symbols-outlined text-[18px] text-[#00210c]">apartment</span>
                </div>
              </div>
              <div className="font-display font-black text-[28px] lg:text-[36px] leading-tight text-[#00210c]">{totalUnits} Unit</div>
            </div>

            <div className="bg-[#ffdad6] border-[4px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 lg:p-6 flex flex-col justify-between hover:-translate-y-2 hover:shadow-[8px_8px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer hover-pulse-soft">
              <div className="flex justify-between items-start mb-4">
                <span className="font-sans font-bold text-[12px] uppercase tracking-wider text-[#93000a]">Unit Kosong</span>
                <div className="w-10 h-10 bg-white border-[3px] border-[#1a1c1c] rounded-full flex items-center justify-center shadow-[2px_2px_0_0_#1a1c1c] hover-gentle-swing">
                  <span className="material-symbols-outlined text-[18px] text-[#93000a]">meeting_room</span>
                </div>
              </div>
              <div className="font-display font-black text-[28px] lg:text-[36px] leading-tight text-[#93000a]">{availableUnits} Unit</div>
            </div>

            <div className="bg-[#fcdf46] border-[4px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 lg:p-6 flex flex-col justify-between hover:-translate-y-2 hover:shadow-[8px_8px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer hover-pulse-soft">
              <div className="flex justify-between items-start mb-4">
                <span className="font-sans font-bold text-[12px] uppercase tracking-wider text-[#211b00]">Tiket Aktif</span>
                <div className="w-10 h-10 bg-white border-[3px] border-[#1a1c1c] rounded-full flex items-center justify-center shadow-[2px_2px_0_0_#1a1c1c] hover-gentle-swing">
                  <span className="material-symbols-outlined text-[18px] text-[#211b00]">build</span>
                </div>
              </div>
              <div className="font-display font-black text-[28px] lg:text-[36px] leading-tight text-[#211b00]">3 Tiket</div>
            </div>

            <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 lg:p-6 flex flex-col justify-between hover:-translate-y-2 hover:shadow-[8px_8px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer hover-pulse-soft">
              <div className="flex justify-between items-start mb-4">
                <span className="font-sans font-bold text-[12px] uppercase tracking-wider text-[#1a1c1c]">Tagihan</span>
                <div className="w-10 h-10 bg-[#e2e2e2] border-[3px] border-[#1a1c1c] rounded-full flex items-center justify-center shadow-[2px_2px_0_0_#1a1c1c] hover-gentle-swing">
                  <span className="material-symbols-outlined text-[18px] text-[#1a1c1c]">receipt_long</span>
                </div>
              </div>
              <div className="font-display font-black text-[28px] lg:text-[36px] leading-tight text-[#1a1c1c]">8 Trans.</div>
            </div>
          </div>

          {/* Middle Section (Charts & Actions) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 opacity-0 animate-slide-up stagger-2 relative z-10">
            
            {/* Chart Area */}
            <div className="lg:col-span-2 bg-[#f9f9f9] border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] flex flex-col">
              <div className="border-b-[4px] border-[#1a1c1c] p-6 flex justify-between items-center bg-white">
                <h2 className="font-display text-[24px] font-bold text-[#1a1c1c]">Revenue Chart</h2>
                <button className="font-sans font-bold text-[14px] text-[#1a1c1c] bg-[#e2e2e2] border-[2px] border-[#1a1c1c] px-3 py-1 shadow-[2px_2px_0_0_#1a1c1c] flex items-center gap-1 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all cursor-pointer">
                  Bulan Ini <span className="material-symbols-outlined text-[18px]">expand_more</span>
                </button>
              </div>
              <div className="p-8 flex-grow flex items-end gap-4 h-[250px] bg-white group cursor-default">
                {/* Fake Bar Chart */}
                <div className="w-1/4 bg-[#fcdf46] border-[3px] border-[#1a1c1c] h-[30%] group-hover:h-[40%] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"></div>
                <div className="w-1/4 bg-[#e9ddff] border-[3px] border-[#1a1c1c] h-[45%] group-hover:h-[60%] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] delay-75"></div>
                <div className="w-1/4 bg-[#6dfe9c] border-[3px] border-[#1a1c1c] h-[60%] group-hover:h-[75%] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] delay-100"></div>
                <div className="w-1/4 bg-[#fcdf46] border-[3px] border-[#1a1c1c] h-[75%] group-hover:h-[85%] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] delay-150"></div>
                <div className="w-1/4 bg-[#6b38d4] border-[3px] border-[#1a1c1c] h-[95%] group-hover:h-[100%] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] delay-200"></div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-6">
              <button onClick={() => setStep(27)} className="bg-[#6b38d4] border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] p-6 flex flex-col items-center justify-center text-center gap-3 hover:-translate-y-2 hover:shadow-[12px_12px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer h-full min-h-[160px] group">
                <div className="w-14 h-14 bg-white border-[3px] border-[#1a1c1c] rounded-full flex items-center justify-center shadow-[4px_4px_0_0_#1a1c1c] group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300">
                  <span className="material-symbols-outlined text-[32px] text-[#6b38d4]">add_home</span>
                </div>
                <span className="font-sans font-bold text-[16px] text-white tracking-wide uppercase mt-2">Tambah Properti</span>
              </button>
              <button className="bg-[#fcdf46] border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] p-6 flex flex-col items-center justify-center text-center gap-3 hover:-translate-y-2 hover:shadow-[12px_12px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer h-full min-h-[160px] group">
                <div className="w-14 h-14 bg-white border-[3px] border-[#1a1c1c] rounded-full flex items-center justify-center shadow-[4px_4px_0_0_#1a1c1c] group-hover:-rotate-12 group-hover:scale-110 transition-transform duration-300">
                  <span className="material-symbols-outlined text-[32px] text-[#1a1c1c]">send_money</span>
                </div>
                <span className="font-sans font-bold text-[16px] text-[#1a1c1c] tracking-wide uppercase mt-2">Kirim Tagihan</span>
              </button>
            </div>
          </div>

          {/* Bottom Section (Activity & Tickets) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 opacity-0 animate-slide-up stagger-3 relative z-10">
            
            {/* Recent Activity */}
            <div className="lg:col-span-2 bg-[#f9f9f9] border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] flex flex-col">
              <div className="border-b-[4px] border-[#1a1c1c] p-6 bg-[#6dfe9c]">
                <h2 className="font-display text-[24px] font-bold text-[#00210c]">Aktivitas Terbaru</h2>
              </div>
              <div className="flex flex-col bg-white">
                {/* Item 1 */}
                <div className="p-4 md:p-6 border-b-[2px] border-[#1a1c1c] flex items-center justify-between hover:bg-[#e9ddff] transition-colors duration-300 cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#6dfe9c] border-[3px] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] rounded-none flex items-center justify-center shrink-0 group-hover:-rotate-6 group-hover:scale-110 transition-transform duration-300 ease-out">
                      <span className="material-symbols-outlined text-[20px] text-[#00210c]">payments</span>
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-[14px] text-[#1a1c1c]">Pembayaran Diterima</h4>
                      <p className="font-sans text-[12px] text-[#494454]">Unit A2 - Budi Santoso</p>
                    </div>
                  </div>
                  <span className="font-sans font-bold text-[12px] text-[#494454] bg-[#f9f9f9] border-[2px] border-[#1a1c1c] px-2 py-1 shadow-[2px_2px_0_0_#1a1c1c]">10 Min lalu</span>
                </div>
                {/* Item 2 */}
                <div className="p-4 md:p-6 border-b-[2px] border-[#1a1c1c] flex items-center justify-between hover:bg-[#fcdf46] transition-colors duration-300 cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#fcdf46] border-[3px] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] rounded-none flex items-center justify-center shrink-0 group-hover:rotate-6 group-hover:scale-110 transition-transform duration-300 ease-out">
                      <span className="material-symbols-outlined text-[20px] text-[#211b00]">meeting_room</span>
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-[14px] text-[#1a1c1c]">Booking Baru</h4>
                      <p className="font-sans text-[12px] text-[#494454]">Unit C1 - Siti Aminah</p>
                    </div>
                  </div>
                  <span className="font-sans font-bold text-[12px] text-[#494454] bg-[#f9f9f9] border-[2px] border-[#1a1c1c] px-2 py-1 shadow-[2px_2px_0_0_#1a1c1c]">2 Jam lalu</span>
                </div>
                {/* Item 3 */}
                <div className="p-4 md:p-6 flex items-center justify-between hover:bg-[#ffdad6] transition-colors duration-300 cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#ffdad6] border-[3px] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] rounded-none flex items-center justify-center shrink-0 group-hover:-rotate-6 group-hover:scale-110 transition-transform duration-300 ease-out">
                      <span className="material-symbols-outlined text-[20px] text-[#93000a]">build</span>
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-[14px] text-[#1a1c1c]">Tiket Keluhan Baru</h4>
                      <p className="font-sans text-[12px] text-[#494454]">Unit B3 - Atap Bocor</p>
                    </div>
                  </div>
                  <span className="font-sans font-bold text-[12px] text-[#494454] bg-[#f9f9f9] border-[2px] border-[#1a1c1c] px-2 py-1 shadow-[2px_2px_0_0_#1a1c1c]">Kemarin</span>
                </div>
              </div>
            </div>

            {/* Tickets */}
            <div className="bg-[#fcdf46] border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] flex flex-col group">
              <div className="border-b-[4px] border-[#1a1c1c] p-6 bg-[#fcdf46]">
                <h2 className="font-display text-[24px] font-bold text-[#1a1c1c] flex items-center gap-2">
                  <span className="material-symbols-outlined hover-gentle-swing">build_circle</span>
                  Tiket Keluhan
                </h2>
              </div>
              <div className="p-6 space-y-6 flex-grow bg-white">
                
                {/* Ticket 1 */}
                <div className="border-[3px] border-[#1a1c1c] p-5 relative bg-[#f9f9f9] hover:-translate-y-2 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer hover:bg-white">
                  <div className="absolute -top-3 -right-3 bg-[#ba1a1a] text-white px-3 py-1 border-[3px] border-[#1a1c1c] font-sans font-bold text-[10px] uppercase shadow-[4px_4px_0_0_#1a1c1c] rotate-6 hover-nav-wiggle">High</div>
                  <h4 className="font-sans font-bold text-[16px] text-[#1a1c1c] mb-1">Atap Bocor di Kamar Utama</h4>
                  <p className="font-sans text-[12px] text-[#494454] mb-4">Unit B3 • Dilaporkan 2 hari lalu</p>
                  <div className="text-right">
                    <span className="font-sans font-bold text-[12px] text-[#ffffff] bg-[#1a1c1c] border-[2px] border-[#1a1c1c] px-3 py-1 shadow-[2px_2px_0_0_#6b38d4] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all">Lihat Detail</span>
                  </div>
                </div>

                {/* Ticket 2 */}
                <div className="border-[3px] border-[#1a1c1c] p-5 relative bg-[#f9f9f9] hover:-translate-y-2 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer hover:bg-white">
                  <div className="absolute -top-3 -right-3 bg-[#fcdf46] text-[#1a1c1c] px-3 py-1 border-[3px] border-[#1a1c1c] font-sans font-bold text-[10px] uppercase shadow-[4px_4px_0_0_#1a1c1c] -rotate-6 hover-nav-wiggle">Med</div>
                  <h4 className="font-sans font-bold text-[16px] text-[#1a1c1c] mb-1">AC Kurang Dingin</h4>
                  <p className="font-sans text-[12px] text-[#494454] mb-4">Unit A1 • Dilaporkan 3 hari lalu</p>
                  <div className="text-right">
                    <span className="font-sans font-bold text-[12px] text-[#ffffff] bg-[#1a1c1c] border-[2px] border-[#1a1c1c] px-3 py-1 shadow-[2px_2px_0_0_#6b38d4] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all">Lihat Detail</span>
                  </div>
                </div>

              </div>
              <button className="w-full bg-[#1a1c1c] border-t-[4px] border-[#1a1c1c] p-5 font-sans font-bold text-[14px] text-white hover:bg-[#6b38d4] transition-colors duration-300 cursor-pointer text-center uppercase tracking-wider">
                Lihat Semua Tiket
              </button>
            </div>

          </div>

        </main>
        {/* Footer */}
        <footer className="w-full py-12 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8 bg-[#fcdf46] border-t-[4px] border-[#1a1c1c] mt-16 relative z-10">
          <div className="space-y-2 text-center md:text-left">
            <span className="font-display text-[32px] font-black tracking-tighter uppercase text-[#1a1c1c] italic drop-shadow-[2px_2px_0_#ffffff] hover-gentle-swing inline-block">KONTRAKIN</span>
            <div className="font-sans text-[12px] font-bold text-[#211b00] tracking-wider uppercase">
              © 2024 Kontrakin Indonesia. Bold Living.
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-[#1a1c1c] font-sans font-bold text-[14px] uppercase tracking-wide">
            <a href="#" className="hover:text-[#6b38d4] hover:-translate-y-1 transition-all duration-300 inline-block">About</a>
            <a href="#" className="hover:text-[#6b38d4] hover:-translate-y-1 transition-all duration-300 inline-block">Help</a>
            <a href="#" className="hover:text-[#6b38d4] hover:-translate-y-1 transition-all duration-300 inline-block">Privacy</a>
            <a href="#" className="hover:text-[#6b38d4] hover:-translate-y-1 transition-all duration-300 inline-block">Contact</a>
          </div>
        </footer>
      </div>
    </>
  );
}
