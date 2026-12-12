import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import Button from './Button';

function Navbar() {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // ⬅ NEW STATE FOR MOBILE
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    async function loadUser() {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);

      if (data.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', data.user.id)
          .single();
        setRole(profile?.role);
      }
    }
    loadUser();

    const { data: listener } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        setUser(session?.user || null);
        if (session?.user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', session.user.id)
            .single();
          setRole(profile?.role);
        } else {
          setRole(null);
        }
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate('/');
  }

  const isActive = (path) => location.pathname === path;

  const NavLink = ({ to, children }) => {
    const active = isActive(to);
    return (
      <Link 
        to={to} 
        className={`relative pb-1 text-sm transition-colors ${
          active ? 'text-white font-bold' : 'text-gray-300 hover:text-white font-medium'
        }`}
      >
        {children}
        <span 
          className={`absolute left-0 bottom-0 w-full h-[2px] bg-white transition-all duration-300 ${
            active ? 'opacity-100 shadow-[0_0_8px_rgba(255,255,255,0.8)]' : 'opacity-0'
          }`}
        ></span>
      </Link>
    );
  };

  return (
    <nav className="relative bg-gradient-to-r from-[#0f172a] via-[#1e3a8a] to-[#0f172a] border-b border-white/10 sticky top-0 z-50 shadow-lg">
      
      {/* Glowing Bottom Line */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-sky to-transparent opacity-70"></div>

      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between relative z-10">
        
        {/* Logo & Brand Name */}
        <Link to="/" className="flex items-center gap-2 md:gap-3 group shrink-0">
          <img
            src="/dec-logo.png"
            alt="Douglas Educational Consultants"
            className="h-10 md:h-14 w-auto group-hover:scale-105 transition-transform"
          />
          <div className="flex flex-col justify-center">
            <span className="text-[12px] md:text-[17px] font-bold text-white leading-tight tracking-wide">
              Douglas Educational
            </span>
            <span className="text-[8px] md:text-[11px] tracking-widest text-sky font-bold leading-tight">
              Consultants
            </span>
          </div>
        </Link>

        {/* 🖥️ DESKTOP NAVIGATION (Hidden on Mobile) */}
        <div className="hidden lg:flex items-center gap-6 md:gap-8">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/jobs">Jobs</NavLink>
          <NavLink to="/talent-pool">Talent Pool</NavLink>
          <NavLink to="/partner-with-us">Get in Touch</NavLink>
          <NavLink to="/about">About Us</NavLink>

          {role === 'admin' && (
            <div className="border-l border-white/20 pl-6 flex items-center">
              <Link 
                to="/admin" 
                className={`relative pb-1 text-sm transition-colors ${
                  location.pathname.startsWith('/admin') ? 'text-sky font-bold' : 'text-gray-300 hover:text-sky font-medium'
                }`}
              >
                👨‍💼 Admin
              </Link>
            </div>
          )}

          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-300 hidden xl:block">👤 {user.email.split('@')[0]}</span>
              <Button onClick={handleLogout} isSmall={true}>Logout</Button>
            </div>
          ) : (
            <Button to="/login" isSmall={true}>Login</Button>
          )}
        </div>

        {/* 📱 MOBILE BUTTON & MENU (Hidden on Desktop) */}
        <div className="flex lg:hidden items-center gap-3">
          {!user && <Button to="/login" isSmall={true}>Login</Button>}
          
          {/* Hamburger Icon */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white p-2 focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* 📱 MOBILE DROPDOWN MENU */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#0f172a] border-t border-white/10 shadow-xl flex flex-col px-4 py-4 space-y-4">
          <Link to="/" className="text-gray-300 hover:text-white font-medium text-base pb-2 border-b border-white/10">Home</Link>
          <Link to="/jobs" className="text-gray-300 hover:text-white font-medium text-base pb-2 border-b border-white/10">Jobs</Link>
          <Link to="/talent-pool" className="text-gray-300 hover:text-white font-medium text-base pb-2 border-b border-white/10">Talent Pool</Link>
          <Link to="/partner-with-us" className="text-gray-300 hover:text-white font-medium text-base pb-2 border-b border-white/10">Get in Touch</Link>
          <Link to="/about" className="text-gray-300 hover:text-white font-medium text-base pb-2 border-b border-white/10">About Us</Link>

          {role === 'admin' && (
            <Link to="/admin" className="text-sky font-bold text-base pb-2 border-b border-white/10">👨‍💼 Admin</Link>
          )}

          {user && (
            <div className="pt-2">
              <p className="text-xs text-gray-400 mb-2">Logged in as: {user.email}</p>
              <Button onClick={handleLogout} fullWidth={true}>Logout</Button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;