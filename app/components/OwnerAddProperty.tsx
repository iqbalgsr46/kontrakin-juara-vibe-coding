import { Dispatch, SetStateAction, useState, useRef } from 'react';
import OwnerTopNavBar from './OwnerTopNavBar';
import { useAuth } from '@/lib/auth-context';
import { db, storage } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export default function OwnerAddProperty({ setStep }: { setStep: Dispatch<SetStateAction<number>> }) {
  const { currentUser, userProfile } = useAuth();
  
  const [propertyType, setPropertyType] = useState('petak');
  const [propertyName, setPropertyName] = useState('');
  const [description, setDescription] = useState('');

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');
  
  const [price, setPrice] = useState('');
  const [paymentCycle, setPaymentCycle] = useState('bulan');
  const [totalUnits, setTotalUnits] = useState('');
  const [availableUnits, setAvailableUnits] = useState('');

  const [facilities, setFacilities] = useState<string[]>(['Air Gratis']);
  const [photos, setPhotos] = useState<File[]>([]);
  const [photoPreviews, setPhotoPreviews] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const toggleFacility = (fac: string) => {
    if (facilities.includes(fac)) {
      setFacilities(facilities.filter(f => f !== fac));
    } else {
      setFacilities([...facilities, fac]);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      setPhotos([...photos, ...selectedFiles]);
      
      const newPreviews = selectedFiles.map(file => URL.createObjectURL(file));
      setPhotoPreviews([...photoPreviews, ...newPreviews]);
    }
  };

  const removePhoto = (index: number) => {
    const newPhotos = [...photos];
    newPhotos.splice(index, 1);
    setPhotos(newPhotos);
    
    const newPreviews = [...photoPreviews];
    URL.revokeObjectURL(newPreviews[index]);
    newPreviews.splice(index, 1);
    setPhotoPreviews(newPreviews);
  };

  const availableFacilities = ['Air Gratis', 'Listrik Token', 'K.Mandi Dalam', 'Dapur', 'Parkir Motor', 'AC', 'WiFi'];

  const validateForm = () => {
    if (!propertyName.trim()) return 'Nama kontrakan wajib diisi.';
    if (!address.trim()) return 'Alamat wajib diisi.';
    if (!city.trim()) return 'Kota wajib diisi.';
    
    const numPrice = Number(price);
    if (isNaN(numPrice) || numPrice <= 0) return 'Harga harus berupa angka lebih dari 0.';
    
    const numTotal = Number(totalUnits);
    if (isNaN(numTotal) || numTotal <= 0) return 'Total unit harus berupa angka lebih dari 0.';
    
    const numAvailable = Number(availableUnits);
    if (isNaN(numAvailable) || numAvailable < 0) return 'Available unit harus berupa angka valid.';
    if (numAvailable > numTotal) return 'Available unit tidak boleh melebihi Total unit.';

    return null;
  };

  const handleSave = async (intendedStatus: 'active' | 'draft' | 'full') => {
    if (!currentUser) return;
    
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      window.scrollTo(0, 0);
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      let finalStatus = intendedStatus;
      const numAvailable = Number(availableUnits);
      if (finalStatus !== 'draft' && numAvailable === 0) {
        finalStatus = 'full';
      }
      if (finalStatus === 'full') {
        setAvailableUnits('0');
      }

      // Upload photos
      const photosList: string[] = [];
      const photoPaths: string[] = [];
      
      for (const file of photos) {
        const path = `properties/${currentUser.uid}/${Date.now()}_${file.name}`;
        const fileRef = ref(storage, path);
        await uploadBytes(fileRef, file);
        const url = await getDownloadURL(fileRef);
        photosList.push(url);
        photoPaths.push(path);
      }

      const propertyData = {
        ownerId: currentUser.uid,
        createdBy: currentUser.uid,
        name: propertyName,
        description,
        type: propertyType,
        address,
        city,
        zipCode,
        price: Number(price),
        paymentCycle,
        totalUnits: Number(totalUnits),
        availableUnits: finalStatus === 'full' ? 0 : Number(availableUnits),
        facilities,
        photos: photosList,
        photoPaths: photoPaths,
        coverPhoto: photosList.length > 0 ? photosList[0] : '',
        status: finalStatus,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      await addDoc(collection(db, 'properties'), propertyData);
      
      // Cleanup previews
      photoPreviews.forEach(preview => URL.revokeObjectURL(preview));
      
      setStep(26); // Go back to properties list
    } catch (err: any) {
      setError(err.message || 'Terjadi kesalahan saat menyimpan properti.');
    } finally {
      setIsSubmitting(false);
    }
  };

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
          
          .brutal-grid-bg {
            background-color: #f9f9f9;
            background-image: linear-gradient(#cbc3d7 2px, transparent 2px), linear-gradient(90deg, #cbc3d7 2px, transparent 2px);
            background-size: 40px 40px;
          }
        `}
      </style>
      <div className="brutal-grid-bg text-[#1a1c1c] font-sans min-h-screen flex flex-col selection:bg-[#6b38d4] selection:text-white overflow-hidden">
        <OwnerTopNavBar setStep={setStep} active="Properti" />

        <main className="max-w-[1440px] mx-auto px-4 md:px-6 py-8 w-full flex-grow space-y-8 relative z-10">
          
          {/* Error Alert */}
          {error && (
            <div className="bg-[#ffdad6] border-[4px] border-[#ba1a1a] shadow-[4px_4px_0_0_#ba1a1a] p-4 flex items-center gap-3 animate-slide-up">
              <span className="material-symbols-outlined text-[#ba1a1a] text-[24px]">error</span>
              <p className="font-sans font-bold text-[14px] text-[#410002]">{error}</p>
            </div>
          )}

          {/* Banner */}
          <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] p-6 md:p-10 relative overflow-hidden flex flex-col md:flex-row justify-between items-center opacity-0 animate-slide-up">
            <div className="md:w-2/3 relative z-10 flex flex-col gap-2 mb-6 md:mb-0">
              <button onClick={() => setStep(26)} disabled={isSubmitting} className="w-fit flex items-center gap-2 bg-white text-[#1a1c1c] px-4 py-2 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] hover:bg-[#f3f3f4] transition-all cursor-pointer font-sans font-bold text-[12px] uppercase mb-2 disabled:opacity-50">
                <span className="material-symbols-outlined text-[16px]">arrow_back</span> Kembali ke Properti
              </button>
              <h1 className="font-display text-[32px] md:text-[40px] font-black tracking-tight text-[#1a1c1c]">
                Tambah Kontrakan
              </h1>
              <p className="font-sans text-[16px] text-[#494454] max-w-lg">
                Lengkapi informasi kontrakan kamu agar menarik minat calon penyewa.
              </p>
            </div>
            
            <div className="md:w-1/3 flex justify-end">
              <div className="w-48 md:w-56 bg-[#f9f9f9] border-[4px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] overflow-hidden -rotate-2 hover:rotate-2 transition-transform duration-300">
                <img 
                  src="/ticket_illustration.png" 
                  alt="Illustration" 
                  className="w-full h-auto object-cover"
                  onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1542621334-a254cf47733d?w=400&h=300&fit=crop" }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 opacity-0 animate-slide-up stagger-1">
            
            {/* Left Column: Form Fields */}
            <div className="lg:col-span-2 space-y-8">
              
              <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c]">
                {/* Header */}
                <div className="bg-[#006a34] text-white border-b-[4px] border-[#1a1c1c] p-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[24px]">home</span>
                  <h2 className="font-display font-bold text-[20px]">1. Informasi Dasar</h2>
                </div>
                
                {/* Body */}
                <div className="p-6 md:p-8 space-y-6">
                  
                  {/* Nama Kontrakan */}
                  <div className="space-y-2">
                    <label className="block font-sans font-bold text-[14px] uppercase tracking-wider text-[#1a1c1c]">Nama Kontrakan <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      placeholder="Contoh: Kontrakan Haji Mamat Pintu 1"
                      className="w-full h-[56px] px-4 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans text-[16px] focus:outline-none focus:shadow-[6px_6px_0_0_#6b38d4] focus:border-[#6b38d4] transition-all"
                      value={propertyName}
                      onChange={(e) => setPropertyName(e.target.value)}
                    />
                  </div>

                  {/* Deskripsi */}
                  <div className="space-y-2">
                    <label className="block font-sans font-bold text-[14px] uppercase tracking-wider text-[#1a1c1c]">Deskripsi</label>
                    <textarea 
                      placeholder="Deskripsikan kelebihan kontrakanmu..."
                      className="w-full h-[120px] p-4 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans text-[16px] focus:outline-none focus:shadow-[6px_6px_0_0_#6b38d4] focus:border-[#6b38d4] transition-all resize-none"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    ></textarea>
                  </div>

                  {/* Tipe Properti */}
                  <div className="space-y-2">
                    <label className="block font-sans font-bold text-[14px] uppercase tracking-wider text-[#1a1c1c]">Tipe Properti</label>
                    <div className="flex flex-wrap gap-4">
                      <button 
                        onClick={() => setPropertyType('petak')}
                        className={`px-6 py-3 border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] transition-all cursor-pointer ${
                          propertyType === 'petak' 
                            ? 'bg-[#6b38d4] text-white shadow-[4px_4px_0_0_#1a1c1c] -translate-y-1' 
                            : 'bg-white text-[#1a1c1c] hover:bg-[#f3f3f4] hover:shadow-[2px_2px_0_0_#1a1c1c]'
                        }`}
                      >
                        Petak
                      </button>
                      <button 
                        onClick={() => setPropertyType('kamar')}
                        className={`px-6 py-3 border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] transition-all cursor-pointer ${
                          propertyType === 'kamar' 
                            ? 'bg-[#6b38d4] text-white shadow-[4px_4px_0_0_#1a1c1c] -translate-y-1' 
                            : 'bg-white text-[#1a1c1c] hover:bg-[#f3f3f4] hover:shadow-[2px_2px_0_0_#1a1c1c]'
                        }`}
                      >
                        Kamar
                      </button>
                      <button 
                        onClick={() => setPropertyType('rumah')}
                        className={`px-6 py-3 border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] transition-all cursor-pointer ${
                          propertyType === 'rumah' 
                            ? 'bg-[#6b38d4] text-white shadow-[4px_4px_0_0_#1a1c1c] -translate-y-1' 
                            : 'bg-white text-[#1a1c1c] hover:bg-[#f3f3f4] hover:shadow-[2px_2px_0_0_#1a1c1c]'
                        }`}
                      >
                        Rumah Utuh
                      </button>
                    </div>
                  </div>

                </div>
              </div>

              {/* Section 2: Lokasi Properti */}
              <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c]">
                <div className="bg-[#fcdf46] text-[#211b00] border-b-[4px] border-[#1a1c1c] p-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[24px]">location_on</span>
                  <h2 className="font-display font-bold text-[20px]">2. Lokasi Properti</h2>
                </div>
                <div className="p-6 md:p-8 space-y-6">
                  {/* Alamat Lengkap */}
                  <div className="space-y-2">
                    <label className="block font-sans font-bold text-[14px] uppercase tracking-wider text-[#1a1c1c]">Alamat Lengkap <span className="text-red-500">*</span></label>
                    <textarea 
                      placeholder="Jalan, RT/RW, Patokan..."
                      className="w-full h-[100px] p-4 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans text-[16px] focus:outline-none focus:shadow-[6px_6px_0_0_#6b38d4] focus:border-[#6b38d4] transition-all resize-none"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    ></textarea>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Kota */}
                    <div className="space-y-2">
                      <label className="block font-sans font-bold text-[14px] uppercase tracking-wider text-[#1a1c1c]">Kota / Kabupaten <span className="text-red-500">*</span></label>
                      <input 
                        type="text" 
                        placeholder="Contoh: Jakarta Selatan"
                        className="w-full h-[56px] px-4 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans text-[16px] focus:outline-none focus:shadow-[6px_6px_0_0_#6b38d4] focus:border-[#6b38d4] transition-all"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                      />
                    </div>
                    {/* Kode Pos */}
                    <div className="space-y-2">
                      <label className="block font-sans font-bold text-[14px] uppercase tracking-wider text-[#1a1c1c]">Kode Pos</label>
                      <input 
                        type="text" 
                        placeholder="Contoh: 12345"
                        className="w-full h-[56px] px-4 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans text-[16px] focus:outline-none focus:shadow-[6px_6px_0_0_#6b38d4] focus:border-[#6b38d4] transition-all"
                        value={zipCode}
                        onChange={(e) => setZipCode(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 3: Harga & Detail Unit */}
              <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c]">
                <div className="bg-[#6b38d4] text-white border-b-[4px] border-[#1a1c1c] p-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[24px]">payments</span>
                  <h2 className="font-display font-bold text-[20px]">3. Harga & Detail Unit</h2>
                </div>
                <div className="p-6 md:p-8 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Harga */}
                    <div className="space-y-2">
                      <label className="block font-sans font-bold text-[14px] uppercase tracking-wider text-[#1a1c1c]">Harga Sewa <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 font-sans font-bold text-[16px] text-[#494454]">Rp</span>
                        <input 
                          type="number" 
                          placeholder="1500000"
                          className="w-full h-[56px] pl-12 pr-4 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans text-[16px] focus:outline-none focus:shadow-[6px_6px_0_0_#6b38d4] focus:border-[#6b38d4] transition-all"
                          value={price}
                          onChange={(e) => setPrice(e.target.value)}
                        />
                      </div>
                    </div>
                    {/* Siklus */}
                    <div className="space-y-2">
                      <label className="block font-sans font-bold text-[14px] uppercase tracking-wider text-[#1a1c1c]">Siklus Pembayaran</label>
                      <select 
                        className="w-full h-[56px] px-4 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans text-[16px] focus:outline-none focus:shadow-[6px_6px_0_0_#6b38d4] focus:border-[#6b38d4] transition-all appearance-none cursor-pointer"
                        value={paymentCycle}
                        onChange={(e) => setPaymentCycle(e.target.value)}
                      >
                        <option value="bulan">Per Bulan</option>
                        <option value="tahun">Per Tahun</option>
                        <option value="fleksibel">Bebas (Fleksibel)</option>
                      </select>
                    </div>
                    {/* Total Unit */}
                    <div className="space-y-2">
                      <label className="block font-sans font-bold text-[14px] uppercase tracking-wider text-[#1a1c1c]">Jumlah Total Unit <span className="text-red-500">*</span></label>
                      <input 
                        type="number" 
                        placeholder="Contoh: 10"
                        className="w-full h-[56px] px-4 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans text-[16px] focus:outline-none focus:shadow-[6px_6px_0_0_#6b38d4] focus:border-[#6b38d4] transition-all"
                        value={totalUnits}
                        onChange={(e) => setTotalUnits(e.target.value)}
                      />
                    </div>
                    {/* Available Unit */}
                    <div className="space-y-2">
                      <label className="block font-sans font-bold text-[14px] uppercase tracking-wider text-[#1a1c1c]">Unit Kosong <span className="text-red-500">*</span></label>
                      <input 
                        type="number" 
                        placeholder="Contoh: 2"
                        className="w-full h-[56px] px-4 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans text-[16px] focus:outline-none focus:shadow-[6px_6px_0_0_#6b38d4] focus:border-[#6b38d4] transition-all"
                        value={availableUnits}
                        onChange={(e) => setAvailableUnits(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 4: Fasilitas */}
              <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c]">
                <div className="bg-[#6dfe9c] text-[#00210c] border-b-[4px] border-[#1a1c1c] p-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[24px]">chair</span>
                  <h2 className="font-display font-bold text-[20px]">4. Fasilitas Tersedia</h2>
                </div>
                <div className="p-6 md:p-8">
                  <div className="flex flex-wrap gap-3">
                    {availableFacilities.map(fac => (
                      <button
                        key={fac}
                        onClick={() => toggleFacility(fac)}
                        className={`px-4 py-2 border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] transition-all cursor-pointer ${
                          facilities.includes(fac)
                            ? 'bg-[#1a1c1c] text-white shadow-[2px_2px_0_0_#1a1c1c] -translate-y-1'
                            : 'bg-white text-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c]'
                        }`}
                      >
                        {facilities.includes(fac) && <span className="material-symbols-outlined text-[14px] mr-1 align-middle">check</span>}
                        {fac}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Section 5: Foto Properti */}
              <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c]">
                <div className="bg-[#e2e2e2] text-[#1a1c1c] border-b-[4px] border-[#1a1c1c] p-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[24px]">photo_camera</span>
                  <h2 className="font-display font-bold text-[20px]">5. Foto Properti</h2>
                </div>
                <div className="p-6 md:p-8">
                  <div className="flex flex-wrap gap-4 mb-4">
                    {photoPreviews.map((preview, idx) => (
                      <div key={idx} className="relative w-24 h-24 border-[3px] border-[#1a1c1c] bg-[#e2e2e2]">
                        <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                        <button 
                          onClick={() => removePhoto(idx)}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-[#ba1a1a] text-white border-[2px] border-[#1a1c1c] rounded-full flex items-center justify-center hover:scale-110 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[12px]">close</span>
                        </button>
                      </div>
                    ))}
                  </div>

                  <input 
                    type="file" 
                    multiple 
                    accept="image/*" 
                    className="hidden" 
                    ref={fileInputRef}
                    onChange={handlePhotoUpload}
                  />
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full h-[120px] bg-[#f9f9f9] border-[3px] border-dashed border-[#1a1c1c] flex flex-col justify-center items-center gap-2 hover:bg-[#e9ddff] transition-colors cursor-pointer group"
                  >
                    <span className="material-symbols-outlined text-[32px] text-[#494454] group-hover:text-[#6b38d4] group-hover:-translate-y-1 transition-all">cloud_upload</span>
                    <span className="font-sans font-bold text-[14px] text-[#1a1c1c]">Pilih Foto dari Perangkat</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Preview */}
            <div className="lg:col-span-1 h-fit sticky top-24">
              <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c]">
                {/* Header */}
                <div className="bg-[#fcdf46] border-b-[4px] border-[#1a1c1c] p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#211b00]">
                    <span className="material-symbols-outlined text-[20px]">visibility</span>
                    <h2 className="font-display font-bold text-[18px]">Preview Listing</h2>
                  </div>
                  <span className="bg-white px-3 py-1 border-[2px] border-[#1a1c1c] font-sans font-bold text-[12px] uppercase text-[#1a1c1c] rounded-full">Live</span>
                </div>
                
                {/* Preview Content */}
                <div className="p-6 bg-[#f9f9f9]">
                  <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] flex flex-col group overflow-hidden">
                    <div className="relative h-[160px] border-b-[4px] border-[#1a1c1c] bg-[#e2e2e2] flex justify-center items-center">
                      {photoPreviews.length > 0 ? (
                        <img src={photoPreviews[0]} alt="Cover" className="w-full h-full object-cover" />
                      ) : (
                        <span className="material-symbols-outlined text-[48px] text-[#7b7486]">image</span>
                      )}
                      
                      <div className="absolute bottom-2 left-2 flex gap-2">
                        <span className="bg-[#6b38d4] text-white px-2 py-1 border-[2px] border-[#1a1c1c] font-sans font-bold text-[10px] uppercase shadow-[2px_2px_0_0_#1a1c1c]">{propertyType}</span>
                        <span className="bg-[#006a34] text-white px-2 py-1 border-[2px] border-[#1a1c1c] font-sans font-bold text-[10px] uppercase shadow-[2px_2px_0_0_#1a1c1c]">Tersedia {availableUnits}</span>
                      </div>
                    </div>
                    <div className="p-4 flex flex-col">
                      <h3 className="font-display text-[18px] font-bold text-[#1a1c1c] leading-tight mb-1 truncate">
                        {propertyName || 'Kontrakan Haji Mamat Pintu 1'}
                      </h3>
                      <p className="font-sans text-[12px] text-[#494454] flex items-center gap-1 mb-3">
                        <span className="material-symbols-outlined text-[14px]">location_on</span> {city || 'Jakarta Selatan'}
                      </p>
                      
                      <div className="border-t-[3px] border-[#1a1c1c] pt-3 mb-4">
                        <div className="font-sans font-bold text-[10px] uppercase text-[#494454]">Mulai dari</div>
                        <div className="font-display font-bold text-[24px] text-[#6b38d4]">
                          Rp {price ? parseInt(price).toLocaleString('id-ID') : '1.500.000'}<span className="text-[14px] text-[#7b7486]">/{paymentCycle}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {facilities.length > 0 ? facilities.slice(0, 3).map(fac => (
                          <span key={fac} className="bg-white border-[2px] border-[#1a1c1c] px-2 py-1 font-sans font-bold text-[10px] flex items-center gap-1 text-[#1a1c1c]">
                            {fac}
                          </span>
                        )) : (
                          <span className="text-[10px] italic text-[#7b7486]">Belum ada fasilitas...</span>
                        )}
                        {facilities.length > 3 && (
                          <span className="bg-[#f3f3f4] border-[2px] border-[#1a1c1c] px-2 py-1 font-sans font-bold text-[10px] text-[#1a1c1c]">+{facilities.length - 3}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <hr className="border-t-[4px] border-[#1a1c1c] my-8" />

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-end gap-4 opacity-0 animate-slide-up stagger-2">
            <button 
              onClick={() => setStep(26)} 
              disabled={isSubmitting}
              className="bg-white text-[#1a1c1c] px-6 py-3 border-[4px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans font-bold text-[14px] uppercase hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] hover:bg-[#f3f3f4] transition-all cursor-pointer disabled:opacity-50"
            >
              Batal
            </button>
            <button 
              onClick={() => handleSave('draft')} 
              disabled={isSubmitting}
              className="bg-[#fcdf46] text-[#1a1c1c] px-6 py-3 border-[4px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans font-bold text-[14px] uppercase hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] hover:bg-[#e2c62d] transition-all cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? 'Memproses...' : 'Simpan Draft'}
            </button>
            <button 
              onClick={() => handleSave('active')} 
              disabled={isSubmitting}
              className="bg-[#6b38d4] text-white px-8 py-3 border-[4px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans font-bold text-[14px] uppercase hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] hover:bg-[#5516be] transition-all cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? 'Memproses...' : 'Publikasikan'}
            </button>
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
