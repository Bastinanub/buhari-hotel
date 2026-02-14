import React from 'react';
import Link from 'next/link';
import { Crown, MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className=" text-white" style={{ backgroundColor: '#2E0D14' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Crown className="h-8 w-8 text-gold-400" />
              <span className="text-2xl font-bold">Buhari Hotel</span>
            </div>
            <p className="text-gray-300 mb-4">
              Since 1965, serving authentic South Indian cuisine and the legendary Chicken 65 across Chennai.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-gold-400 transition-colors">
                Facebook
              </a>
              <a href="#" className="text-gray-300 hover:text-gold-400 transition-colors">
                Instagram
              </a>
              <a href="#" className="text-gray-300 hover:text-gold-400 transition-colors">
                Twitter
              </a>
            </div>
          </div>

          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-gold-400">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-gold-400" />
                <span className="text-gray-300">+91-44-2615-2627</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-gold-400" />
                <span className="text-gray-300">info@buharihotel.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-gold-400" />
                <span className="text-gray-300">11:00 AM - 11:00 PM</span>
              </div>
            </div>
          </div>

          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-gold-400">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-300 hover:text-gold-400 transition-colors">Home</Link></li>
              <li><Link href="/menu" className="text-gray-300 hover:text-gold-400 transition-colors">Menu</Link></li>
              <li><Link href="/#about" className="text-gray-300 hover:text-gold-400 transition-colors">About Us</Link></li>
              <li><Link href="/#branches" className="text-gray-300 hover:text-gold-400 transition-colors">Branches</Link></li>
              <li><Link href="/#contact" className="text-gray-300 hover:text-gold-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-gold-400">Main Branch</h3>
            <div className="flex items-start space-x-2">
              <MapPin className="h-4 w-4 text-gold-400 mt-1" />
              <span className="text-gray-300">
                No. 83, Anna Salai, Mount Road<br />
                Chennai - 600002
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-ruby-800 text-center">
          <p className="text-gray-300">
            &copy; 2024 Buhari Hotel. All rights reserved. |
            <a href="#" className="text-gold-400 hover:text-gold-300 ml-1">Privacy Policy</a> |
            <a href="#" className="text-gold-400 hover:text-gold-300 ml-1">Terms of Service</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;