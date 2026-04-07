import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { User, Stethoscope, Calendar, ArrowRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useNavigate } from 'react-router-dom';

const clinicDoctors: Record<string, { type: string; name: string }[]> = {
  "Clinic Tuah": [
    { type: "General Practitioner", name: "Dr. Ahmad Hassan" },
    { type: "Family Physician", name: "Dr. Fatima Rahman" },
    { type: "Internal Medicine Specialist", name: "Dr. Mehdi Khan" },
    { type: "Emergency Physician", name: "Dr. Zainab Ali" }
  ],
  "Cosmetic clinic Whooper": [
    { type: "Plastic Surgeon", name: "Dr. Johan Aziz" },
    { type: "Cosmetic Surgeon", name: "Dr. Siti Nurhaliza" },
    { type: "Dermatologist", name: "Dr. Rafi Hassan" },
    { type: "Aesthetic Physician", name: "Dr. Aisha Mohamed" }
  ],
  "Dental Clinic Amru": [
    { type: "Cosmetic Dentist", name: "Dr. Chen Wei" },
    { type: "Prosthodontist", name: "Dr. Lily Wong" },
    { type: "Endodontist", name: "Dr. Roshan Kumar" }
  ],
  "kids clinic ISka": [
    { type: "Pediatrician", name: "Dr. Priya Sharma" },
    { type: "Child Psychologist", name: "Dr. Vikram Singh" },
    { type: "Pediatric Surgeon", name: "Dr. Kavya Patel" },
    { type: "Neonatologist", name: "Dr. Arjun Nair" }
  ]
};

export default function Booking() {
  const navigate = useNavigate();
  const [clinic, setClinic] = useState<string>("");
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    icNumber: '',
    doctorType: '',
    doctorName: '',
    painDescription: '',
    date: '',
    time: ''
  });

  useEffect(() => {
    const selectedClinic = localStorage.getItem("selectedClinic");
    if (selectedClinic) {
      setClinic(selectedClinic);
    } else {
      setClinic("Clinic Tuah");
    }
  }, []);

  const handleDoctorTypeChange = (type: string) => {
    const doctors = clinicDoctors[clinic] || [];
    const doctor = doctors.find(d => d.type === type);
    setFormData(prev => ({
      ...prev,
      doctorType: type,
      doctorName: doctor ? doctor.name : '-- Select a doctor type --'
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const booking = {
      ...formData,
      clinic: clinic
    };
    localStorage.setItem("bookingData", JSON.stringify(booking));
    navigate('/confirmation');
  };

  return (
    <main className="flex-grow pt-32 pb-20 px-6 max-w-5xl mx-auto w-full">
      <div className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface mb-4">Booking at: {clinic}</h1>
        <p className="text-on-surface-variant text-lg max-w-2xl mx-auto leading-relaxed">Please fill in your details to confirm your appointment.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Patient Info */}
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-surface-container-high">
          <div className="flex items-center gap-3 mb-10">
            <div className="bg-primary/10 p-3 rounded-2xl text-primary"><User size={24} /></div>
            <h2 className="text-2xl font-bold tracking-tight">Patient Information</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Input 
              label="Full Name" 
              placeholder="Your Name" 
              required 
              value={formData.name}
              onChange={(v) => setFormData(p => ({...p, name: v}))}
            />
            <Input 
              label="Phone Number" 
              placeholder="e.g. 012-3456789" 
              type="tel" 
              required 
              value={formData.phone}
              onChange={(v) => setFormData(p => ({...p, phone: v}))}
            />
            <div className="md:col-span-2">
              <Input 
                label="IC Number (without -)" 
                placeholder="e.g. 900101061234" 
                required 
                value={formData.icNumber}
                onChange={(v) => setFormData(p => ({...p, icNumber: v}))}
              />
            </div>
          </div>
        </div>

        {/* Clinical Info */}
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-surface-container-high">
          <div className="flex items-center gap-3 mb-10">
            <div className="bg-primary/10 p-3 rounded-2xl text-primary"><Stethoscope size={24} /></div>
            <h2 className="text-2xl font-bold tracking-tight">Clinical Details</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold tracking-widest text-on-surface-variant uppercase ml-1">Doctor Type</label>
              <select 
                required 
                className="bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/20 transition-all text-on-surface"
                value={formData.doctorType}
                onChange={(e) => handleDoctorTypeChange(e.target.value)}
              >
                <option value="">-- Select Doctor Type --</option>
                {(clinicDoctors[clinic] || []).map(d => (
                  <option key={d.type} value={d.type}>{d.type}</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold tracking-widest text-on-surface-variant uppercase ml-1">Doctor Name</label>
              <div className="bg-surface-container-low border-2 border-dashed border-surface-container-high rounded-xl p-4 text-on-surface font-semibold">
                {formData.doctorName || "-- Select a doctor type --"}
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="text-xs font-bold tracking-widest text-on-surface-variant uppercase ml-1">Describe Your Pain/Symptoms</label>
              <textarea 
                required
                className="w-full mt-2 bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/20 transition-all text-on-surface placeholder:text-on-surface-variant/50 resize-none" 
                placeholder="Please describe your pain, symptoms, or health concerns in detail..." 
                rows={5}
                value={formData.painDescription}
                onChange={(e) => setFormData(p => ({...p, painDescription: e.target.value}))}
              />
            </div>
          </div>
        </div>

        {/* Schedule */}
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-surface-container-high">
          <div className="flex items-center gap-3 mb-10">
            <div className="bg-primary/10 p-3 rounded-2xl text-primary"><Calendar size={24} /></div>
            <h2 className="text-2xl font-bold tracking-tight">Schedule</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Input 
              label="Appointment Date" 
              type="date" 
              required 
              value={formData.date}
              onChange={(v) => setFormData(p => ({...p, date: v}))}
            />
            <Input 
              label="Appointment Time" 
              type="time" 
              required 
              value={formData.time}
              onChange={(v) => setFormData(p => ({...p, time: v}))}
            />
          </div>
        </div>

        <div className="flex justify-center pt-8">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="user-gradient text-white px-16 py-5 rounded-2xl font-bold text-xl shadow-2xl shadow-primary/30 transition-all flex items-center gap-3"
          >
            <span>Confirm Booking</span>
            <ArrowRight size={24} />
          </motion.button>
        </div>
      </form>
    </main>
  );
}

function Input({ label, placeholder, type = "text", required, value, onChange }: { label: string; placeholder?: string; type?: string; required?: boolean; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-bold tracking-widest text-on-surface-variant uppercase ml-1">{label}</label>
      <input 
        className="bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/20 transition-all text-on-surface placeholder:text-on-surface-variant/50" 
        placeholder={placeholder} 
        type={type} 
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
