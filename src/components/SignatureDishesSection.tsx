'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Crown } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const SignatureDishesSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.3 });

  return (
    <section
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
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 xl:gap-20">

          {/* Image sliding from right */}
          <motion.div
            className="w-full lg:w-1/2"
            initial={{ x: 200, opacity: 0 }}
            animate={{ x: isInView ? 0 : 200, opacity: isInView ? 1 : 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Image
              src="/images/serving st.png"
              alt="Serving Illustration"
              width={600}
              height={500}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Text Content sliding from left with staggered delays */}
          <div className="w-full lg:w-1/2 space-y-6">
            <motion.div
              initial={{ x: -200, opacity: 0 }}
              animate={{ x: isInView ? 0 : -200, opacity: isInView ? 1 : 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
              className="flex items-center gap-3"
            >
              <Crown className="h-8 w-8 text-amber-600 animate-pulse" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Signature Creations
              </h2>
            </motion.div>

            <motion.div
              initial={{ x: -200, opacity: 0 }}
              animate={{ x: isInView ? 0 : -200, opacity: isInView ? 1 : 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="w-20 h-1 bg-amber-500"></div>
            </motion.div>

            <motion.p
              initial={{ x: -200, opacity: 0 }}
              animate={{ x: isInView ? 0 : -200, opacity: isInView ? 1 : 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="text-3xl text-gray-700"
            >
              The legendary dishes that define Buhari's culinary excellence
            </motion.p>

            <motion.p
              initial={{ x: -200, opacity: 0 }}
              animate={{ x: isInView ? 0 : -200, opacity: isInView ? 1 : 0 }}
              transition={{ duration: 0.6, delay: 1.5 }}
              className="text-4xl font-semibold text-amber-700"
            >
              We Serve with Honour.
            </motion.p>

            <motion.div
              initial={{ x: -200, opacity: 0 }}
              animate={{ x: isInView ? 0 : -200, opacity: isInView ? 1 : 0 }}
              transition={{ duration: 0.6, delay: 1.7 }}
              className="pt-4"
            >
              <Link href="/menu">
                <button className="px-8 py-3 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-full transition-all transform hover:scale-105 shadow-lg">
                  Explore Full Menu &gt;&gt;
                </button>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignatureDishesSection;
