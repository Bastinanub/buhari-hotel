'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';

const AboutSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.3 });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-20 md:py-32 overflow-hidden"
      style={{
        backgroundImage: `url('/images/bg.png')`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'left center',
      }}
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 xl:gap-20">
          {/* Image sliding from left */}
          <motion.div
            className="w-full lg:w-1/2"
            initial={{ x: -200, opacity: 0 }}
            animate={{
              x: isInView ? 0 : -200,
              opacity: isInView ? 1 : 0
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Image
              src="/images/chefs st.png"
              alt="Restaurant interior"
              width={800}
              height={600}
              className="w-full h-full object-cover rounded-lg shadow-xl"
            />
          </motion.div>

          {/* Content sliding in sequentially */}
          <div className="w-full lg:w-1/2 space-y-4 md:space-y-6">
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight"
              initial={{ x: 200, opacity: 0 }}
              animate={{ x: isInView ? 0 : 200, opacity: isInView ? 1 : 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
            >
              <span className="block">A Chennai Legend</span>
              <span className="block text-amber-600">Since 1951</span>
            </motion.h2>

            <motion.div
              className="w-20 h-1 bg-amber-500"
              initial={{ x: 200, opacity: 0 }}
              animate={{ x: isInView ? 0 : 200, opacity: isInView ? 1 : 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
            />

            <motion.p
              className="text-lg md:text-xl text-gray-700 leading-relaxed"
              initial={{ x: 200, opacity: 0 }}
              animate={{ x: isInView ? 0 : 200, opacity: isInView ? 1 : 0 }}
              transition={{ duration: 0.6, delay: 1.5 }}
            >
              Home of the iconic Buhari Biryani and pioneers of authentic South Indian & Mughlai cuisine.
            </motion.p>

            <motion.div
              className="pt-4"
              initial={{ x: 200, opacity: 0 }}
              animate={{ x: isInView ? 0 : 200, opacity: isInView ? 1 : 0 }}
              transition={{ duration: 0.6, delay: 2.0 }}
            >
              <h3 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">
                From Mount Road to Across Chennai
              </h3>
              <p className="text-gray-600 mb-6">
                Experience our legacy through The Mughal by Buhari - reviving regal Persian flavors.
              </p>
              <motion.button
                className="px-8 py-3 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-full transition-all duration-300 transform hover:scale-105"
                initial={{ x: 200, opacity: 0 }}
                animate={{ x: isInView ? 0 : 200, opacity: isInView ? 1 : 0 }}
                transition={{ duration: 0.6, delay: 2.5 }}
              >
                Our Story &gt;&gt;
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
