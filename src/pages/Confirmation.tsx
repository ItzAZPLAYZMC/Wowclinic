import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Calendar, User, Stethoscope, ArrowRight, CalendarPlus, Share2, X, MapPin, Phone, CreditCard, Activity } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

export default function Confirmation() {
  const navigate = useNavigate();
  const [booking, setBooking] = useState<any>(null);

  useEffect(() => {
    const data = localStorage.getItem("bookingData");
    if (data) {
      setBooking(JSON.parse(data));
    }
  }, []);

  const handleAddToCalendar = () => {
    if (!booking) return;
    
    // Generate Google Calendar Link
    const title = `Appointment at ${booking.clinic}`;
    const details = `Doctor: ${booking.doctorName} (${booking.doctorType})\nPatient: ${booking.name}\nSymptoms: ${booking.painDescription}`;
    const location = booking.clinic;
    
    // Format date for Google Calendar (YYYYMMDDTHHmmSSZ)
    // Note: This is a simplified version. Real implementation would need better date parsing.
    const dateStr = booking.date.replace(/-/g, '');
    const timeStr = booking.time.replace(/:/g, '') + '00';
    const start = `${dateStr}T${timeStr}`;
    const end = `${dateStr}T${(parseInt(timeStr.substring(0, 4)) + 100).toString().padStart(4, '0')}00`; // +1 hour
    
    const url = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}&dates=${start}/${end}`;
    
    window.open(url, '_blank');
  };

  if (!booking) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">No booking found.</h1>
          <Link to="/" className="text-primary font-bold hover:underline">Back to Home</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-32 pb-20 px-6 bg-surface">
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 py-6 bg-white/80 backdrop-blur-xl border-b border-surface-container-high">
        <div className="text-2xl font-bold tracking-tighter text-primary">🏥 ClinicFinder</div>
        <button 
          onClick={() => navigate('/')}
          className="bg-surface-container-low text-on-surface-variant p-3 rounded-full hover:scale-110 transition-transform duration-300 shadow-sm"
        >
          <X size={24} />
        </button>
      </header>

      <div className="max-w-4xl mx-auto">
        <section className="flex flex-col items-center text-center mb-16">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1.1 }}
            className="w-24 h-24 user-gradient rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-primary/30"
          >
            <Check className="text-white" size={48} strokeWidth={3} />
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 text-on-surface">✅ Appointment Confirmed</h1>
          <p className="text-lg text-on-surface-variant max-w-xl leading-relaxed">
            Your healthcare journey is our priority. We've reserved your time slot and notified your clinical team.
          </p>
        </section>

        <div className="bg-white rounded-[3rem] p-10 md:p-16 shadow-2xl shadow-primary/5 border border-surface-container-high relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 user-gradient opacity-5 rounded-bl-full"></div>
          
          <div className="flex justify-between items-start mb-12 border-b border-surface-container-high pb-8 relative z-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2 block">Booking Reference</span>
              <h2 className="text-3xl font-bold tracking-tight">#SH-{Math.random().toString(36).substring(7).toUpperCase()}</h2>
            </div>
            <div className="bg-green-100 text-green-700 px-6 py-2 rounded-full text-sm font-bold">
              SECURED
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
            <div className="space-y-8">
              <InfoItem icon={<MapPin size={24} />} label="Clinic" value={booking.clinic} />
              <InfoItem icon={<Stethoscope size={24} />} label="Doctor Type" value={booking.doctorType} />
              <InfoItem icon={<User size={24} />} label="Doctor Name" value={booking.doctorName} />
              <InfoItem icon={<Calendar size={24} />} label="Date & Time" value={`${booking.date} • ${booking.time}`} />
            </div>
            <div className="space-y-8">
              <InfoItem icon={<User size={24} />} label="Patient Name" value={booking.name} />
              <InfoItem icon={<Phone size={24} />} label="Phone" value={booking.phone} />
              <InfoItem icon={<CreditCard size={24} />} label="IC Number" value={booking.icNumber} />
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3 text-primary">
                  <Activity size={24} />
                  <span className="text-xs text-on-surface-variant font-bold uppercase tracking-widest">Pain/Symptoms</span>
                </div>
                <div className="bg-surface-container-low p-6 rounded-2xl text-sm leading-relaxed text-on-surface italic border border-surface-container-high">
                  "{booking.painDescription}"
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center gap-8">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/')}
            className="user-gradient text-white px-16 py-5 rounded-2xl font-bold text-xl shadow-2xl shadow-primary/30"
          >
            Back to Home
          </motion.button>
          
          <div className="flex gap-12">
            <button 
              onClick={handleAddToCalendar}
              className="text-on-surface-variant text-sm font-bold flex items-center gap-2 hover:text-primary transition-colors group"
            >
              <CalendarPlus size={20} className="group-hover:scale-110 transition-transform" />
              Add to Google Calendar
            </button>
            <button className="text-on-surface-variant text-sm font-bold flex items-center gap-2 hover:text-primary transition-colors group">
              <Share2 size={20} className="group-hover:scale-110 transition-transform" />
              Share Details
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

function InfoItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-5">
      <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-xs text-on-surface-variant font-bold uppercase tracking-widest mb-1">{label}</p>
        <p className="font-bold text-xl text-on-surface">{value}</p>
      </div>
    </div>
  );
}
