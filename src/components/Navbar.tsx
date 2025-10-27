import React, { useEffect, useState } from 'react';
import { MenuIcon, XIcon } from 'lucide-react';
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center">
              <span className={`text-2xl font-bold font-['Playfair_Display',_serif] ${isScrolled ? 'text-[#0077be]' : 'text-white'}`}>
                Ocean<span className="text-[#ff7e5f]">One</span>
              </span>
            </a>
          </div>
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="/" className={`${isScrolled ? 'text-[#0077be]' : 'text-white'} hover:text-[#ff7e5f] transition-colors duration-300`}>
              Home
            </a>
            <a href="/about" className={`${isScrolled ? 'text-[#0077be]' : 'text-white'} hover:text-[#ff7e5f] transition-colors duration-300`}>
              About Us
            </a>
            <a href="/packages" className={`${isScrolled ? 'text-[#0077be]' : 'text-white'} hover:text-[#ff7e5f] transition-colors duration-300`}>
              Packages
            </a>
            <a href="/contact" className={`${isScrolled ? 'text-[#0077be]' : 'text-white'} hover:text-[#ff7e5f] transition-colors duration-300`}>
              Contact
            </a>
            <a href="/booking" className="bg-[#ff7e5f] hover:bg-[#ff6a4a] text-white px-6 py-2 rounded-full font-medium transition-colors duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              Book Now
            </a>
          </div>
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className={`${isScrolled ? 'text-[#0077be]' : 'text-white'} p-2`}>
              {mobileMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Navigation */}
      {mobileMenuOpen && <div className="md:hidden bg-white shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="/" className="block px-3 py-2 text-[#0077be] hover:bg-[#f4e9d7] rounded-md">
              Home
            </a>
            <a href="/about" className="block px-3 py-2 text-[#0077be] hover:bg-[#f4e9d7] rounded-md">
              About Us
            </a>
            <a href="/packages" className="block px-3 py-2 text-[#0077be] hover:bg-[#f4e9d7] rounded-md">
              Packages
            </a>
            <a href="/contact" className="block px-3 py-2 text-[#0077be] hover:bg-[#f4e9d7] rounded-md">
              Contact
            </a>
            <a href="/booking" className="block px-3 py-2 bg-[#ff7e5f] text-white rounded-md font-medium">
              Book Now
            </a>
          </div>
        </div>}
    </nav>;
};
export default Navbar;