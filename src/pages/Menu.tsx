import React, { useState, useEffect } from 'react';

const Menu = () => {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  const menuItems = [
    { id: 1, name: 'Chicken 65', image: 'images/c 65.jpg',alt:'chicken 65' },
    { id: 2, name: 'Chicken Biryani', image: 'images/chicken biriyani 2.jpg', alt:'chicken biryani' },
    { id: 3, name: 'Buhari Special Mutton biriyani', image: 'images/mutton biriyani.jpg', alt: 'mutton biriyani'},
    { id: 4, name: 'Idiyapam biriyani', image: 'images/idiyappam biriyani.jpg', alt: 'idiyappam biriyani' },
    { id: 5, name: 'Family pack mutton biriyani', image: 'images/family pack mb.jpg', alt: 'family pack mutton biriyani' },
    { id: 6, name: 'Ceylon Parotta', image: 'images/cylon parotta.jpg', alt: 'ceylon parotta' },
    { id: 7, name: 'Kothu parotta', image: 'images/kothu parotta.jpg', alt: 'kothu parotta' },
    { id: 8, name: 'Curry Dosa', image: 'images/kari dosa.jpg', alt: 'curry dosa' },
    { id: 9, name: 'Tandoori non-veg platter', image: 'images/tandoori non veg platter.jpg', alt: 'tandoori non-veg platter' },
    { id: 10, name: 'Vegetable Biryani', image: 'https://images.pexels.com/photos/8103877/pexels-photo-8103877.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { id: 11, name: 'Chicken 65', image: 'images/65 s.png' },
    { id: 12, name: 'Chicken 65', image: 'images/65 s.png' },
    { id: 13, name: 'Chicken 65', image: 'images/65 s.png' },
    { id: 14, name: 'Chicken 65', image: 'images/65 s.png' },
    { id: 15, name: 'Chicken 65', image: 'images/65 s.png' },
    { id: 16, name: 'Chicken 65', image: 'images/65 s.png' },
    { id: 17, name: 'Chicken 65', image: 'images/65 s.png' },
    { id: 18, name: 'Chicken 65', image: 'images/65 s.png' },
    { id: 19, name: 'Chicken 65', image: 'images/65 s.png' },
    { id: 20, name: 'Chicken 65', image: 'images/65 s.png' },
    { id: 21, name: 'Chicken 65', image: 'images/65 s.png' },
    { id: 22, name: 'Chicken 65', image: 'images/65 s.png' },
    { id: 23, name: 'Chicken 65', image: 'images/65 s.png' },
    { id: 24, name: 'Chicken 65', image: 'images/65 s.png' },
    { id: 25, name: 'Chicken 65', image: 'images/65 s.png' },
    { id: 26, name: 'Chicken 65', image: 'images/65 s.png' },
    { id: 27, name: 'Chicken 65', image: 'images/65 s.png' },
    { id: 28, name: 'Chicken 65', image: 'images/65 s.png' },
    { id: 29, name: 'Chicken 65', image: 'images/65 s.png' },
    { id: 30, name: 'Chicken 65', image: 'images/65 s.png' },
    { id: 31, name: 'Chicken 65', image: 'images/65 s.png' },
    { id: 32, name: 'Chicken 65', image: 'images/65 s.png' }
  ];


  useEffect(() => {
    setVisibleItems([]);
    const timer = setInterval(() => {
      setVisibleItems(prev => {
        if (prev.length < menuItems.length) {
          return [...prev, prev.length];
        }
        return prev;
      });
    }, 200);
    return () => clearInterval(timer);
  }, [menuItems.length]);

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#F8F5E2' }}>
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-center text-ruby-800 mb-20">
          Our Royal Menu
        </h1>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {menuItems.map((item, index) => (
            <div
              key={item.id}
              className={`transition-opacity duration-700 ease-out transform ${
                visibleItems.includes(index) ? 'opacity-100' : 'opacity-0'
              } animate-float`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <div className="relative group">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-28 sm:h-60 object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-white text-sm sm:text-base font-semibold text-center px-2">
                      {item.name}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating animation */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Menu;
