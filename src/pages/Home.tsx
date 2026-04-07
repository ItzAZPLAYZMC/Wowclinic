import { motion } from 'motion/react';
import { Search, MapPin, Star, ArrowRight, Calendar, Stethoscope, Bell, Users, FileText, ArrowLeft, ShieldCheck, Clock, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Blobs for UI enhancement */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary-purple/10 rounded-full blur-[120px] -z-10 animate-pulse delay-1000"></div>

      {/* Hero Section */}
      <section className="pt-48 pb-24 px-6 relative">
        <div className="max-w-7xl mx-auto text-center space-y-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-white/40 backdrop-blur-xl px-5 py-2.5 rounded-full border border-white/40 shadow-sm"
          >
            <Sparkles className="text-primary animate-pulse" size={16} />
            <span className="font-bold text-[10px] tracking-[0.2em] uppercase text-primary">Available in Kuantan, Pahang</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-extrabold tracking-tighter leading-[1.1] text-on-surface"
          >
            🏥 Your Health, <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary-purple">Our Priority</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-2xl max-w-2xl mx-auto text-on-surface-variant/80 leading-relaxed font-medium"
          >
            Find, book, and manage your healthcare appointments with ease in Kuantan. Experience a seamless digital journey designed for your well-being.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-6 justify-center pt-8"
          >
            <Link to="/find" className="user-gradient text-white px-12 py-5 rounded-2xl font-bold text-xl shadow-2xl shadow-primary/30 kinetic-hover flex items-center gap-3">
              Find Clinics Near Me
              <ArrowRight size={20} />
            </Link>
            <Link to="/my-bookings" className="bg-white text-on-surface border border-surface-container-high px-12 py-5 rounded-2xl font-bold text-xl shadow-lg kinetic-hover">
              View My Appointments
            </Link>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-32 px-6 bg-white/30 backdrop-blur-sm relative">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-10 text-on-surface tracking-tight">Why Choose Our Clinic Appointment System?</h2>
          <p className="text-on-surface-variant text-xl leading-relaxed mb-16 max-w-3xl mx-auto">
            Our platform connects you with trusted healthcare providers in Kuantan, Pahang.
            Making it simple to find the right clinic, book appointments, and manage your healthcare journey
            with the warmth and care that Malaysians deserve.
          </p>
          
          <div className="flex flex-wrap justify-center gap-8">
            <Highlight icon="🇲🇾" text="Local service for Kuantan community" />
            <Highlight icon="🕌" text="Respecting Malaysian values" />
            <Highlight icon="👨‍👩‍👧‍👦" text="Care for the whole family" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-surface-container-low/50 py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">What We Offer</h2>
            <div className="w-24 h-1.5 user-gradient mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <FeatureCard 
              icon="🗺️" 
              title="Interactive Clinic Map" 
              description="Discover clinics in Kuantan with our interactive map. View clinic details, specialties, and operating hours." 
            />
            <FeatureCard 
              icon="📅" 
              title="Easy Booking" 
              description="Book appointments online with just a few clicks. Choose your preferred doctor type and time slot." 
            />
            <FeatureCard 
              icon="👨‍⚕️" 
              title="Specialized Care" 
              description="Access a variety of healthcare services including general practice, dental care, cosmetic services, and pediatric care in Kuantan." 
            />
            <FeatureCard 
              icon="📱" 
              title="Mobile Friendly" 
              description="Manage your appointments on any device. Our responsive design works perfectly on phones, tablets, and desktops." 
            />
            <FeatureCard 
              icon="🔒" 
              title="Secure & Private" 
              description="Your personal health information is protected with industry-standard security measures." 
            />
            <FeatureCard 
              icon="⚡" 
              title="Quick & Convenient" 
              description="Save time with instant booking confirmation and easy appointment management." 
            />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 tracking-tight">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <Step number={1} title="Find Your Clinic" description="Use our interactive map to locate clinics near you in Kuantan and explore their services." />
            <Step number={2} title="Choose Your Doctor" description="Select the type of healthcare professional you need and pick your preferred doctor." />
            <Step number={3} title="Book & Confirm" description="Fill in your details, choose a date and time, and receive instant confirmation." />
            <Step number={4} title="Manage Appointments" description="View, modify, or cancel your appointments anytime through your dashboard." />
          </div>
        </div>
      </section>

      {/* Nearby Clinics */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Nearby Clinics in Kuantan</h2>
            <p className="text-on-surface-variant text-xl">Trusted healthcare partners in your local community.</p>
          </div>
          <Link className="text-primary font-bold text-lg hover:underline flex items-center gap-2 group" to="/find">
            View All Clinics
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </Link>
        </div>
        
        <div className="flex gap-8 overflow-x-auto no-scrollbar pb-12 -mx-6 px-6">
          <ClinicCard 
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuBzD3Acw3kjVb2ZbTPrYbamYGOx95zIkhWlirW4reOtj8F_KJ4BcjTWplYlWWYWPruKyhX1h7fJqU1Js5Am_GqNJ_UiebcvW8bFN3NCZihJ4jpoJWQ8ZjCaf_MVGrsjCVjpiQl-8juKfJ2gDwxN2feB3MwM-p5wPsKUn6WNtaxnpKh72nDPJNkGD1mDluYgUi5tURCaza2cGxbAoore_T8udKW5GkyfunbJIZgZGKtN51RuMK6cWThywaF-MPgij5vWtqgyF5J15JP9"
            title="Central Medical Plaza"
            location="Jalan Teluk Sisek, Kuantan"
            rating="4.9"
            tags={["Cardiology", "General Care"]}
          />
          <ClinicCard 
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuD4IqZ_7nxv299tamQvwsHzPTX_Pn8gB376JNshAjYQneH8l4EHzb2T8CEqZ8625eJUQyc9bx01mWmi_m0Yof18LYAFDY4-ylc0DifpDFjGbZyTV9yfO9ABhfhrsLFeWzfntnejl9sA6FlNgTYM_hyzcK_eriJA5wpu1ps7SWKYL_BwRhn3O21AHDCFjpxbZJHtCmwXB5DjiP3vuWJesU7dTEBmkuLaLKoW-gSiY1nK3ebBkRWNZChk3U0pkBz4EJntHWUWKfyluoTu"
            title="East Coast Specialist Center"
            location="Indera Mahkota, Kuantan"
            rating="4.8"
            tags={["Pediatrics", "Orthopedic"]}
          />
          <ClinicCard 
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuA58YCdDRIMO7m7ib0rw19av7xW15b5_aY2lLYI9zCkZPsB5mL5Y-SKtpDBZf7V7J6rk9T8zwRgrxVD-Bw5-29O7wbW7ucXIYqO2NSH3jes7aPsBOCtNxCoKhSh1Apo804n-CAzRGe_vTSmbCGV7TKrDedmDRMDOtdCB9k7MyFV4ipxx1Q--wY7TJjT2IhaT9tKTu25nPOgfrgUmTvSip08AD0tDuwmQXZX8WO1bQznzxRCSHcpDk1y4GCz0xDJMzFP3S8p6e29wjEP"
            title="Sanctuary Wellness Hub"
            location="Beserah, Kuantan"
            rating="5.0"
            tags={["Physiotherapy", "Wellness"]}
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 mx-4 mb-24">
        <div className="max-w-6xl mx-auto user-gradient rounded-[3rem] p-16 md:p-24 text-center text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-8 text-white tracking-tight">Ready to Get Started?</h2>
          <p className="text-xl md:text-2xl opacity-90 mb-16 max-w-2xl mx-auto leading-relaxed">Join thousands of users in Kuantan who trust our platform for their healthcare needs.</p>
          <div className="flex flex-wrap justify-center gap-8">
            <Link to="/find" className="bg-white text-primary px-12 py-5 rounded-2xl font-bold text-xl shadow-xl kinetic-hover">
              Browse Clinics
            </Link>
            <Link to="/playground" className="bg-white/10 backdrop-blur-md text-white border-2 border-white/30 px-12 py-5 rounded-2xl font-bold text-xl kinetic-hover">
              Try Interactive Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function Highlight({ icon, text }: { icon: string; text: string }) {
  return (
    <div className="flex items-center gap-4 bg-white shadow-xl border border-primary/5 px-8 py-4 rounded-full kinetic-hover">
      <span className="text-3xl">{icon}</span>
      <span className="font-bold text-on-surface text-lg">{text}</span>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-surface-container-high kinetic-hover group">
      <div className="text-6xl mb-8 group-hover:scale-110 transition-transform duration-500">{icon}</div>
      <h3 className="text-2xl font-bold mb-4 tracking-tight">{title}</h3>
      <p className="text-on-surface-variant leading-relaxed text-lg">{description}</p>
    </div>
  );
}

function Step({ number, title, description }: { number: number; title: string; description: string }) {
  return (
    <div className="text-center space-y-8">
      <div className="w-20 h-20 user-gradient text-white rounded-[2rem] flex items-center justify-center text-3xl font-bold mx-auto shadow-2xl rotate-3 group-hover:rotate-0 transition-transform">
        {number}
      </div>
      <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
      <p className="text-on-surface-variant leading-relaxed text-lg">{description}</p>
    </div>
  );
}

function ClinicCard({ image, title, location, rating, tags }: { image: string; title: string; location: string; rating: string; tags: string[] }) {
  return (
    <div className="min-w-[380px] bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-surface-container-high kinetic-hover group">
      <div className="h-56 overflow-hidden">
        <img 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
          src={image} 
          alt={title}
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="p-10">
        <div className="flex justify-between items-start mb-4">
          <h4 className="font-bold text-2xl tracking-tight">{title}</h4>
          <div className="flex items-center gap-1.5 text-orange-500 bg-orange-50 px-3 py-1 rounded-full">
            <Star size={16} fill="currentColor" />
            <span className="text-sm font-bold">{rating}</span>
          </div>
        </div>
        <p className="text-on-surface-variant text-lg mb-8">{location}</p>
        <div className="flex flex-wrap gap-3">
          {tags.map(tag => (
            <span key={tag} className="text-xs font-bold uppercase tracking-widest bg-surface-container px-4 py-2 rounded-xl text-primary">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
