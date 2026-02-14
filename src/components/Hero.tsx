'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star, MapPin } from 'lucide-react';

// Floating animation component
const FloatingElement = ({ children, delay = 0, direction = 'up' }: { children: React.ReactNode, delay?: number, direction?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const getTransform = () => {
    if (!isInView) {
      switch (direction) {
        case 'left': return 'translateX(-40px)';
        case 'right': return 'translateX(40px)';
        case 'down': return 'translateY(-30px)';
        default: return 'translateY(30px)';
      }
    }
    return 'translate(0)';
  };

  return (
    <div
      ref={ref}
      className="transition-all duration-700 ease-out will-change-transform"
      style={{
        opacity: isInView ? 1 : 0,
        transform: getTransform(),
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

const Hero = () => {
  return (
    <section style={{ backgroundColor: '#F8F5E2' }} className="relative h-screen overflow-hidden pt-24 sm:pt-24">

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Animated Images */}
          <div className="flex flex-col items-center space-y-3 sm:space-y-4 mb-4">
            <FloatingElement delay={0}>
              <div className="relative w-52 sm:w-72 md:w-80 h-32 mx-auto">
                <Image
                  src="/images/buhari hotel logo2.png"
                  alt="Hero Part 1"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </FloatingElement>
            <FloatingElement delay={200}>
              <div className="relative w-52 sm:w-72 md:w-80 h-24 mx-auto">
                <Image
                  src="/images/buhari text.png"
                  alt="Buhari Hotel Text"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </FloatingElement>
            <FloatingElement delay={400}>
              <div className="relative w-40 sm:w-52 md:w-60 h-40 mx-auto">
                <Image
                  src="/images/hero 2.png"
                  alt="Hero Part 2"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </FloatingElement>
          </div>

          {/* Tagline */}
          <FloatingElement delay={600}>
            <p className="text-lg sm:text-xl md:text-2xl text-gold-600 mb-8 font-serif">
              Home of the Legendary Chicken 65
            </p>
          </FloatingElement>

          {/* Info Tags */}
          <FloatingElement delay={800}>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 mb-8">
              <div className="flex items-center space-x-2 text-[#2E0D14] font-semibold">
                <Star className="h-5 w-5 text-gold-400" />
                <span className="text-base sm:text-lg">Chennai's Royal Dining Experience</span>
              </div>
              <div className="flex items-center space-x-2 text-[#2E0D14] font-semibold">
                <MapPin className="h-5 w-5 text-gold-400" />
                <span className="text-base sm:text-lg">10 Branches Across Chennai</span>
              </div>
            </div>
          </FloatingElement>

          {/* Buttons */}
          <FloatingElement delay={1000} direction="up">
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
              <Link href="/menu" className="px-8 py-3 bg-gold-500 hover:bg-gold-600 text-white font-semibold rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200">
                View Menu
              </Link>
              <a href="#branches" className="px-8 py-3 bg-transparent border-2 border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-white font-semibold rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200">
                Find Branches
              </a>
            </div>
          </FloatingElement>
        </div>
      </div>
    </section>
  );
};

export default Hero;
