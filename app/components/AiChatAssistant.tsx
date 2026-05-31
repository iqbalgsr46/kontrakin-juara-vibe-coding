import React, { useState, useEffect, useRef } from 'react';
import { demoProperties } from '@/lib/demo-properties';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
}

export default function AiChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      text: 'Halo! Saya Kontrakin AI Assistant 👋\nAda yang bisa saya bantu untuk mencari kontrakan idamanmu hari ini?'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    "Cari kontrakan di Cikarang budget 1 juta",
    "Rekomendasikan kontrakan untuk karyawan",
    "Apa kontrakan yang unitnya masih tersedia?",
    "Jelaskan cara pakai aplikasi Kontrakin"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg: Message = { id: Date.now().toString(), sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking
    setTimeout(() => {
      const aiResponse = generateResponse(text.toLowerCase());
      const aiMsg: Message = { id: (Date.now() + 1).toString(), sender: 'ai', text: aiResponse };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1000);
  };

  const generateResponse = (input: string): string => {
    if (input.includes('cara pakai') || input.includes('cara menggunakan')) {
      return 'Untuk menggunakan Kontrakin:\n1. Pilih role kamu (Owner atau Pencari).\n2. Kalau kamu Pencari, kamu bisa langsung cari kontrakan berdasarkan lokasi atau fasilitas.\n3. Kalau kamu Owner, kamu bisa kelola propertimu di Dashboard.\nMudah banget kan?';
    }

    if (input.includes('tersedia') || input.includes('kosong') || input.includes('masih ada')) {
      const available = demoProperties.filter(p => p.availableUnits > 0);
      if (available.length > 0) {
        return `Tentu! Ada ${available.length} kontrakan yang masih tersedia. Salah satunya adalah **${available[0].name}** di ${available[0].city} dengan sisa ${available[0].availableUnits} unit. Harga sewa Rp${available[0].price.toLocaleString('id-ID')}/${available[0].paymentCycle}.`;
      }
      return 'Wah, saat ini semua kontrakan sedang penuh. Coba cek lagi nanti ya!';
    }

    if (input.includes('karyawan') || input.includes('industri') || input.includes('kerja')) {
      const karyawanProps = demoProperties.filter(p => p.description.toLowerCase().includes('karyawan') || p.description.toLowerCase().includes('industri'));
      if (karyawanProps.length > 0) {
        return `Untuk karyawan, saya sangat merekomendasikan **${karyawanProps[0].name}** di ${karyawanProps[0].city}. Lokasinya strategis dan harganya Rp${karyawanProps[0].price.toLocaleString('id-ID')}/${karyawanProps[0].paymentCycle}. Pas banget untuk pekerja!`;
      }
    }

    if (input.includes('budget') || input.includes('harga') || input.includes('murah') || input.includes('juta') || input.includes('ribu')) {
      // Extract number from input loosely
      let budget = 0;
      if (input.includes('1 juta') || input.includes('sejuta') || input.includes('satu juta')) budget = 1000000;
      else if (input.includes('500') || input.includes('gopek')) budget = 500000;
      else if (input.includes('800')) budget = 800000;
      else if (input.includes('2 juta')) budget = 2000000;
      else budget = 1000000; // default assumption

      const affordable = demoProperties.filter(p => p.price <= budget);
      if (affordable.length > 0) {
        // Sort by price ascending
        affordable.sort((a, b) => a.price - b.price);
        return `Dengan budget di bawah Rp${budget.toLocaleString('id-ID')}, saya merekomendasikan **${affordable[0].name}** di ${affordable[0].city}. Harganya cuma Rp${affordable[0].price.toLocaleString('id-ID')}/${affordable[0].paymentCycle} lho!`;
      } else {
        return `Waduh, untuk budget segitu di daerah yang kamu cari sepertinya belum ada yang cocok. Mau coba naikkan sedikit budgetnya?`;
      }
    }

    if (input.includes('cikarang')) {
      const cikarang = demoProperties.filter(p => p.city.toLowerCase().includes('cikarang'));
      if (cikarang.length > 0) {
        return `Di area Cikarang, saya punya ${cikarang.length} rekomendasi nih. Yang paling populer adalah **${cikarang[0].name}** dengan harga Rp${cikarang[0].price.toLocaleString('id-ID')}/${cikarang[0].paymentCycle}.`;
      }
    }

    if (input.includes('keluarga') || input.includes('istri') || input.includes('anak')) {
        const rumah = demoProperties.filter(p => p.type === 'rumah');
        if (rumah.length > 0) {
          return `Untuk keluarga, sebaiknya sewa rumah kontrakan. Saya merekomendasikan **${rumah[0].name}** di ${rumah[0].city}. Lingkungannya cocok untuk keluarga, harganya Rp${rumah[0].price.toLocaleString('id-ID')}/${rumah[0].paymentCycle}.`;
        }
    }

    // Default response
    return 'Menarik! Beritahu saya lebih detail tentang lokasi spesifik atau budget maksimalmu agar saya bisa berikan rekomendasi kontrakan petak terbaik. 🏡';
  };

  return (
    <>
      {/* Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="relative group">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="w-14 h-14 bg-[#6b38d4] text-white rounded-full flex items-center justify-center border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] active:translate-y-[2px] active:translate-x-[2px] active:shadow-none transition-all duration-300"
          >
            {isOpen ? (
              <span className="material-symbols-outlined text-[28px]">close</span>
            ) : (
              <span className="material-symbols-outlined text-[28px]">smart_toy</span>
            )}
          </button>
          
          {/* Badge & Tooltip */}
          {!isOpen && (
            <>
              <div className="absolute -top-2 -right-2 bg-[#fcdf46] text-[#1a1c1c] text-[10px] font-bold px-2 py-0.5 border-[2px] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] rotate-12">
                Demo AI
              </div>
              <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 w-max px-3 py-2 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] text-[12px] font-sans font-bold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                Tanya Kontrakin AI!
              </div>
            </>
          )}
        </div>
      </div>

      {/* Chat Modal */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 md:right-6 w-[calc(100vw-32px)] md:w-[400px] h-[500px] max-h-[70vh] bg-white border-[3px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] z-50 flex flex-col rounded-xl overflow-hidden animate-in slide-in-from-bottom-5">
          {/* Header */}
          <div className="bg-[#6b38d4] p-4 flex items-center gap-3 border-b-[3px] border-[#1a1c1c]">
            <div className="w-10 h-10 bg-[#fcdf46] rounded-full border-[2px] border-[#1a1c1c] flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[#1a1c1c]">smart_toy</span>
            </div>
            <div>
              <h3 className="text-white font-display font-bold text-[16px] leading-tight">Kontrakin AI Assistant</h3>
              <p className="text-[#e9ddff] text-[12px] font-sans flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#6dfe9c]"></span> Selalu Siap Membantu
              </p>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 bg-[#f9f9f9] flex flex-col gap-4 font-sans text-[14px]">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 border-[2px] border-[#1a1c1c] whitespace-pre-wrap ${
                  msg.sender === 'user' 
                    ? 'bg-[#ffe24c] rounded-t-xl rounded-bl-xl shadow-[4px_4px_0_0_#1a1c1c]' 
                    : 'bg-white rounded-t-xl rounded-br-xl shadow-[4px_4px_0_0_#1a1c1c]'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white p-3 border-[2px] border-[#1a1c1c] rounded-t-xl rounded-br-xl shadow-[4px_4px_0_0_#1a1c1c] flex gap-1 items-center">
                  <div className="w-2 h-2 bg-[#1a1c1c] rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-[#1a1c1c] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-[#1a1c1c] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="px-3 pt-2 pb-1 bg-white border-t-[3px] border-[#1a1c1c] overflow-x-auto flex gap-2 no-scrollbar">
            {quickPrompts.map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSend(prompt)}
                className="shrink-0 px-3 py-1.5 bg-[#e9ddff] text-[#5516be] border-[2px] border-[#1a1c1c] rounded-full text-[12px] font-bold hover:bg-[#d0bcff] transition-colors whitespace-nowrap"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-3 bg-white flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend(inputValue)}
              placeholder="Tanya rekomendasi kontrakan..."
              className="flex-1 border-[2px] border-[#1a1c1c] px-3 py-2 text-[14px] font-sans outline-none focus:bg-[#f9f9f9]"
            />
            <button
              onClick={() => handleSend(inputValue)}
              disabled={!inputValue.trim()}
              className="w-10 h-10 bg-[#6dfe9c] border-[2px] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] flex items-center justify-center cursor-pointer hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_#1a1c1c] active:translate-y-[2px] active:translate-x-[2px] active:shadow-none transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-[2px_2px_0_0_#1a1c1c]"
            >
              <span className="material-symbols-outlined text-[#005227]">send</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
