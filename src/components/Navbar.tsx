import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import React from 'react';

export function Navbar() {
  const location = useLocation();
  const isDark = location.pathname === '/playground';

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 py-3 rounded-full mt-4 mx-auto max-w-7xl shadow-[0px_12px_32px_rgba(0,91,191,0.06)] font-sans text-sm tracking-tight transition-all duration-300",
      isDark ? "bg-slate-900/80 text-white" : "bg-white/80 backdrop-blur-xl"
    )}>
      <div className="flex items-center gap-8">
        <Link to="/" className={cn("text-2xl font-bold tracking-tighter", isDark ? "text-blue-400" : "text-primary")}>
          🏥 ClinicFinder
        </Link>
        <div className="hidden md:flex gap-6 items-center">
          <NavLink to="/" active={location.pathname === '/'} isDark={isDark}>Home</NavLink>
          <NavLink to="/find" active={location.pathname === '/find'} isDark={isDark}>Find Clinics</NavLink>
          <NavLink to="/my-bookings" active={location.pathname === '/my-bookings'} isDark={isDark}>My Bookings</NavLink>
          <NavLink to="/playground" active={location.pathname === '/playground'} isDark={isDark}>Interactive Demo</NavLink>
        </div>
      </div>
      <Link to="/book">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-semibold shadow-lg shadow-primary/20"
        >
          Book Appointment
        </motion.button>
      </Link>
    </nav>
  );
}

function NavLink({ to, children, active, isDark }: { to: string; children: React.ReactNode; active?: boolean; isDark?: boolean }) {
  return (
    <Link
      to={to}
      className={cn(
        "font-medium transition-all duration-300 hover:scale-105",
        active 
          ? (isDark ? "text-blue-300 border-b-2 border-blue-400" : "text-blue-700 border-b-2 border-blue-600 font-bold")
          : (isDark ? "text-slate-400 hover:text-blue-300" : "text-slate-500 hover:text-blue-700")
      )}
    >
      {children}
    </Link>
  );
}
