import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="relative bg-gradient-to-r from-[#0f172a] via-[#1e3a8a] to-[#0f172a] text-white mt-auto border-t border-white/10 overflow-hidden">
      
      {/* Glowing Top Line */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-sky to-transparent opacity-70 z-20"></div>

      {/* 🎯 MASSIVE BACKGROUND TEXT (DO NOT MOVE) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden select-none z-0">
        <span className="text-[18vw] font-black text-white/[0.03] tracking-tighter uppercase whitespace-nowrap leading-none">
          Douglas
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 relative z-10">
        
        {/* Top Section: Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Column */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4 group">
              <img
                src="/dec-logo.png"
                alt="Douglas Educational Consultants"
                className="h-10 w-auto group-hover:scale-105 transition-transform"
              />
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white leading-tight">
                  Douglas Educational Consultants<br /> 
                  <span className="text-sky text-sm font-semibold tracking-wide">
                    Delhi, India
                  </span>
                </span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 max-w-sm mt-4 leading-relaxed"></p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-sky transition">Home</Link></li>
              <li><Link to="/jobs" className="hover:text-sky transition">Browse Jobs</Link></li>
              <li><Link to="/talent-pool" className="hover:text-sky transition">Talent Pool</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="mailto:reachdouglas@gmail.com" className="hover:text-sky transition">reachdouglas@gmail.com</a></li>
              <li>
                <a 
                  href="https://www.linkedin.com/in/jyoti-mathur-2b042732" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-sky transition"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* ✅ Line cleanly between DOUGLAS and Copyright */}
        <div className="relative">
          <div className="absolute top-[65px] left-0 right-0 border-t border-white/15 pointer-events-none z-10"></div>

          {/* Bottom Section: Copyright (increased pt-12 to create gap below line) */}
          <div className="pt-16 flex flex-col md:flex-row items-center justify-between gap-8 text-xs text-gray-500 relative z-20">
            <p>© 2026 Douglas Educational Consultants. All rights reserved.</p>
            <p>Built by PHAZE AI PVT LIMITED</p>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;