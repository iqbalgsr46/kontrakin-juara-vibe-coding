import { Dispatch, SetStateAction, useState, useEffect } from 'react';
import TopNavBar from './TopNavBar';

export default function TenantPaymentSelection({ setStep }: { setStep: Dispatch<SetStateAction<number>> }) {
  const [selectedPayment, setSelectedPayment] = useState<string>('virtual_account');
  const [timeLeft, setTimeLeft] = useState(15 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="bg-[#f9f9f9] text-[#1a1c1c] min-h-screen font-sans selection:bg-[#fcdf46] selection:text-[#726200]">
      {/* TopNavBar */}
      <TopNavBar setStep={setStep} active="Cari" />

      <main className="max-w-[1440px] mx-auto px-4 md:px-6 py-6 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10 items-start">
          
          {/* Left Column: Selection Flow */}
          <div className="lg:col-span-8 space-y-6">
            <header className="mb-6">
              <h1 className="font-display text-[24px] md:text-[32px] md:text-[40px] font-bold text-[#1a1c1c] uppercase tracking-tight mb-2">Pilih Pembayaran</h1>
              <p className="font-sans text-[14px] md:text-[18px] text-[#494454]">Pilih metode pembayaran yang paling nyaman untukmu.</p>
            </header>

            {/* Countdown Timer */}
            <div className="border-[3px] border-[#1a1c1c] bg-[#ffdad6] p-4 flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#93000a]">schedule</span>
                <span className="font-sans font-bold text-[14px] text-[#93000a] uppercase">Selesaikan dalam:</span>
              </div>
              <div className="font-display text-[20px] md:text-[24px] font-bold text-[#93000a] tabular-nums">
                {minutes}:{seconds < 10 ? '0' : ''}{seconds}
              </div>
            </div>

            {/* Payment Methods Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {/* QRIS */}
              <button 
                onClick={() => setSelectedPayment('qris')}
                className={`group flex items-center gap-4 p-4 border-[3px] border-[#1a1c1c] text-left transition-all cursor-pointer ${selectedPayment === 'qris' ? 'bg-[#6b38d4] text-white shadow-none translate-x-[4px] translate-y-[4px]' : 'bg-white shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none'}`}
              >
                <div className={`p-3 border-[3px] border-[#1a1c1c] transition-colors ${selectedPayment === 'qris' ? 'bg-[#1a1c1c]' : 'bg-[#e8e8e8] group-hover:bg-white'}`}>
                  <span className={`material-symbols-outlined text-[24px] md:text-[32px] ${selectedPayment === 'qris' ? 'text-white' : 'text-[#1a1c1c]'}`} style={{ fontVariationSettings: "'FILL' 1" }}>qr_code_2</span>
                </div>
                <div>
                  <p className="font-sans font-bold text-[14px] uppercase mb-1">QRIS</p>
                  <p className={`font-sans text-[14px] md:text-[16px] ${selectedPayment === 'qris' ? 'text-[#e9ddff]' : 'text-[#494454]'}`}>ShopeePay, GoPay, Dana</p>
                </div>
              </button>

              {/* Virtual Account */}
              <button 
                onClick={() => setSelectedPayment('virtual_account')}
                className={`group flex items-center gap-4 p-4 border-[3px] border-[#1a1c1c] text-left transition-all cursor-pointer ${selectedPayment === 'virtual_account' ? 'bg-[#6b38d4] text-white shadow-none translate-x-[4px] translate-y-[4px]' : 'bg-white shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none'}`}
              >
                <div className={`p-3 border-[3px] border-[#1a1c1c] transition-colors ${selectedPayment === 'virtual_account' ? 'bg-[#1a1c1c]' : 'bg-[#e8e8e8] group-hover:bg-white'}`}>
                  <span className={`material-symbols-outlined text-[24px] md:text-[32px] ${selectedPayment === 'virtual_account' ? 'text-white' : 'text-[#1a1c1c]'}`} style={{ fontVariationSettings: "'FILL' 1" }}>account_balance</span>
                </div>
                <div>
                  <p className="font-sans font-bold text-[14px] uppercase mb-1">Virtual Account</p>
                  <p className={`font-sans text-[14px] md:text-[16px] ${selectedPayment === 'virtual_account' ? 'text-[#e9ddff]' : 'text-[#494454]'}`}>BCA, Mandiri, BNI, BRI</p>
                </div>
              </button>

              {/* E-Wallet */}
              <button 
                onClick={() => setSelectedPayment('ewallet')}
                className={`group flex items-center gap-4 p-4 border-[3px] border-[#1a1c1c] text-left transition-all cursor-pointer ${selectedPayment === 'ewallet' ? 'bg-[#6b38d4] text-white shadow-none translate-x-[4px] translate-y-[4px]' : 'bg-white shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none'}`}
              >
                <div className={`p-3 border-[3px] border-[#1a1c1c] transition-colors ${selectedPayment === 'ewallet' ? 'bg-[#1a1c1c]' : 'bg-[#e8e8e8] group-hover:bg-white'}`}>
                  <span className={`material-symbols-outlined text-[24px] md:text-[32px] ${selectedPayment === 'ewallet' ? 'text-white' : 'text-[#1a1c1c]'}`} style={{ fontVariationSettings: "'FILL' 1" }}>account_balance_wallet</span>
                </div>
                <div>
                  <p className="font-sans font-bold text-[14px] uppercase mb-1">E-Wallet</p>
                  <p className={`font-sans text-[14px] md:text-[16px] ${selectedPayment === 'ewallet' ? 'text-[#e9ddff]' : 'text-[#494454]'}`}>LinkAja, OVO</p>
                </div>
              </button>

              {/* Transfer Bank */}
              <button 
                onClick={() => setSelectedPayment('transfer')}
                className={`group flex items-center gap-4 p-4 border-[3px] border-[#1a1c1c] text-left transition-all cursor-pointer ${selectedPayment === 'transfer' ? 'bg-[#6b38d4] text-white shadow-none translate-x-[4px] translate-y-[4px]' : 'bg-white shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none'}`}
              >
                <div className={`p-3 border-[3px] border-[#1a1c1c] transition-colors ${selectedPayment === 'transfer' ? 'bg-[#1a1c1c]' : 'bg-[#e8e8e8] group-hover:bg-white'}`}>
                  <span className={`material-symbols-outlined text-[24px] md:text-[32px] ${selectedPayment === 'transfer' ? 'text-white' : 'text-[#1a1c1c]'}`} style={{ fontVariationSettings: "'FILL' 1" }}>payments</span>
                </div>
                <div>
                  <p className="font-sans font-bold text-[14px] uppercase mb-1">Transfer Bank</p>
                  <p className={`font-sans text-[14px] md:text-[16px] ${selectedPayment === 'transfer' ? 'text-[#e9ddff]' : 'text-[#494454]'}`}>Konfirmasi Manual</p>
                </div>
              </button>
            </div>

            {/* Illustration Content */}
            <div className="mt-10 hidden lg:block border-[3px] border-[#1a1c1c] p-4 md:p-6 bg-[#fcdf46] shadow-[4px_4px_0_0_#1a1c1c]">
              <div className="flex items-center gap-6 md:gap-10">
                <img alt="Payment Illustration" className="w-48 h-48 object-cover border-[3px] border-[#1a1c1c] bg-white shadow-[4px_4px_0_0_#1a1c1c]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzch5KAfoSIAhFgZiNluBar_mfTojeKES78S-M50kzoVUzymfLyLhJU_JI5l1zHh4Wh9wsQbH8ugeVRw0ebgTTzSdi4kWBk0Cv7Uom02cO5RKNw2XBaHktOXY-dC2mA8VFZZhev5KNwsD-MFgjuim3KyQhGfHgfSKWa7m4sII-PvQ35zVdlA4iZ5egoVoad4wssrEfKcXABMXbS14MJ0U3nyNRLdr0hAjk9DZshXx4CWYE7WIkTpJi1HvQuxIQFiKHVml-EHAmYRey"/>
                <div>
                  <h3 className="font-display text-[20px] md:text-[24px] font-bold text-[#1a1c1c] uppercase mb-2">Aman & Terpercaya</h3>
                  <p className="font-sans text-[14px] md:text-[16px] text-[#1a1c1c]">Semua transaksi di Kontrakin dilindungi oleh sistem enkripsi tingkat tinggi. Kami bekerja sama dengan payment gateway resmi Indonesia untuk menjamin keamanan dana Anda.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Summary Card */}
          <div className="lg:col-span-4 sticky top-28">
            <div className="border-[3px] border-[#1a1c1c] bg-white shadow-[4px_4px_0_0_#1a1c1c] p-4 md:p-6 space-y-6">
              <div className="bg-[#eeeeee] p-4 -mx-6 -mt-6 border-b-[3px] border-[#1a1c1c]">
                <h2 className="font-sans font-bold text-[14px] uppercase tracking-widest text-[#494454]">Ringkasan Pesanan</h2>
              </div>
              
              <div className="space-y-4">
                <div className="aspect-video w-full border-[3px] border-[#1a1c1c] overflow-hidden">
                  <img alt="Property Thumbnail" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXa1ZrEU5Jj55MttIP9fYJo1PXOMv412wq3tTye2sHlHTBnLK_Km__A0qlDADZ82zRIZeTO4cdegsqDKealk4iBjn8o7-VFQda-o1c3PJlGJu8kmncaEZ1VlG9AkunpNsMFokuf1jy8C1KU6b3gibCiR5R75NZIaP4Sln8eX1nrecbot0L_WkYcNLZB69QcrkVzqLrM-FqGUvAK8qlTi8MnMMyO7QWvLqiFAbUBCFRSWPu9-ygmUJP3DW-TV_vZNhDWYYuzGss8H5N"/>
                </div>
                <div>
                  <h3 className="font-display font-bold text-[20px] md:text-[24px] leading-tight mb-1">Graha Asri Petak C-12</h3>
                  <p className="font-sans text-[14px] md:text-[16px] text-[#494454]">Jakarta Selatan, Indonesia</p>
                </div>
              </div>

              <div className="border-t-[3px] border-[#1a1c1c] pt-4 space-y-2 text-[14px] md:text-[16px] font-sans">
                <div className="flex justify-between">
                  <span>Durasi</span>
                  <span className="font-bold">12 Bulan</span>
                </div>
                <div className="flex justify-between">
                  <span>Mulai Sewa</span>
                  <span className="font-bold">1 Feb 2025</span>
                </div>
                <div className="flex justify-between">
                  <span>Biaya Admin</span>
                  <span className="font-bold">Rp 50.000</span>
                </div>
              </div>

              <div className="bg-[#8455ef] p-4 border-[3px] border-[#1a1c1c] flex justify-between items-center text-white shadow-[4px_4px_0_0_#1a1c1c]">
                <span className="font-sans font-bold text-[14px] uppercase">Total Bayar</span>
                <span className="font-display font-bold text-[16px] md:text-[20px] md:text-[24px]">Rp 45.050.000</span>
              </div>

              <div className="space-y-3 pt-4">
                <button 
                  onClick={() => setStep(15)}
                  className="w-full py-4 bg-[#6b38d4] text-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans font-bold text-[14px] md:text-[16px] uppercase tracking-widest hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer"
                >
                  Bayar Sekarang
                </button>
                <button onClick={() => setStep(13)} className="w-full py-4 bg-white text-[#1a1c1c] border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#494454] font-sans font-bold text-[14px] md:text-[16px] uppercase tracking-widest hover:bg-[#eeeeee] transition-colors cursor-pointer active:translate-x-[4px] active:translate-y-[4px] active:shadow-none hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#494454]">
                  Kembali
                </button>
              </div>
            </div>

            {/* Promo Section */}
            <div className="mt-6 border-[3px] border-[#1a1c1c] bg-[#fcdf46] p-4 flex items-center gap-4 shadow-[4px_4px_0_0_#1a1c1c] cursor-pointer hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all">
              <span className="material-symbols-outlined text-[#726200] text-[20px] md:text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>sell</span>
              <div className="flex-1">
                <p className="font-sans font-bold text-[14px] uppercase text-[#726200] mb-1">Pakai Promo?</p>
                <p className="font-sans text-[12px] text-[#726200]">Hemat hingga Rp 1.000.000</p>
              </div>
              <span className="material-symbols-outlined text-[#726200]">chevron_right</span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 md:py-10 px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 bg-[#fcdf46] border-t-[3px] border-[#1a1c1c] mt-16 text-[#726200]">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-display text-[20px] md:text-[24px] font-black uppercase italic text-[#1a1c1c]">Kontrakin</span>
          <span className="font-sans text-[14px] text-center md:text-left">© 2024 Kontrakin Indonesia. Bold Living.</span>
        </div>
        <div className="flex gap-4 md:gap-6">
          <a className="font-sans font-bold text-[14px] md:text-[16px] hover:text-[#6b38d4] hover:underline underline-offset-4 decoration-2 transition-all cursor-pointer" href="#">About</a>
          <a className="font-sans font-bold text-[14px] md:text-[16px] hover:text-[#6b38d4] hover:underline underline-offset-4 decoration-2 transition-all cursor-pointer" href="#">Help</a>
          <a className="font-sans font-bold text-[14px] md:text-[16px] hover:text-[#6b38d4] hover:underline underline-offset-4 decoration-2 transition-all cursor-pointer" href="#">Privacy</a>
          <a className="font-sans font-bold text-[14px] md:text-[16px] hover:text-[#6b38d4] hover:underline underline-offset-4 decoration-2 transition-all cursor-pointer" href="#">Contact</a>
        </div>
      </footer>
    </div>
  );
}
