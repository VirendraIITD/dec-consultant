import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="relative bg-gradient-to-r from-[#0f172a] via-[#1e3a8a] to-[#0f172a] text-white mt-auto overflow-hidden">
      
      {/* Glowing Top Line */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-sky to-transparent opacity-70 z-20"></div>

      <div className="max-w-7xl mx-auto px-6 pt-16 relative z-10">
        
        {/* TOP SECTION: Brand, Quick Links, Contact all on the SAME horizontal line */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 mb-8">
          
          {/* Brand Column */}
          <div className="text-left">
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src="/dec-logo.png"
                alt="Douglas Educational Consultants"
                className="h-10 w-auto group-hover:scale-105 transition-transform"
              />
              <div className="flex flex-col text-left">
                <span className="text-xl font-bold text-white leading-tight">
                  Douglas Educational Consultants
                </span>
                <span className="text-sky text-sm font-semibold tracking-wide">
                  Delhi, India
                </span>
              </div>
            </Link>
          </div>

          {/* Right side: Quick Links & Contact grouped on the same line */}
          <div className="flex gap-10 md:gap-16 text-left">
            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-white mb-4 leading-none">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/" className="hover:text-sky transition">Home</Link></li>
                <li><Link to="/jobs" className="hover:text-sky transition">Browse Jobs</Link></li>
                <li><Link to="/talent-pool" className="hover:text-sky transition">Talent Pool</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-white mb-4 leading-none">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="mailto:reachdouglas@gmail.com" className="hover:text-sky transition">
                    reachdouglas@gmail.com
                  </a>
                </li>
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
        </div>

        {/* WHITE LINE + COPYRIGHT ROW */}
        <div className="border-t border-white/20 pt-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-400 relative z-20">
          <p>© 2026 Douglas Educational Consultants. All rights reserved.</p>
          <p>Built by PHAZE AI PVT LIMITED</p>
        </div>
      </div>

      {/* DOUGLAS WATERMARK CENTERED BELOW COPYRIGHT */}
      <div className="w-full flex justify-center pointer-events-none select-none overflow-hidden relative z-0 pb-2">
        <span className="text-[16vw] font-black text-white/[0.04] tracking-tighter uppercase whitespace-nowrap leading-[0.8]">
          Douglas
        </span>
      </div>

    </footer>
  );
}

export default Footer;