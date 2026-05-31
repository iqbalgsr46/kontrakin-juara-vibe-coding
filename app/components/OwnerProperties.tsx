import { Dispatch, SetStateAction, useState, useEffect } from 'react';
import OwnerTopNavBar from './OwnerTopNavBar';
import { useAuth } from '@/lib/auth-context';
import { db, storage } from '@/lib/firebase';
import { collection, query, where, onSnapshot, deleteDoc, doc } from 'firebase/firestore';
import { ref, deleteObject } from 'firebase/storage';
import { demoProperties } from '@/lib/demo-properties';

interface Property {
  id: string;
  ownerId: string;
  name: string;
  description: string;
  type: string;
  address: string;
  city: string;
  zipCode: string;
  price: number;
  paymentCycle: string;
  totalUnits: number;
  availableUnits: number;
  facilities: string[];
  photoPaths: string[];
  coverPhoto: string;
  status: string;
}

export default function OwnerProperties({ 
  setStep, 
  setSelectedPropertyId 
}: { 
  setStep: Dispatch<SetStateAction<number>>,
  setSelectedPropertyId?: Dispatch<SetStateAction<string | null>>
}) {
  const { currentUser } = useAuth();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'available' | 'full'>('all');

  useEffect(() => {
    if (!currentUser) return;

    if (currentUser.email === 'owner_demo@kontrakin.com' || currentUser.uid === 'demo-owner-uid') {
      const ownerProps = demoProperties.filter(p => p.ownerId === 'demo_owner_1' || p.ownerName === 'Bapak Andi S.');
      // Map to the Property interface
      const mappedProps: Property[] = ownerProps.map(p => ({
        id: p.id,
        ownerId: p.ownerId,
        name: p.name,
        description: p.description,
        type: p.type,
        address: p.address,
        city: p.city,
        zipCode: p.zipCode,
        price: p.price,
        paymentCycle: p.paymentCycle,
        totalUnits: p.totalUnits,
        availableUnits: p.availableUnits,
        facilities: p.facilities,
        photoPaths: p.photos || [],
        coverPhoto: p.coverPhoto,
        status: p.status
      }));
      setProperties(mappedProps);
      setLoading(false);
      return;
    }

    const q = query(collection(db, 'properties'), where('ownerId', '==', currentUser.uid));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedProps = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Property[];
      
      setProperties(fetchedProps);
      setLoading(false);
    }, (error) => {
      console.error('Error fetching properties:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [currentUser]);

  const { isDemoMode } = useAuth();

  const handleDelete = async (propertyId: string, photoPaths: string[]) => {
    if (isDemoMode) {
      alert('Mode demo: perubahan tidak disimpan ke database.');
      return;
    }
    if (!window.confirm('Yakin ingin menghapus properti ini secara permanen?')) return;
    
    try {
      // 1. Delete photos from storage
      for (const path of photoPaths) {
        if (path) {
          try {
            const photoRef = ref(storage, path);
            await deleteObject(photoRef);
          } catch (storageErr) {
            console.error('Failed to delete photo from storage:', storageErr);
            // Continue deleting document even if photo deletion fails (e.g., photo already deleted or invalid path)
          }
        }
      }
      
      // 2. Delete document from firestore
      await deleteDoc(doc(db, 'properties', propertyId));
    } catch (err) {
      console.error('Failed to delete property:', err);
      alert('Terjadi kesalahan saat menghapus properti.');
    }
  };

  const handleEdit = (id: string) => {
    if (isDemoMode) {
      alert('Mode demo: perubahan tidak disimpan ke database.');
      return;
    }
    if (setSelectedPropertyId) {
      setSelectedPropertyId(id);
      setStep(28);
    }
  };

  const handleAddProperty = () => {
    if (isDemoMode) {
      alert('Mode demo: perubahan tidak disimpan ke database.');
      return;
    }
    setStep(27);
  };

  // Filter properties
  const filteredProperties = properties.filter(prop => {
    const matchesSearch = prop.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          prop.city.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filter === 'all') return matchesSearch;
    if (filter === 'available') return matchesSearch && prop.availableUnits > 0;
    if (filter === 'full') return matchesSearch && prop.availableUnits === 0;
    
    return matchesSearch;
  });

  const totalProps = properties.length;
  const availableProps = properties.reduce((acc, prop) => acc + prop.availableUnits, 0);
  const filledProps = properties.reduce((acc, prop) => acc + (prop.totalUnits - prop.availableUnits), 0);
  const draftProps = properties.filter(p => p.status === 'draft').length;

  return (
    <>
      <style>
        {`
          @keyframes float-smooth {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-4px) rotate(1deg); }
          }
          .hover-float-smooth:hover {
            animation: float-smooth 2s ease-in-out infinite;
          }
          @keyframes nav-wiggle {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(-3deg); }
            75% { transform: rotate(3deg); }
          }
          .hover-nav-wiggle:hover {
            animation: nav-wiggle 1s ease-in-out infinite;
          }
          @keyframes pulse-soft {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.03); }
          }
          .hover-pulse-soft:hover {
            animation: pulse-soft 0.5s ease-in-out infinite;
          }
          @keyframes gentle-swing {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(-6deg); }
            75% { transform: rotate(6deg); }
          }
          .hover-gentle-swing:hover span {
            animation: gentle-swing 0.4s ease-in-out infinite;
          }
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
            animation: bg-pan 30s linear infinite;
          }
          @keyframes bg-pan {
            from { background-position: 0 0; }
            to { background-position: 400px 400px; }
          }
        `}
      </style>
      <div className="brutal-grid-bg text-[#1a1c1c] font-sans min-h-screen flex flex-col selection:bg-[#6b38d4] selection:text-white overflow-hidden">
        <OwnerTopNavBar setStep={setStep} active="Kelola Kontrakan" />

        <main className="max-w-[1440px] mx-auto px-4 md:px-6 py-8 w-full flex-grow space-y-8 relative z-10">
          
          {/* Welcome Banner */}
          <div className="bg-[#fcdf46] border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] p-8 md:p-12 relative overflow-hidden opacity-0 animate-slide-up">
            <div className="md:w-2/3 relative z-10 space-y-4">
              <h1 className="font-display text-[40px] md:text-[48px] font-black tracking-tight text-[#1a1c1c]">
                Kelola Kontrakan
              </h1>
              <p className="font-sans text-[16px] md:text-[18px] text-[#211b00] max-w-md">
                Atur semua kontrakan petak yang kamu sewakan dalam satu tempat.
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <button onClick={handleAddProperty} className="bg-[#6b38d4] text-white px-6 py-3 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans font-bold text-[14px] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all duration-300 ease-out active:translate-y-[4px] active:translate-x-[4px] active:shadow-none cursor-pointer flex items-center gap-2 uppercase tracking-wider hover-gentle-swing">
                  <span className="material-symbols-outlined text-[18px] transition-transform">add_circle</span> Tambah Kontrakan
                </button>
                <button onClick={() => setStep(23)} className="bg-white text-[#1a1c1c] px-6 py-3 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans font-bold text-[14px] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all duration-300 ease-out active:translate-y-[4px] active:translate-x-[4px] active:shadow-none cursor-pointer flex items-center gap-2 uppercase tracking-wider hover-gentle-swing group">
                  <span className="material-symbols-outlined text-[18px] group-hover:rotate-12 transition-transform">storefront</span> Lihat Toko Pemilik
                </button>
              </div>
            </div>
            
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-80 h-full hidden md:block z-10">
              <div className="absolute right-12 top-6 w-56 h-56 bg-white border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] overflow-hidden group cursor-pointer transition-transform duration-500 hover-float-smooth -rotate-2">
                <img 
                  src="/owner_illustration.png" 
                  alt="Owner" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </div>
            {/* Corner accents */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#6dfe9c] border-b-[4px] border-l-[4px] border-[#1a1c1c] hidden lg:block hover-nav-wiggle cursor-crosshair"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#a58672] border-t-[4px] border-r-[4px] border-[#1a1c1c] rotate-45 transform origin-bottom-left hover-nav-wiggle cursor-crosshair"></div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6 opacity-0 animate-slide-up stagger-1 relative z-10">
            <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 lg:p-6 flex flex-col justify-center hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer hover-pulse-soft">
              <span className="font-sans font-bold text-[12px] uppercase tracking-wider text-[#494454] mb-2">Total Kontrakan</span>
              <div className="font-display font-black text-[32px] lg:text-[40px] leading-tight text-[#6b38d4]">{loading ? '-' : totalProps}</div>
            </div>

            <div className="bg-[#6dfe9c] border-[4px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 lg:p-6 flex flex-col justify-center hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer hover-pulse-soft">
              <span className="font-sans font-bold text-[12px] uppercase tracking-wider text-[#00210c] mb-2">Unit Tersedia</span>
              <div className="font-display font-black text-[32px] lg:text-[40px] leading-tight text-[#00210c]">{loading ? '-' : availableProps}</div>
            </div>

            <div className="bg-[#fcdf46] border-[4px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 lg:p-6 flex flex-col justify-center hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer hover-pulse-soft">
              <span className="font-sans font-bold text-[12px] uppercase tracking-wider text-[#211b00] mb-2">Unit Terisi</span>
              <div className="font-display font-black text-[32px] lg:text-[40px] leading-tight text-[#211b00]">{loading ? '-' : filledProps}</div>
            </div>

            <div className="bg-[#e2e2e2] border-[4px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] p-4 lg:p-6 flex flex-col justify-center hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1c1c] transition-all duration-300 ease-out cursor-pointer hover-pulse-soft">
              <span className="font-sans font-bold text-[12px] uppercase tracking-wider text-[#494454] mb-2">Draft Properti</span>
              <div className="font-display font-black text-[32px] lg:text-[40px] leading-tight text-[#494454]">{loading ? '-' : draftProps}</div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 opacity-0 animate-slide-up stagger-2 relative z-10">
            
            {/* Left: Filters & Properties List */}
            <div className="lg:col-span-3 xl:col-span-2 space-y-6">
              
              {/* Filter Bar */}
              <div className="bg-white border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="relative w-full md:w-1/2">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#494454]">search</span>
                  <input 
                    type="text" 
                    placeholder="Cari nama kontrakan / kota..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full h-[48px] pl-10 pr-4 bg-white border-[3px] border-[#1a1c1c] font-sans text-[14px] focus:outline-none focus:shadow-[4px_4px_0_0_#6b38d4] transition-shadow"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                  <button 
                    onClick={() => setFilter('all')}
                    className={`${filter === 'all' ? 'bg-[#6b38d4] text-white' : 'bg-white text-[#1a1c1c]'} px-4 py-2 border-[3px] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] font-sans font-bold text-[12px] uppercase cursor-pointer hover:bg-[#6b38d4] hover:text-white transition-colors`}
                  >Semua</button>
                  <button 
                    onClick={() => setFilter('available')}
                    className={`${filter === 'available' ? 'bg-[#6b38d4] text-white' : 'bg-white text-[#1a1c1c]'} px-4 py-2 border-[3px] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] font-sans font-bold text-[12px] uppercase cursor-pointer hover:bg-[#6b38d4] hover:text-white transition-colors`}
                  >Tersedia</button>
                  <button 
                    onClick={() => setFilter('full')}
                    className={`${filter === 'full' ? 'bg-[#6b38d4] text-white' : 'bg-white text-[#1a1c1c]'} px-4 py-2 border-[3px] border-[#1a1c1c] shadow-[2px_2px_0_0_#1a1c1c] font-sans font-bold text-[12px] uppercase cursor-pointer hover:bg-[#6b38d4] hover:text-white transition-colors`}
                  >Terisi</button>
                </div>
              </div>

              {/* Property Grid */}
              {loading ? (
                <div className="w-full py-12 flex justify-center bg-white border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c]">
                  <p className="font-sans font-bold text-[16px]">Memuat properti...</p>
                </div>
              ) : filteredProperties.length === 0 ? (
                <div className="w-full py-16 flex flex-col items-center justify-center bg-white border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] text-center gap-4">
                  <span className="material-symbols-outlined text-[48px] text-[#494454]">home_work</span>
                  <div>
                    <h3 className="font-display text-[24px] font-bold text-[#1a1c1c]">Belum Ada Properti</h3>
                    <p className="font-sans text-[14px] text-[#494454] max-w-md mx-auto mt-2">Anda belum memiliki properti yang sesuai dengan filter atau pencarian Anda.</p>
                  </div>
                  <button onClick={handleAddProperty} className="mt-2 bg-[#6b38d4] text-white px-6 py-3 border-[3px] border-[#1a1c1c] shadow-[4px_4px_0_0_#1a1c1c] font-sans font-bold text-[14px] uppercase hover:-translate-y-1 transition-transform cursor-pointer">
                    Tambah Sekarang
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredProperties.map(property => (
                    <div key={property.id} className="bg-white border-[4px] border-[#1a1c1c] shadow-[8px_8px_0_0_#1a1c1c] flex flex-col group hover:-translate-y-2 hover:shadow-[12px_12px_0_0_#1a1c1c] hover:-rotate-1 transition-all duration-300 ease-out">
                      <div className="relative h-[200px] border-b-[4px] border-[#1a1c1c] overflow-hidden bg-[#e2e2e2]">
                        {property.coverPhoto ? (
                          <img 
                            src={property.coverPhoto} 
                            alt={property.name} 
                            className="w-full h-full object-cover group-hover:scale-110 group-hover:-rotate-2 transition-transform duration-700"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="material-symbols-outlined text-[48px] text-[#494454]">image</span>
                          </div>
                        )}
                        <div className={`absolute top-3 right-3 px-3 py-1 border-[3px] border-[#1a1c1c] font-sans font-bold text-[12px] uppercase tracking-wider shadow-[2px_2px_0_0_#1a1c1c] hover:animate-pulse cursor-default ${
                          property.status === 'active' ? 'bg-[#6dfe9c] text-[#00210c]' : 
                          property.status === 'draft' ? 'bg-[#e2e2e2] text-[#1a1c1c]' : 
                          'bg-[#ffdad6] text-[#93000a]'
                        }`}>
                          {property.status}
                        </div>
                      </div>
                      
                      <div className="p-6 flex flex-col flex-grow">
                        <h3 className="font-display text-[24px] font-bold text-[#1a1c1c] leading-tight mb-1 group-hover:text-[#6b38d4] transition-colors">{property.name}</h3>
                        <p className="font-sans text-[14px] text-[#494454] flex items-center gap-1 mb-4">
                          <span className="material-symbols-outlined text-[16px] text-[#ba1a1a] animate-bounce">location_on</span> {property.city}
                        </p>
                        
                        <div className="border-[3px] border-[#1a1c1c] p-3 mb-4 flex justify-between items-center bg-[#f9f9f9] group-hover:bg-[#e9ddff] transition-colors">
                          <div>
                            <div className="font-sans font-bold text-[10px] uppercase text-[#494454]">Harga / {property.paymentCycle}</div>
                            <div className="font-display font-bold text-[18px] text-[#6b38d4]">Rp {property.price.toLocaleString('id-ID')}</div>
                          </div>
                          <div className="text-right">
                            <div className="font-sans font-bold text-[10px] uppercase text-[#494454]">Total Unit</div>
                            <div className="font-display font-bold text-[18px] text-[#1a1c1c]">{property.totalUnits} <span className="text-[14px] font-sans text-[#008644]">({property.availableUnits} Kosong)</span></div>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-6">
                          {property.facilities.slice(0,3).map(fac => (
                            <span key={fac} className="bg-white border-[2px] border-[#1a1c1c] px-2 py-1 font-sans font-bold text-[10px] uppercase text-[#1a1c1c] hover:-translate-y-1 transition-transform cursor-default shadow-[2px_2px_0_0_#1a1c1c]">{fac}</span>
                          ))}
                          {property.facilities.length > 3 && (
                            <span className="bg-white border-[2px] border-[#1a1c1c] px-2 py-1 font-sans font-bold text-[10px] uppercase text-[#1a1c1c] hover:-translate-y-1 transition-transform cursor-default shadow-[2px_2px_0_0_#1a1c1c]">+{property.facilities.length - 3}</span>
                          )}
                        </div>

                        <div className="mt-auto space-y-3">
                          <div className="grid grid-cols-2 gap-3">
                            <button onClick={() => handleEdit(property.id)} className="bg-white text-[#1a1c1c] py-2 border-[3px] border-[#1a1c1c] font-sans font-bold text-[12px] uppercase shadow-[2px_2px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] hover:bg-[#f3f3f4] transition-all cursor-pointer flex justify-center items-center gap-1 group/btn">
                              <span className="material-symbols-outlined text-[16px] group-hover/btn:rotate-12 transition-transform">edit</span> Edit
                            </button>
                            <button onClick={() => handleDelete(property.id, property.photoPaths)} className="bg-[#ffdad6] text-[#93000a] py-2 border-[3px] border-[#1a1c1c] font-sans font-bold text-[12px] uppercase shadow-[2px_2px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] transition-all cursor-pointer group/btn flex justify-center items-center gap-1">
                              <span className="material-symbols-outlined text-[16px]">delete</span> Hapus
                            </button>
                          </div>
                          <button className="w-full bg-[#fcdf46] text-[#1a1c1c] py-3 border-[3px] border-[#1a1c1c] font-sans font-bold text-[12px] uppercase shadow-[2px_2px_0_0_#1a1c1c] hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1c1c] hover:bg-[#e2c62d] transition-all cursor-pointer flex items-center justify-center gap-2 group/btn2">
                            Kelola Unit / Penyewa <span className="material-symbols-outlined text-[18px] group-hover/btn2:translate-x-2 transition-transform">arrow_forward</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </main>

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
