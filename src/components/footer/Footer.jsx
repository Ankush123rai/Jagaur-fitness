import React from 'react';
import { FaInstagram, FaFacebookF, FaYoutube, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import Logo from '../logo/Logo';
import { Link } from 'react-router-dom';

const Footer = () => {
  // Styles for your brush image to turn red into yellow
  const imageBoxStyles = `relative h-72 w-full bg-[url('./images/trainers/bg-coach.png')] bg-cover bg-no-repeat 
    filter hue-rotate-[60deg] saturate-[1.5]
    before:absolute before:z-10 before:h-full before:w-full 
    before:bg-top before:bg-no-repeat before:grayscale before:transition-all before:duration-700 hover:before:grayscale-0`;

  return (
    <footer className="bg-[#0f0f0f] text-gray-400 py-12 px-6 font-sans border-t border-gray-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        
        {/* Brand Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-[#d4af37] flex items-center justify-center overflow-hidden bg-black">
              <Logo size="w-8" type="gold" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-white uppercase">
              Jaguar <span className="text-[#d4af37]">Fitness</span>
            </h2>
          </div>
          <p className="text-sm leading-relaxed max-w-xs">
            Transform your body. Ignite your passion. Unleash the beast within.
          </p>
          <div className="flex gap-4 pt-2">
            <FaInstagram className="hover:text-[#d4af37] cursor-pointer transition-colors" />
            <FaFacebookF className="hover:text-[#d4af37] cursor-pointer transition-colors" />
            <FaYoutube className="hover:text-[#d4af37] cursor-pointer transition-colors" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-[#d4af37] font-semibold text-lg mb-6">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            {['Home', 'About Us', 'Facilities', 'Membership', 'Contact'].map((link) => (
              <li key={link} className="hover:text-white transition-colors cursor-pointer w-fit">
                {link}
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-[#d4af37] font-semibold text-lg mb-6">Services</h3>
          <ul className="space-y-3 text-sm">
            {['Personal Training', 'Weight Loss Programs', 'Cardio Training', 'Strength Training', 'Diet Consultation'].map((service) => (
              <li key={service} className="hover:text-white transition-colors cursor-pointer w-fit">
                {service}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h3 className="text-[#d4af37] font-semibold text-lg mb-6">Contact Us</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-[#d4af37] mt-1 shrink-0" />
              <span>Koramangala, Maruthinagar, Bengaluru</span>
            </li>
            <li className="flex items-center gap-3">
              <FaPhoneAlt className="text-[#d4af37] shrink-0" />
              <span>+91 98440 55525</span>
            </li>
            <li className="flex items-center gap-3">
              <FaEnvelope className="text-[#d4af37] shrink-0" />
              <span>jaguarfitness2@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-gray-900 text-center text-xs tracking-wider">
        <p>© 2025 Jaguar Fitness. All rights reserved.</p>
        {/* design by Ankush Rai  https://www.linkedin.com/in/ankush-rai-7733871b5/ */}

        <Link target='blank' to="https://www.linkedin.com/in/ankush-rai-7733871b5/" className="text-[#d4af37] hover:text-white transition-colors">
          Design by Ankush Rai
        </Link>
      </div>
    </footer>
  );
};

export default Footer;