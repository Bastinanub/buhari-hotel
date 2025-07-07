import React from 'react';

// FloatingElement Component
const FloatingElement = ({ children, delay = 0, direction = 'up', floatSpeed = 'fast' }) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const ref = React.useRef(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const slideClass = isVisible
    ? 'opacity-100 translate-x-0 translate-y-0'
    : direction === 'left'
    ? 'opacity-0 -translate-x-10'
    : direction === 'right'
    ? 'opacity-0 translate-x-10'
    : direction === 'down'
    ? 'opacity-0 -translate-y-10'
    : 'opacity-0 translate-y-10';

  const floatClass = 'animate-floating-fast';

  return (
    <div
      ref={ref}
      className={`transform transition-all duration-700 ease-out ${slideClass} ${
        isVisible ? floatClass : ''
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const SignatureDishGallery = () => {
  const dishes = [
    {
      id: 1,
      name: 'Buhari Special Mutton',
      image: 'images/mutton biriyani.jpg',
    },
    {
      id: 2,
      name: 'Chicken 65',
      image: 'images/c 65.jpg',
    },
    {
      id: 3,
      name: 'Royal Chicken Biryani',
      image: 'images/chicken biriyani 2.jpg',
    }
  ];

  return (
    <section className="py-20 bg-[#F8F5E2] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          <h1 className="col-span-full text-3xl sm:text-4xl md:text-5xl font-serif text-center text-yellow-900 mb-10">
            Signature Dishes
            </h1>
          {dishes.map((dish, index) => (
            <FloatingElement key={dish.id} delay={index * 300} direction="up">
              <div className="text-center group">
                <div className="relative w-full max-w-sm mx-auto transition-transform duration-500 group-hover:scale-105">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-auto object-contain rounded-xl shadow-md"
                  />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-yellow-900 group-hover:text-amber-700 transition-colors">
                  {dish.name}
                </h3>
              </div>
            </FloatingElement>
          ))}
        </div>
      </div>

      {/* Floating Keyframes */}
      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
          100% {
            transform: translateY(0px);
          }
        }

        .animate-floating-fast {
          animation: float 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default SignatureDishGallery;
