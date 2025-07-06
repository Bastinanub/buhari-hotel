import React from 'react';
import { Award, Clock, Users } from 'lucide-react';

// Floating Element with Slide-In + Floating Loop
const FloatingElement = ({ children, delay = 0, direction = 'up', floatSpeed = 'medium' }) => {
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

  const floatClass =
    floatSpeed === 'fast'
      ? 'animate-floating-fast'
      : floatSpeed === 'slow'
      ? 'animate-floating-slow'
      : 'animate-floating';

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
    <section className="py-16 sm:py-20 bg-gradient-to-br from-yellow-200 to-amber-200  overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Title */}
        <FloatingElement delay={200} direction="up" floatSpeed="medium">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-yellow-900 mb-4">
              The Legendary Chicken 65
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Born in 1965 at Buhari Hotel Chennai, Chicken 65 became an iconic dish that defines
              South Indian cuisine. Our original recipe remains unchanged, delivering the same
              authentic taste that made it famous.
            </p>
          </div>
        </FloatingElement>

        {/* Glitter Floating Image */}
        <FloatingElement delay={0} direction="up" floatSpeed="slow">
          <div className="relative mb-16">
            <div className="mx-auto w-full max-w-md sm:max-w-lg md:max-w-xl relative rounded-full shimmer-container hover:scale-105 transition-transform duration-500">
              <img
                src="images/65 s.png"
                alt="Original Chicken 65"
                className="w-full h-auto object-contain relative z-10"
              />
              <div className="absolute inset-0 rounded-full shimmer-glow z-0"></div>
            </div>
          </div>
        </FloatingElement>

        {/* Floating Text Grid with Slide-In */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <FloatingElement delay={300} direction="left" floatSpeed="slow">
            <div className="text-center px-4">
              <div className="flex items-center justify-center mb-3">
                <Award className="h-6 w-6 text-yellow-500" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-yellow-800 mb-2">
                The Original Recipe
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                Created in 1965, Chicken 65 features tender chicken marinated in a secret blend of spices,
                fried and tossed with curry leaves and green chilies. The name? The year of origin!
              </p>
            </div>
          </FloatingElement>

          <FloatingElement delay={400} direction="up" floatSpeed="medium">
            <div className="text-center px-4">
              <div className="flex items-center justify-center mb-3">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-yellow-800 mb-2">
                A Legacy of Taste
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                Over 5 decades of tradition. We’ve preserved the same recipe and royal craftsmanship
                that built its iconic legacy in Chennai and beyond.
              </p>
            </div>
          </FloatingElement>

          <FloatingElement delay={500} direction="right" floatSpeed="fast">
            <div className="text-center px-4">
              <div className="flex items-center justify-center mb-3">
                <Users className="h-6 w-6 text-yellow-500" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-yellow-800 mb-2">
                Chennai's Pride
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                Loved by millions and featured across global food shows, Chicken 65 continues to be
                our most celebrated dish in every Buhari branch.
              </p>
            </div>
          </FloatingElement>
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
          100% { transform: translateY(0px); }
        }

        .animate-floating {
          animation: float 5s ease-in-out infinite;
        }

        .animate-floating-slow {
          animation: float 8s ease-in-out infinite;
        }

        .animate-floating-fast {
          animation: float 3s ease-in-out infinite;
        }

        .shimmer-container {
          position: relative;
          z-index: 1;
        }

        .shimmer-glow::before {
          content: '';
          position: absolute;
          top: -10%;
          left: -10%;
          width: 120%;
          height: 120%;
          border-radius: 50%;
          background: radial-gradient(circle at 50% 50%, rgba(255, 204, 102, 0.5), transparent 60%);
          animation: glitter 3s infinite ease-in-out;
          z-index: -1;
          filter: blur(8px);
        }

        @keyframes glitter {
          0%, 100% {
            transform: rotate(0deg) scale(1);
            opacity: 0.6;
          }
          50% {
            transform: rotate(180deg) scale(1.05);
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
};

export default Chicken65Section;
