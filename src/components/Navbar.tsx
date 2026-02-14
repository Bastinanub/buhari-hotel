'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Crown, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About', path: '/#about' },
    { name: 'Branches', path: '/#branches' },
    { name: 'Contact', path: '/#contact' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 shadow-lg ${scrolled ? '' : 'bg-transparent'
        }`}
      style={{
        backgroundColor: scrolled ? '#2E0D14' : 'transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <img
              src="/images/buhari hotel logo2.png"
              alt="Buhari Hotel Icon"
              className="h-12 w-12 object-contain"
            />
            <img
              src="/images/buhari text.png"
              alt="Buhari Hotel Text"
              className="h-6 sm:h-8 w-auto object-contain"
              style={{ filter: 'none' }}
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4 lg:space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.path}
                className={`px-3 py-2 rounded-md text-sm font-serif font-semibold tracking-wide transition-all duration-300 focus:outline-none ${pathname === item.path
                  ? 'text-gold-500 bg-[#F8F5E2]'
                  : scrolled
                    ? 'text-white hover:text-gold-400 hover:bg-[#F8F5E2]'
                    : 'text-[#2E0D14] hover:text-gold-600'
                  }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile Navigation Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md focus:outline-none ${scrolled ? 'text-white hover:text-gold-400' : 'text-[#2E0D14] hover:text-gold-600'
                }`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-xl absolute w-full left-0 z-50">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-serif font-semibold text-[#2E0D14] hover:text-gold-600 hover:bg-[#F8F5E2] transition-colors`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;