import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import Home from './pages/Home';
import FindClinic from './pages/FindClinic';
import Booking from './pages/Booking';
import Confirmation from './pages/Confirmation';
import Playground from './pages/Playground';
import MyBookings from './pages/MyBookings';
import { useEffect } from 'react';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppContent() {
  const location = useLocation();
  const hideNavFooter = location.pathname === '/confirmation';

  return (
    <div className="flex flex-col min-h-screen">
      {!hideNavFooter && <Navbar />}
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/find" element={<FindClinic />} />
        <Route path="/book" element={<Booking />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/playground" element={<Playground />} />
        <Route path="/my-bookings" element={<MyBookings />} />
      </Routes>
      {!hideNavFooter && location.pathname !== '/find' && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
