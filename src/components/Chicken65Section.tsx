import React from 'react';
import { Award } from 'lucide-react';

// Floating Element Component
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

const Chicken65Section = () => {
  return (
    <section className="py-16 sm:py-20 overflow-hidden bg-[#F8F5E2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Flex layout for image and text */}
        <div className="flex flex-col-reverse md:flex-row items-center md:items-start gap-12">
          {/* Left Side: Text */}
          <div className="w-full md:w-1/2 text-left">
            <FloatingElement delay={200} direction="left">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-yellow-900 mb-4">
                The Legendary Chicken 65
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed mb-6 max-w-xl">
                Born in 1965 at Buhari Hotel Chennai, Chicken 65 became an iconic dish that defines
                South Indian cuisine. Our original recipe remains unchanged, delivering the same
                authentic taste that made it famous.
              </p>
            </FloatingElement>

            {/* Fact Box */}
          </div>

          {/* Right Side: Image */}
          <div className="w-full md:w-1/2">
            <FloatingElement delay={300} direction="right">
              <div className="w-full max-w-md sm:max-w-lg md:max-w-xl transition-transform duration-500 hover:scale-105 mx-auto">
                <img
                  src="images/65 s.png"
                  alt="Original Chicken 65"
                  className="w-full h-auto object-contain rounded-xl"
                />
              </div>
            </FloatingElement>
          </div>
        </div>
      </div>

      {/* Floating Animation Keyframes */}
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

export default Chicken65Section;
