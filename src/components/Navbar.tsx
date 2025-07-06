import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Crown } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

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
  className={`fixed w-full z-50 transition-all duration-300 shadow-lg ${
    scrolled ? '' : 'bg-transparent'
  }`}
  style={{
    backgroundColor: scrolled ? '#335C67' : 'transparent',
  }}
>
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex justify-between items-center h-16">
      <Link to="/" className="flex items-center space-x-2">
        <img
          src="images/buhari hotel logo.png"
          alt="Buhari Hotel Icon"
          className="h-12 w-12 object-contain"
        />
        <img
          src="images/buhari text.png"
          alt="Buhari Hotel Text"
          className="h-6 sm:h-8 w-auto object-contain"
          style={{ filter: 'none' }}
        />
      </Link>

      <div className="hidden md:block">
        <div className="ml-10 flex items-baseline space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 focus:outline-none ${
                location.pathname === item.path
                  ? 'text-gold-500 bg-[#0A400C]'
                  : scrolled
                  ? 'text-white hover:text-gold-400 hover:bg-[#0A400C]'
                  : 'text-white hover:text-gold-300'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`p-2 rounded-md ${scrolled ? 'text-white' : 'text-white'}`}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
    </div>
  </div>

  {isOpen && (
    <div className="md:hidden">
      <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-[#0A400C] shadow-lg">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-gold-400 hover:bg-gold-100"
            onClick={() => setIsOpen(false)}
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