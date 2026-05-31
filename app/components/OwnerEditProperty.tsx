import { Dispatch, SetStateAction, useState, useEffect, useRef } from 'react';
import OwnerTopNavBar from './OwnerTopNavBar';
import { useAuth } from '@/lib/auth-context';
import { db, storage } from '@/lib/firebase';
import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';

export default function OwnerEditProperty({ 
  setStep, 
  propertyId 
}: { 
  setStep: Dispatch<SetStateAction<number>>,
  propertyId: string | null
}) {
  const { currentUser } = useAuth();
  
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

  const [facilities, setFacilities] = useState<string[]>([]);
  
  // Existing photos from firestore
  const [existingPhotos, setExistingPhotos] = useState<string[]>([]);
  const [existingPhotoPaths, setExistingPhotoPaths] = useState<string[]>([]);
  // New photos to be uploaded
  const [newPhotos, setNewPhotos] = useState<File[]>([]);
  const [newPhotoPreviews, setNewPhotoPreviews] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!propertyId || !currentUser) {
      setError('Properti tidak ditemukan.');
      setIsLoading(false);
      return;
    }

    const fetchProperty = async () => {
      try {
        const docRef = doc(db, 'properties', propertyId);
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) {
          setError('Properti tidak ditemukan.');
          return;
        }

        const data = docSnap.data();

        if (data.ownerId !== currentUser.uid) {
          setError('Anda tidak memiliki akses untuk mengedit properti ini.');
          return;
        }

        setPropertyName(data.name || '');
        setDescription(data.description || '');
        setPropertyType(data.type || 'petak');
        setAddress(data.address || '');
        setCity(data.city || '');
        setZipCode(data.zipCode || '');
        setPrice(data.price ? data.price.toString() : '');
        setPaymentCycle(data.paymentCycle || 'bulan');
        setTotalUnits(data.totalUnits ? data.totalUnits.toString() : '');
        setAvailableUnits(data.availableUnits !== undefined ? data.availableUnits.toString() : '');
        setFacilities(data.facilities || []);
        setExistingPhotos(data.photos || []);
        setExistingPhotoPaths(data.photoPaths || []);

      } catch (err) {
        console.error(err);
        setError('Gagal memuat data properti.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProperty();
  }, [propertyId, currentUser]);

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
      setNewPhotos([...newPhotos, ...selectedFiles]);
      
      const previews = selectedFiles.map(file => URL.createObjectURL(file));
      setNewPhotoPreviews([...newPhotoPreviews, ...previews]);
    }
  };

  const removeNewPhoto = (index: number) => {
    const updatedPhotos = [...newPhotos];
    updatedPhotos.splice(index, 1);
    setNewPhotos(updatedPhotos);
    
    const updatedPreviews = [...newPhotoPreviews];
    URL.revokeObjectURL(updatedPreviews[index]);
    updatedPreviews.splice(index, 1);
    setNewPhotoPreviews(updatedPreviews);
  };

  const removeExistingPhoto = async (index: number) => {
    if (!window.confirm('Hapus foto ini?')) return;
    const photoToRemove = existingPhotoPaths[index];
    
    const updatedExisting = [...existingPhotos];
    updatedExisting.splice(index, 1);
    setExistingPhotos(updatedExisting);

    const updatedPaths = [...existingPhotoPaths];
    updatedPaths.splice(index, 1);
    setExistingPhotoPaths(updatedPaths);

    // Try to delete from storage directly
    try {
      if (photoToRemove) {
        const photoRef = ref(storage, photoToRemove);
        await deleteObject(photoRef);
      }
    } catch (err) {
      console.warn('Failed to delete old photo from storage', err);
    }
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
    if (!currentUser || !propertyId) return;
    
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

      // Upload new photos
      const uploadedPhotos: string[] = [];
      const uploadedPaths: string[] = [];
      for (const file of newPhotos) {
        const path = `properties/${currentUser.uid}/${Date.now()}_${file.name}`;
        const fileRef = ref(storage, path);
        await uploadBytes(fileRef, file);
        const url = await getDownloadURL(fileRef);
        uploadedPhotos.push(url);
        uploadedPaths.push(path);
      }

      const finalPhotos = [...existingPhotos, ...uploadedPhotos];
      const finalPhotoPaths = [...existingPhotoPaths, ...uploadedPaths];

      const propertyData = {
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
        photos: finalPhotos,
        photoPaths: finalPhotoPaths,
        coverPhoto: finalPhotos.length > 0 ? finalPhotos[0] : '',
        status: finalStatus,
        updatedAt: serverTimestamp()
      };

      await updateDoc(doc(db, 'properties', propertyId), propertyData);
      
      // Cleanup previews
      newPhotoPreviews.forEach(preview => URL.revokeObjectURL(preview));
      
      setStep(26); // Go back to properties list
    } catch (err: any) {
      setError(err.message || 'Terjadi kesalahan saat menyimpan properti.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#f9f9f9] text-[#1a1c1c] font-sans">
        <p className="font-bold text-[20px]">Memuat data properti...</p>
      </div>
    );
  }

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
          
          {error && (
            <div className="bg-[#ffdad6] border-[4px] border-[#ba1a1a] shadow-[4px_4px_0_0_#ba1a1a] p-4 flex flex-col md:flex-row items-center gap-4 animate-slide-up">
              <span className="material-symbols-outlined text-[#ba1a1a] text-[32px]">error</span>
              <div className="flex-grow">
                <p className="font-sans font-bold text-[16px] text-[#410002]">{error}</p>
                {(!propertyId || error.includes('akses')) && (
                  <button onClick={() => setStep(26)} className="mt-2 bg-[#ba1a1a] text-white px-4 py-2 border-[2px] border-[#1a1c1c] font-sans font-bold text-[12px] uppercase hover:-translate-y-1 transition-transform shadow-[2px_2px_0_0_#1a1c1c]">Kembali</button>
                )}
              </div>
            </div>
          )}

          {(!error || (error && propertyId)) && (
          <>
          {/* Banner */}
          <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] p-6 md:p-10 relative overflow-hidden flex flex-col md:flex-row justify-between items-center opacity-0 animate-slide-up">
            <div className="md:w-2/3 relative z-10 flex flex-col gap-2 mb-6 md:mb-0">
              <button onClick={() => setStep(26)} disabled={isSubmitting} className="w-fit flex items-center gap-2 bg-white text-[#1a1c1c] px-4 py-2 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] hover:bg-[#f3f3f4] transition-all cursor-pointer font-sans font-bold text-[12px] uppercase mb-2 disabled:opacity-50">
                <span className="material-symbols-outlined text-[16px]">arrow_back</span> Kembali ke Properti
              </button>
              <h1 className="font-display text-[32px] md:text-[40px] font-black tracking-tight text-[#1a1c1c]">
                Edit Kontrakan
              </h1>
              <p className="font-sans text-[16px] text-[#494454] max-w-lg">
                Perbarui informasi kontrakan Anda jika ada perubahan data.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 opacity-0 animate-slide-up stagger-1">
            {/* Left Column: Form Fields */}
            <div className="lg:col-span-2 space-y-8">
              
              <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c]">
                <div className="bg-[#006a34] text-white border-b-[4px] border-[#1a1c1c] p-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[24px]">home</span>
                  <h2 className="font-display font-bold text-[20px]">1. Informasi Dasar</h2>
                </div>
                <div className="p-6 md:p-8 space-y-6">
                  <div className="space-y-2">
                    <label className="block font-sans font-bold text-[14px] uppercase tracking-wider text-[#1a1c1c]">Nama Kontrakan <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      className="w-full h-[56px] px-4 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans text-[16px] focus:outline-none focus:shadow-[6px_6px_0_0_#6b38d4] focus:border-[#6b38d4] transition-all"
                      value={propertyName}
                      onChange={(e) => setPropertyName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block font-sans font-bold text-[14px] uppercase tracking-wider text-[#1a1c1c]">Deskripsi</label>
                    <textarea 
                      className="w-full h-[120px] p-4 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans text-[16px] focus:outline-none focus:shadow-[6px_6px_0_0_#6b38d4] focus:border-[#6b38d4] transition-all resize-none"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    ></textarea>
                  </div>
                  <div className="space-y-2">
                    <label className="block font-sans font-bold text-[14px] uppercase tracking-wider text-[#1a1c1c]">Tipe Properti</label>
                    <div className="flex flex-wrap gap-4">
                      {['petak', 'kamar', 'rumah'].map((type) => (
                        <button 
                          key={type}
                          onClick={() => setPropertyType(type)}
                          className={`px-6 py-3 border-[3px] border-[#1a1c1c] font-sans font-bold text-[14px] transition-all cursor-pointer capitalize ${
                            propertyType === type 
                              ? 'bg-[#6b38d4] text-white shadow-[4px_4px_0_0_#1a1c1c] -translate-y-1' 
                              : 'bg-white text-[#1a1c1c] hover:bg-[#f3f3f4] hover:shadow-[2px_2px_0_0_#1a1c1c]'
                          }`}
                        >
                          {type === 'rumah' ? 'Rumah Utuh' : type}
                        </button>
                      ))}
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
                  <div className="space-y-2">
                    <label className="block font-sans font-bold text-[14px] uppercase tracking-wider text-[#1a1c1c]">Alamat Lengkap <span className="text-red-500">*</span></label>
                    <textarea 
                      className="w-full h-[100px] p-4 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans text-[16px] focus:outline-none focus:shadow-[6px_6px_0_0_#6b38d4] focus:border-[#6b38d4] transition-all resize-none"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    ></textarea>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block font-sans font-bold text-[14px] uppercase tracking-wider text-[#1a1c1c]">Kota / Kabupaten <span className="text-red-500">*</span></label>
                      <input 
                        type="text" 
                        className="w-full h-[56px] px-4 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans text-[16px] focus:outline-none focus:shadow-[6px_6px_0_0_#6b38d4] focus:border-[#6b38d4] transition-all"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block font-sans font-bold text-[14px] uppercase tracking-wider text-[#1a1c1c]">Kode Pos</label>
                      <input 
                        type="text" 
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
                    <div className="space-y-2">
                      <label className="block font-sans font-bold text-[14px] uppercase tracking-wider text-[#1a1c1c]">Harga Sewa <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 font-sans font-bold text-[16px] text-[#494454]">Rp</span>
                        <input 
                          type="number" 
                          className="w-full h-[56px] pl-12 pr-4 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans text-[16px] focus:outline-none focus:shadow-[6px_6px_0_0_#6b38d4] focus:border-[#6b38d4] transition-all"
                          value={price}
                          onChange={(e) => setPrice(e.target.value)}
                        />
                      </div>
                    </div>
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
                    <div className="space-y-2">
                      <label className="block font-sans font-bold text-[14px] uppercase tracking-wider text-[#1a1c1c]">Jumlah Total Unit <span className="text-red-500">*</span></label>
                      <input 
                        type="number" 
                        className="w-full h-[56px] px-4 bg-white border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans text-[16px] focus:outline-none focus:shadow-[6px_6px_0_0_#6b38d4] focus:border-[#6b38d4] transition-all"
                        value={totalUnits}
                        onChange={(e) => setTotalUnits(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block font-sans font-bold text-[14px] uppercase tracking-wider text-[#1a1c1c]">Unit Kosong <span className="text-red-500">*</span></label>
                      <input 
                        type="number" 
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
                    {/* Existing Photos */}
                    {existingPhotos.map((photoUrl, idx) => (
                      <div key={`old-${idx}`} className="relative w-24 h-24 border-[3px] border-[#1a1c1c] bg-[#e2e2e2]">
                        <img src={photoUrl} alt="Existing" className="w-full h-full object-cover" />
                        <button 
                          onClick={() => removeExistingPhoto(idx)}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-[#ba1a1a] text-white border-[2px] border-[#1a1c1c] rounded-full flex items-center justify-center hover:scale-110 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[12px]">delete</span>
                        </button>
                      </div>
                    ))}
                    {/* New Photos Preview */}
                    {newPhotoPreviews.map((preview, idx) => (
                      <div key={`new-${idx}`} className="relative w-24 h-24 border-[3px] border-[#1a1c1c] bg-[#e2e2e2]">
                        <img src={preview} alt="New Preview" className="w-full h-full object-cover" />
                        <button 
                          onClick={() => removeNewPhoto(idx)}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-[#fcdf46] text-[#1a1c1c] border-[2px] border-[#1a1c1c] rounded-full flex items-center justify-center hover:scale-110 cursor-pointer shadow-[2px_2px_0_0_#1a1c1c]"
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
                    <span className="material-symbols-outlined text-[32px] text-[#494454] group-hover:text-[#6b38d4] group-hover:-translate-y-1 transition-all">add_photo_alternate</span>
                    <span className="font-sans font-bold text-[14px] text-[#1a1c1c]">Tambah Foto Baru</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Preview */}
            <div className="lg:col-span-1 h-fit sticky top-24">
              <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c]">
                <div className="bg-[#fcdf46] border-b-[4px] border-[#1a1c1c] p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#211b00]">
                    <span className="material-symbols-outlined text-[20px]">visibility</span>
                    <h2 className="font-display font-bold text-[18px]">Preview Listing</h2>
                  </div>
                </div>
                
                <div className="p-6 bg-[#f9f9f9]">
                  <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] flex flex-col group overflow-hidden">
                    <div className="relative h-[160px] border-b-[4px] border-[#1a1c1c] bg-[#e2e2e2] flex justify-center items-center">
                      {existingPhotos.length > 0 ? (
                        <img src={existingPhotos[0]} alt="Cover" className="w-full h-full object-cover" />
                      ) : newPhotoPreviews.length > 0 ? (
                        <img src={newPhotoPreviews[0]} alt="Cover" className="w-full h-full object-cover" />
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
                        {propertyName || 'Nama Kontrakan'}
                      </h3>
                      <p className="font-sans text-[12px] text-[#494454] flex items-center gap-1 mb-3">
                        <span className="material-symbols-outlined text-[14px]">location_on</span> {city || 'Kota'}
                      </p>
                      
                      <div className="border-t-[3px] border-[#1a1c1c] pt-3 mb-4">
                        <div className="font-sans font-bold text-[10px] uppercase text-[#494454]">Mulai dari</div>
                        <div className="font-display font-bold text-[24px] text-[#6b38d4]">
                          Rp {price ? parseInt(price).toLocaleString('id-ID') : '0'}<span className="text-[14px] text-[#7b7486]">/{paymentCycle}</span>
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
              {isSubmitting ? 'Menyimpan...' : 'Simpan Draft'}
            </button>
            <button 
              onClick={() => handleSave('active')} 
              disabled={isSubmitting}
              className="bg-[#6b38d4] text-white px-8 py-3 border-[4px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans font-bold text-[14px] uppercase hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] hover:bg-[#5516be] transition-all cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>
          </div>
          </>
          )}

        </main>

      </div>
    </>
  );
}
