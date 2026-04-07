import { Link } from 'react-router-dom';
import { Globe, Share2 } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-950 w-full pt-20 pb-10 mt-auto">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <span className="text-xl font-bold text-white mb-6 block">WOWClinicFinder</span>
          <p className="text-slate-400 text-sm leading-relaxed">
            Your health matters to us. Redefining the digital healthcare experience through architectural precision and human-centric design.
          </p>
        </div>
        <div>
          <h5 className="text-xs uppercase tracking-widest font-bold text-white mb-6">Explore</h5>
          <ul className="space-y-4">
            <li><Link className="text-slate-400 text-sm hover:text-primary transition-colors" to="/find">Find Clinics</Link></li>
            <li><Link className="text-slate-400 text-sm hover:text-primary transition-colors" to="/my-bookings">My Bookings</Link></li>
            <li><Link className="text-slate-400 text-sm hover:text-primary transition-colors" to="/playground">Interactive Demo</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="text-xs uppercase tracking-widest font-bold text-white mb-6">Clinics</h5>
          <ul className="space-y-4">
            <li><Link className="text-slate-400 text-sm hover:text-primary transition-colors" to="#">Kuantan</Link></li>
            <li><Link className="text-slate-400 text-sm hover:text-primary transition-colors" to="#">Pahang</Link></li>
            <li><Link className="text-slate-400 text-sm hover:text-primary transition-colors" to="#">Malaysia</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="text-xs uppercase tracking-widest font-bold text-white mb-6">Legal</h5>
          <ul className="space-y-4 text-xs uppercase tracking-widest">
            <li><Link className="text-primary font-semibold hover:text-primary/80 transition-colors" to="#">Privacy Policy</Link></li>
            <li><Link className="text-slate-400 hover:text-primary transition-colors" to="#">Terms of Service</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-8 mt-20 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs uppercase tracking-widest text-slate-400">© 2026 WOWClinicFinder. All rights reserved.</p>
        <div className="flex gap-6">
          <Link className="text-slate-400 hover:text-primary transition-colors" to="#"><Globe size={20} /></Link>
          <Link className="text-slate-400 hover:text-primary transition-colors" to="#"><Share2 size={20} /></Link>
        </div>
      </div>
    </footer>
  );
}
