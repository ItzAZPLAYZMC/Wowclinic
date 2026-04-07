import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Search, MapPin, Navigation, Star, Clock, LocateFixed, Plus, Minus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';

// Fix for default marker icons in Leaflet with React using CDN
const DefaultIcon = L.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const clinics = [
  { name: "Clinic Tuah", lat: 3.8356432408130274, lng: 103.30245453670729, description: "Offers general medical services and consultations.", hours: "9am - 6pm", specialty: "General Practice & Family Medicine", rating: "4.8", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBg5VJOzjE08KzPFJqySMcc8iHPvylQrvZg2bt2soVYUPM6LgvpkUNaVxIycwEwr5KzFOwmeV4Udi0W8dnSlaWr7lFcpmnu_tpYtL5wKPLqanUTflcuyWr_aypki0PaJo3Nrgzfpeju7i1yST4g5PrbrOMEzM491XSYSBqT0xHstvoxym8zvBo-loxhebsLUXNjIbKzBYAUPkDwCa2rKoKSyJp-c4r7J3ilWaCfkeX7PC9NhmF2PrK8Q5sS1SK_e1GWfnUAk-lRETbm" },
  { name: "Cosmetic clinic Whooper", lat: 3.8151244897534364, lng: 103.32772948692494, description: "Specialized cosmetic services and plastic surgery", hours: "8am - 8pm", specialty: "Dermatology & Aesthetic Procedures", rating: "4.9", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBxVi0OAM1Bq1Ulj1JXSCwCymz0YZKbXBr2HJmPt95wk5gdt4BF47xJjBxvpPXavieZJVkxlTDoBN3lL5mfKp4IhZvIYtFTGj1QFB99zzdGwBaEpuQJuS4zbDKEb8ZiLu3YHqartsGxEMhoRA3hwZ4fQjz4VwdY_x5bxDOHQ1ZI_RJ0wlDLzokZLmmTXLkh8mpd8XUUbisLafh_egxk1vnYcxPFWjjjb_GDoAERdFsiJx7dXOzVlmoKyeb2p5A6EdfVPbMqy-w7cHK" },
  { name: "Dental Clinic Amru", lat: 3.7096273738685657,  lng: 103.10816168159545, description: "Specialized cosmetic dentistry and tooth whitening. State-of-the-art equipment and pain-free procedures.", hours: "10am - 7pm", specialty: "Orthodontics & Oral Surgery", rating: "4.7", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDIzNHmouXavJuZD3dmDZmzAvE_inoC9iKbr1eznP_1N1ykOj6j67kZw-RkZw-RkzbUW1s3EfRkyx8KLQC5xzgj3lAreewTqNP11ZoaK5PFKs0sHLahv3aLDazqo4-HrJyFJM_yJ0Wkoh-P2ntY0BjV8qCxTcaatIOFp-htDFqL7d-z6xYoaBIPZ6oPis3geNfZQShp2sdZlwr8qTTdMoCbMJMb3drEjETwW10NUK_-UnVCammL8LpZRxGDRKoSvW1ZNmuoyy9aZ-z4KZtLK" },
  { name: "kids clinic ISka", lat: 3.839273085930105, lng: 103.32888105301126, description: "provide kids with medical care ", hours: "9am - 9pm", specialty: "Pediatrics & Child Health", rating: "5.0", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCN8Oioif2slJz44JzW1agsjw_MwcNQjP_Nsb7VkvahqdiehR5NmrHGxutSeRCgTKy7j6arRpvezZ-JWywgeReyniFaV025GUZer1oTaYZdryO2NhcB-kCi1lDrp4sWxcIOl_f8vDiWqI1bNMBAWUchChMb9UYKhYY-axKDqWCLZORDb6igCZB3BWBzQdvmki60wAO-QdMfvduuLvWiiM9-Lb0--IRsvS9wZpHMQ-o3Rdjl6Q4EAs2qNIgmToPxidRjhwylGdY2w3ML" }
];

function MapController({ center, zoom }: { center: [number, number], zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

export default function FindClinic() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClinic, setSelectedClinic] = useState(clinics[0]);
  const [mapCenter, setMapCenter] = useState<[number, number]>([3.81, 103.32]);
  const [mapZoom, setMapZoom] = useState(13);

  const filteredClinics = clinics.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleClinicSelect = (clinic: any) => {
    setSelectedClinic(clinic);
    setMapCenter([clinic.lat, clinic.lng]);
    setMapZoom(15);
  };

  const handleBook = (clinicName: string) => {
    localStorage.setItem('selectedClinic', clinicName);
    navigate('/book');
  };

  return (
    <div className="flex h-screen pt-20 overflow-hidden bg-surface">
      {/* Left Side: Clinic List */}
      <section className="w-full md:w-[450px] lg:w-[500px] flex-shrink-0 bg-white border-r border-surface-container-high h-full flex flex-col z-10 relative shadow-xl">
        <div className="p-8 border-b border-surface-container-high">
          <h1 className="text-3xl font-extrabold tracking-tight mb-6 text-on-surface">Find Nearby Care</h1>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={20} />
            <input 
              className="w-full bg-surface-container-low border-none rounded-xl pl-12 pr-4 py-4 text-sm font-medium focus:ring-2 focus:ring-primary/20 transition-all" 
              placeholder="Search clinic name or specialty..." 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
          {filteredClinics.map((clinic) => (
            <div 
              key={clinic.name}
              onClick={() => handleClinicSelect(clinic)}
              className={cn(
                "group p-4 rounded-2xl border-2 transition-all cursor-pointer",
                selectedClinic.name === clinic.name 
                  ? "border-primary bg-primary/5 shadow-md" 
                  : "border-transparent bg-surface-container-lowest hover:border-surface-container-high"
              )}
            >
              <div className="flex gap-4">
                <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0">
                  <img className="w-full h-full object-cover" src={clinic.image} alt={clinic.name} referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-lg text-on-surface truncate">{clinic.name}</h3>
                    <div className="flex items-center gap-1 text-orange-500 shrink-0">
                      <Star size={14} fill="currentColor" />
                      <span className="text-xs font-bold">{clinic.rating}</span>
                    </div>
                  </div>
                  <p className="text-on-surface-variant text-sm mb-2 truncate">{clinic.specialty}</p>
                  <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-outline">
                    <span className="flex items-center gap-1"><Clock size={12} /> {clinic.hours}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {filteredClinics.length === 0 && (
            <div className="text-center py-12">
              <p className="text-on-surface-variant">No clinics found matching your search.</p>
            </div>
          )}
        </div>
      </section>

      {/* Right Side: Leaflet Map */}
      <section className="flex-1 relative">
        <MapContainer 
          center={mapCenter} 
          zoom={mapZoom} 
          style={{ height: '100%', width: '100%' }}
          zoomControl={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MapController center={mapCenter} zoom={mapZoom} />
          {clinics.map((clinic) => (
            <Marker 
              key={clinic.name} 
              position={[clinic.lat, clinic.lng]}
              eventHandlers={{
                click: () => setSelectedClinic(clinic),
              }}
            >
              <Popup>
                <div className="p-2 min-w-[200px]">
                  <h3 className="font-bold text-lg mb-1">{clinic.name}</h3>
                  <p className="text-xs text-slate-500 mb-2">{clinic.description}</p>
                  <p className="text-xs font-bold text-red-500 mb-3">Hours: {clinic.hours}</p>
                  <button 
                    onClick={() => handleBook(clinic.name)}
                    className="w-full user-gradient text-white py-2 rounded-lg text-xs font-bold shadow-md"
                  >
                    Book Appointment
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        {/* Map UI Controls */}
        <div className="absolute bottom-10 right-10 flex flex-col gap-3 z-[1000]">
          <button 
            onClick={() => setMapCenter([3.81, 103.32])}
            className="bg-white p-3 rounded-xl shadow-xl hover:bg-surface-container-low transition-colors"
          >
            <LocateFixed size={20} className="text-primary" />
          </button>
          <div className="flex flex-col bg-white rounded-xl shadow-xl divide-y divide-surface-container overflow-hidden">
            <button 
              onClick={() => setMapZoom(prev => Math.min(prev + 1, 18))}
              className="p-3 hover:bg-surface-container-low transition-colors"
            >
              <Plus size={20} />
            </button>
            <button 
              onClick={() => setMapZoom(prev => Math.max(prev - 1, 5))}
              className="p-3 hover:bg-surface-container-low transition-colors"
            >
              <Minus size={20} />
            </button>
          </div>
        </div>

        {/* Selected Clinic Peek Card */}
        {selectedClinic && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            key={selectedClinic.name}
            className="absolute bottom-10 left-10 right-10 md:right-auto md:w-96 glass-panel p-6 rounded-3xl z-[1000] border border-white/50"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="font-bold text-xl leading-tight mb-1">{selectedClinic.name}</h4>
                <p className="text-sm text-on-surface-variant">{selectedClinic.specialty}</p>
              </div>
              <div className="bg-primary/10 text-primary p-3 rounded-2xl">
                <Navigation size={24} />
              </div>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => handleBook(selectedClinic.name)}
                className="flex-[2] user-gradient text-white py-3 rounded-xl text-sm font-bold shadow-lg shadow-primary/20"
              >
                Book Now
              </button>
              <button className="flex-1 bg-surface-container-high text-on-surface py-3 rounded-xl text-sm font-bold">
                Details
              </button>
            </div>
          </motion.div>
        )}
      </section>
    </div>
  );
}
