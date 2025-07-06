import React, { useEffect, useState, useRef } from 'react';
import { Crown, Sparkles, ChefHat } from 'lucide-react';

// FloatingElement Component
const FloatingElement = ({ children, delay = 0, direction = 'up' }) => {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const transformMap = {
    left: 'translateX(-20px)',
    right: 'translateX(20px)',
    up: 'translateY(20px)',
    down: 'translateY(-20px)'
  };

  return (
    <div
      ref={ref}
      className="transition-all duration-700 ease-out will-change-transform"
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'translate(0)' : transformMap[direction] || 'translateY(20px)',
        transitionDelay: `${delay}ms`
      }}
    >
      {children}
    </div>
  );
};

const SignatureDishesSection = () => {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const signatureDishes = [
    {
      id: 1,
      name: 'Chicken 65',
      description: 'The legendary dish created in 1965. Our signature creation that put Chennai on the culinary map.',
      image: 'images/65 s.png'
    },
    {
      id: 2,
      name: 'Royal Chicken Biryani',
      description: 'Our crown jewel biryani, prepared with the finest basmati rice and traditional royal spices.',
      image: 'images/cb.png'
    },
    {
      id: 3,
      name: 'Buhari Special Mutton',
      description: 'A royal delicacy that has been perfected over decades, representing our culinary heritage.',
      image: 'images/mutton.png'
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-amber-100 relative overflow-hidden">
      {/* Soft Blurred Background Shapes */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-amber-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-rose-400 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <FloatingElement delay={0}>
            <div className="relative inline-block mb-4">
              <Crown className="h-10 w-10 text-amber-600 mx-auto animate-pulse" />
            </div>
          </FloatingElement>

          <FloatingElement delay={200}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 bg-clip-text text-transparent mb-4 px-4">
              Our Signature Dishes
            </h2>
            <div className="w-12 sm:w-20 h-1 bg-gradient-to-r from-amber-500 to-rose-500 mx-auto mb-4 rounded-full"></div>
            <p className="text-sm sm:text-base md:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed font-light px-4">
              Discover the legendary creations that made Buhari Hotel Chennai's most celebrated restaurant.
            </p>
          </FloatingElement>
        </div>

        {/* Dish Stickers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {signatureDishes.map((dish, index) => (
            <FloatingElement key={dish.id} delay={index * 300}>
              <div
                className="relative group cursor-pointer transition-transform duration-500"
                onMouseEnter={() => setHoveredItem(dish.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                {/* Image as Sticker */}
                <div className={`relative w-full h-64 sm:h-72 transition-transform duration-500 rounded-2xl ${
                  hoveredItem === dish.id ? 'scale-105 rotate-1' : 'scale-100 rotate-0'
                }`}>
                  <div className={`absolute inset-0 rounded-2xl pointer-events-none transition-all duration-500 z-0 ${
                    hoveredItem === dish.id ? 'ring-4 ring-amber-400 blur-md opacity-40' : 'ring-0 opacity-0'
                  }`} />
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className={`w-full h-full object-contain z-10 relative transition-transform duration-700 ${
                      hoveredItem === dish.id ? 'scale-110' : 'scale-100'
                    }`}
                  />
                </div>

                {/* Text Content Below Image */}
                <div className="mt-3 text-center">
                  <h3 className={`text-lg font-bold transition-colors ${
                    hoveredItem === dish.id ? 'text-amber-600' : 'text-slate-800'
                  }`}>
                    {dish.name}
                  </h3>
                  <p className="text-sm text-slate-600 font-light max-w-xs mx-auto">
                    {dish.description}
                  </p>
                </div>
              </div>
            </FloatingElement>
          ))}
        </div>

        {/* Footer CTA */}
        <FloatingElement delay={1000}>
          <div className="mt-16 sm:mt-20 text-center px-4">
           
              
              <button className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-6 py-2 rounded-lg font-semibold text-sm transition-transform duration-300 hover:scale-105 shadow-md">
                Explore Full Menu
              </button>
            
          </div>
        </FloatingElement>
      </div>
    </section>
  );
};

export default SignatureDishesSection;
