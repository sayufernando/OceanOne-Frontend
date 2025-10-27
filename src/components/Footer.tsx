import React, { memo } from 'react';
import { MapPinIcon, PhoneIcon, MailIcon, InstagramIcon, FacebookIcon, TwitterIcon } from 'lucide-react';
const Footer = () => {
  return <footer className="bg-[#0077be] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <h3 className="text-2xl font-['Playfair_Display',_serif] font-bold mb-6">
              Ocean<span className="text-[#ff7e5f]">One</span>
            </h3>
            <p className="mb-6 text-white/80">
              Experience the perfect blend of luxury and nature at Sri Lanka's
              premier beachfront resort, where every moment becomes a treasured
              memory.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors duration-300">
                <FacebookIcon size={20} />
              </a>
              <a href="#" className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors duration-300">
                <InstagramIcon size={20} />
              </a>
              <a href="#" className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors duration-300">
                <TwitterIcon size={20} />
              </a>
            </div>
          </div>
          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-['Playfair_Display',_serif] font-bold mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors duration-300">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors duration-300">
                  Accommodations
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors duration-300">
                  Dining
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors duration-300">
                  Spa & Wellness
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors duration-300">
                  Activities
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors duration-300">
                  Gallery
                </a>
              </li>
            </ul>
          </div>
          {/* Contact */}
          <div>
            <h4 className="text-xl font-['Playfair_Display',_serif] font-bold mb-6">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex">
                <MapPinIcon className="h-6 w-6 mr-3 flex-shrink-0" />
                <span className="text-white/80">
                  Bentota Beach, Southern Province, Sri Lanka
                </span>
              </li>
              <li className="flex">
                <PhoneIcon className="h-6 w-6 mr-3 flex-shrink-0" />
                <span className="text-white/80">+94 34 567 8901</span>
              </li>
              <li className="flex">
                <MailIcon className="h-6 w-6 mr-3 flex-shrink-0" />
                <span className="text-white/80">info@oceanoneresort.com</span>
              </li>
            </ul>
          </div>
          {/* Newsletter */}
          <div>
            <h4 className="text-xl font-['Playfair_Display',_serif] font-bold mb-6">
              Newsletter
            </h4>
            <p className="mb-4 text-white/80">
              Subscribe to receive special offers and updates.
            </p>
            <form className="space-y-3">
              <input type="email" placeholder="Your email address" className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#ff7e5f]" />
              <button type="submit" className="w-full bg-[#ff7e5f] hover:bg-[#ff6a4a] text-white py-3 rounded-lg font-medium transition-colors duration-300">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        {/* Book Now Banner */}
        <div className="mt-16 mb-8 bg-[#f4e9d7] text-[#0077be] p-8 rounded-xl shadow-lg flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h4 className="text-2xl font-['Playfair_Display',_serif] font-bold mb-2">
              Ready for an unforgettable experience?
            </h4>
            <p className="text-gray-700">
              Book your stay now and enjoy exclusive benefits.
            </p>
          </div>
          <a href="/booking" className="mt-6 md:mt-0 inline-block bg-[#0077be] hover:bg-[#006ba9] text-white px-8 py-4 rounded-full font-medium transition-colors duration-300 shadow-md hover:shadow-lg">
            Book Now
          </a>
        </div>
        {/* Copyright */}
        <div className="pt-8 mt-8 border-t border-white/20 text-center text-white/60">
          <p>
            &copy; {new Date().getFullYear()} OceanOne Resort. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>;
};
export default Footer;