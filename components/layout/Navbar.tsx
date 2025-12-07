import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight } from 'lucide-react';
import { NAV_ITEMS, ASSETS } from '../../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const isLightPage = location.pathname === '/contact' || location.pathname === '/services';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    if (isOpen) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'unset';
    }
  }, [location, isOpen]);

  // Logic: 
  // If Scrolled: White Pill with Dark Text.
  // If Not Scrolled & Home (Dark Bg): White Text.
  // If Not Scrolled & Light Page: Dark Text.

  const isHome = location.pathname === '/';
  
  // Base text color when NOT scrolled
  const baseTextColor = isHome ? 'text-white' : 'text-pmw-navy';
  
  // Navbar container classes
  const navClasses = scrolled 
    ? 'bg-white/90 backdrop-blur-lg shadow-lg py-3 mt-4 rounded-full mx-4 border border-white/20' 
    : 'bg-transparent py-6 border-transparent';
    
  const containerClasses = scrolled ? 'px-6' : 'px-6 container mx-auto';
  
  // Text color determination
  const textColor = scrolled ? 'text-pmw-navy' : baseTextColor;
  const hoverColor = scrolled ? 'hover:text-pmw-orange' : (isHome ? 'hover:text-pmw-gold' : 'hover:text-pmw-orange');

  // Button style
  const buttonClass = scrolled 
     ? 'bg-pmw-navy text-white hover:bg-pmw-orange' 
     : (isHome ? 'bg-white text-pmw-navy hover:bg-pmw-gold hover:text-white' : 'bg-pmw-navy text-white hover:bg-pmw-orange');

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navClasses} max-w-7xl mx-auto`}>
        <div className={`flex justify-between items-center ${containerClasses}`}>
          {/* LOGO */}
          <Link to="/" className="flex items-center space-x-3 group relative z-50">
             <img 
              src={ASSETS.LOGO_FULL} 
              alt="Phalane Miracle Wheels" 
              className={`w-auto object-contain transition-all duration-500 ${scrolled ? 'h-8' : 'h-10'}`}
             />
             <div className="flex flex-col">
               <span className={`font-heading font-extrabold leading-none tracking-wide transition-colors duration-300 ${textColor} ${scrolled ? 'text-sm' : 'text-base'}`}>
                 PHALANE
               </span>
               <span className="font-heading font-bold text-[0.5rem] leading-none tracking-[0.2em] text-pmw-orange mt-0.5">
                 MIRACLE WHEELS
               </span>
             </div>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-bold uppercase tracking-widest transition-all duration-300 ${
                  location.pathname === item.path ? 'text-pmw-orange' : `${textColor} ${hoverColor}`
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/contact">
              <button className={`px-6 py-2.5 rounded-full font-bold shadow-md transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-2 text-sm ${buttonClass}`}>
                Book Repair
              </button>
            </Link>
          </div>

          {/* MOBILE TOGGLE */}
          <button 
            className={`md:hidden focus:outline-none z-50 p-2 ${textColor}`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} className="text-white" /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU OVERLAY */}
      <div 
        className={`fixed inset-0 bg-pmw-navy/98 backdrop-blur-xl z-40 transition-all duration-500 flex flex-col justify-center items-center ${
          isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible pointer-events-none'
        }`}
      >
        <div className="flex flex-col space-y-8 text-center w-full px-8 relative z-10">
          {NAV_ITEMS.map((item, idx) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="text-3xl font-heading font-bold text-white hover:text-pmw-orange transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setIsOpen(false)}>
             <button className="bg-white text-pmw-navy text-lg px-8 py-4 rounded-full font-bold mt-4 shadow-xl">
              Book Repair
            </button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;