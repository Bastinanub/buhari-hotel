import React, { useState, useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const FloatingElement = ({ children, delay = 0, direction = 'up' }) => {
  const ref = useRef(null);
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

const AboutSection = () => {
  return (
   <section id="about" className="relative py-12 sm:py-20 overflow-hidden" style={{ backgroundColor: '#2E0D14' }}>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <FloatingElement delay={0}>
            <div className="relative inline-block">
            </div>
          </FloatingElement>
          <FloatingElement delay={200}>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-yellow-500 to-orange-400 mb-4 sm:mb-6 tracking-wide">
              About us
            </h1>
            
          </FloatingElement>
          <FloatingElement delay={300}>
            <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-yellow-400 to-amber-500 mx-auto mb-4 sm:mb-6"></div>
          </FloatingElement>
        </div>

      {/* Carousel */}
<FloatingElement delay={400}>
  <Swiper
    modules={[Pagination, Autoplay]}
    pagination={{ clickable: true }}
    autoplay={{ delay: 5000 }}
    loop={true}
    className="w-full rounded-xl shadow-xl overflow-hidden" style={{ backgroundColor: '#F8F5E2' }}
  >
    {[
      {
        title: 'The Royal Beginning',
        text1: "Buhari Hotel is a legendary multi-cuisine restaurant chain in Chennai, established in 1951 by A.M. Buhari.",
        text2: "Famous for its iconic biryani and South Indian and Mughlai dishes, it symbolizes tradition and culinary excellence.",
        img: 'images/food.png'
      }
    ].map((item, idx) => (
      <SwiperSlide key={idx}>
        <div className="flex flex-col lg:flex-row items-center gap-6 sm:gap-10 py-10 px-4 sm:px-8">
          <img
            src={item.img}
            alt={item.title}
            className="w-full lg:w-1/2 h-64 sm:h-80 object-cover rounded-xl shadow-lg"
          />
          <div className="lg:w-1/2 text-center lg:text-left space-y-3">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-gold-500">
              {item.title}
            </h3>
            <p className="text-sm sm:text-base text-gray-800 font-bold leading-relaxed">
              {item.text1}
            </p>
            <p className="text-sm sm:text-base text-gray-800 font-bold leading-relaxed">
              {item.text2}
            </p>
          </div>
        </div>
      </SwiperSlide>
    ))}
  </Swiper>
</FloatingElement>

      </div>
    </section>
  );
};

export default AboutSection;
