import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Trash2, Calendar, User, Stethoscope, MapPin, Phone, CreditCard, Activity, ArrowLeft } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export default function MyBookings() {
  const navigate = useNavigate();
  const [booking, setBooking] = useState<any>(null);

  useEffect(() => {
    const data = localStorage.getItem("bookingData");
    if (data) {
      setBooking(JSON.parse(data));
    }
  }, []);

  const handleDelete = () => {
    localStorage.removeItem("bookingData");
    localStorage.removeItem("selectedClinic");
    setBooking(null);
  };

  return (
    <main className="min-h-screen pt-32 pb-20 px-6 bg-surface">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <button 
            onClick={() => navigate('/')}
            className="p-3 rounded-full hover:bg-surface-container-low transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-4xl font-extrabold tracking-tight text-on-surface">📋 My Appointment</h1>
        </div>

        {!booking ? (
          <div className="bg-white rounded-3xl p-16 text-center border border-dashed border-surface-container-highest">
            <div className="text-6xl mb-6">📭</div>
            <h2 className="text-2xl font-bold mb-4">No booking found.</h2>
            <p className="text-on-surface-variant mb-8">You haven't scheduled any appointments yet.</p>
            <Link to="/find" className="user-gradient text-white px-10 py-4 rounded-xl font-bold inline-block shadow-xl">
              Find a Clinic
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="bg-white rounded-[2.5rem] p-10 md:p-12 shadow-2xl shadow-primary/5 border border-surface-container-high relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 user-gradient opacity-10 rounded-bl-[100%]"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <InfoItem icon={<MapPin size={20} />} label="Clinic" value={booking.clinic} />
                  <InfoItem icon={<Stethoscope size={20} />} label="Doctor Type" value={booking.doctorType} />
                  <InfoItem icon={<User size={20} />} label="Doctor Name" value={booking.doctorName} />
                  <InfoItem icon={<Calendar size={20} />} label="Date & Time" value={`${booking.date} • ${booking.time}`} />
                </div>
                <div className="space-y-6">
                  <InfoItem icon={<User size={20} />} label="Patient Name" value={booking.name} />
                  <InfoItem icon={<Phone size={20} />} label="Phone" value={booking.phone} />
                  <InfoItem icon={<CreditCard size={20} />} label="IC Number" value={booking.icNumber} />
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-primary">
                      <Activity size={20} />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Pain/Symptoms</span>
                    </div>
                    <div className="bg-surface-container-low p-4 rounded-xl text-sm leading-relaxed text-on-surface border border-surface-container-high">
                      {booking.painDescription}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-surface-container-high flex justify-end">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleDelete}
                  className="flex items-center gap-2 bg-red-50 text-red-600 px-8 py-3 rounded-xl font-bold hover:bg-red-100 transition-colors"
                >
                  <Trash2 size={20} />
                  Delete Booking
                </motion.button>
              </div>
            </div>

            <div className="text-center">
              <Link to="/" className="text-on-surface-variant font-bold hover:text-primary transition-colors flex items-center justify-center gap-2">
                <ArrowLeft size={16} />
                Back to Home
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

function InfoItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 bg-surface-container-low rounded-xl flex items-center justify-center text-primary shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mb-0.5">{label}</p>
        <p className="font-bold text-on-surface">{value}</p>
      </div>
    </div>
  );
}
