'use client';

import React from "react";
import { MapPin, Clock, Phone, Star, ExternalLink } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/pagination";

const BranchesSection = () => {
  const branches = [
    {
      name: "Mount Road (Triplicane)",
      address: "No. 83, Anna Salai, Mount Road, Chennai 600002",
      phone: "+91 44 2855 1951",
      timing: "Open Late",
      rating: "4.5",
      reviews: "2000+",
      googleUrl: "https://maps.google.com/?q=Buhari+Hotel+Mount+Road",
      image: "/images/branches/anna-nagar.jpg", // Placeholder - reusing existing
      isMain: true,
      notes: "Historic flagship"
    },
    {
      name: "Ashok Nagar",
      address: "T1 & T2, 1st Avenue, Jawaharlal Nehru Rd, Chennai 600083",
      phone: "044-64596162",
      timing: "11:00 AM - 11:00 PM",
      rating: "4.1",
      reviews: "1000+",
      googleUrl: "https://maps.google.com/?q=Buhari+Hotel+Ashok+Nagar",
      image: "/images/branches/t-nagar.jpg", // Placeholder
      isMain: false,
      notes: "Multicuisine"
    },
    {
      name: "Central (Egmore)",
      address: "No. 3/1, Opposite Central Station, EVR Periyar Rd, Chennai 600003",
      phone: "044-65323232",
      timing: "Convenient for travelers",
      rating: "4.2",
      reviews: "800+",
      googleUrl: "https://maps.google.com/?q=Buhari+Hotel+Central+Egmore",
      image: "/images/branches/adyar.jpg", // Placeholder
      isMain: false,
      notes: "Opposite Central Station"
    },
    {
      name: "T Nagar",
      address: "Gopathi Narayanaswami Chetty Rd, T Nagar, Chennai 600017",
      phone: "044-64577172",
      timing: "Busy urban spot",
      rating: "4.3",
      reviews: "900+",
      googleUrl: "https://maps.google.com/?q=Buhari+Hotel+T+Nagar",
      image: "/images/branches/t-nagar.jpg",
      isMain: false,
      notes: "Busy urban spot"
    },
    {
      name: "Velacheri",
      address: "Tharamani Road, Velacheri, Chennai",
      phone: "See Google",
      timing: "Open late",
      rating: "4.0",
      reviews: "500+",
      googleUrl: "https://maps.google.com/?q=Buhari+Hotel+Velacheri",
      image: "/images/branches/velachery.jpg",
      isMain: false,
      notes: "Open late"
    },
    {
      name: "Shenoy Nagar",
      address: "Shenoy Nagar, Chennai",
      phone: "Varies",
      timing: "11:00 AM - 11:00 PM",
      rating: "4.1",
      reviews: "400+",
      googleUrl: "https://maps.google.com/?q=Buhari+Hotel+Shenoy+Nagar",
      image: "/images/branches/anna-nagar.jpg", // Placeholder
      isMain: false,
      notes: "Popular local spot"
    },
    {
      name: "Nandanam",
      address: "Nandanam, Chennai (2nd Cross St)",
      phone: "Varies",
      timing: "11:00 AM - 11:00 PM",
      rating: "4.0",
      reviews: "350+",
      googleUrl: "https://maps.google.com/?q=Buhari+Hotel+Nandanam",
      image: "/images/branches/adyar.jpg", // Placeholder
      isMain: false,
      notes: "2nd Cross St"
    },
    {
      name: "Kolathur",
      address: "20, Teacher's Colony, Vivekanda Main Rd, Chennai 600099",
      phone: "Varies",
      timing: "11:00 AM - 11:00 PM",
      rating: "4.4",
      reviews: "600+",
      googleUrl: "https://maps.google.com/?q=Buhari+Hotel+Kolathur",
      image: "/images/branches/porur.jpg", // Placeholder
      isMain: false,
      notes: "Teacher's Colony"
    },
    {
      name: "Medavakkam",
      address: "Medavakkam, Chennai",
      phone: "Varies",
      timing: "11:00 AM - 11:00 PM",
      rating: "4.0",
      reviews: "300+",
      googleUrl: "https://maps.google.com/?q=Buhari+Hotel+Medavakkam",
      image: "/images/branches/tambaram.jpg", // Placeholder
      isMain: false,
      notes: "Developing area"
    },
    {
      name: "Vandalur",
      address: "Vandalur, Chennai",
      phone: "Varies",
      timing: "11:00 AM - 11:00 PM",
      rating: "3.5",
      reviews: "200+",
      googleUrl: "https://maps.google.com/?q=Buhari+Hotel+Vandalur",
      image: "/images/branches/tambaram.jpg", // Placeholder
      isMain: false,
      notes: "Near Zoo"
    }
  ];

  return (
    <section id="branches" className="py-20 " style={{ backgroundColor: '#2E0D14' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif text-gold-400 mb-6">
            Our Branches Across Chennai
          </h2>
          <div className="w-12 sm:w-20 h-1 bg-gradient-to-r from-amber-500 to-rose-500 mx-auto mb-4 rounded-full"></div>
          <p className="text-lg font-medium text-gray-300 max-w-3xl mx-auto">
            Experience the royal taste of Buhari Hotel at any of our 10 conveniently located
            branches across Chennai. Each branch maintains the same authentic recipes and quality service.
          </p>
        </div>

        {/* Carousel */}
        <Swiper
          slidesPerView={1}
          spaceBetween={24}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 1.1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          modules={[Pagination, Autoplay]}
        >
          {branches.map((branch, index) => (
            <SwiperSlide key={index}>
              <div
                className={`relative rounded-xl shadow-lg overflow-hidden border-2 transform hover:scale-105 transition duration-300 ${branch.isMain ? "border-yellow-400 ring-2 ring-yellow-200" : "border-gray-200"
                  }`}
              >
                {/* Background Image Container */}
                <div className="h-64 sm:h-72 md:h-80 relative">
                  <Image
                    src={branch.image}
                    alt={branch.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10 z-10" />
                </div>

                {/* Info */}
                <div className="p-5 bg-white relative z-20">
                  {branch.isMain && (
                    <div className="bg-yellow-500 text-white text-xs font-semibold px-3 py-1 rounded-full mb-2 inline-block">
                      Main Branch
                    </div>
                  )}
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-bold text-gray-800">{branch.name}</h3>
                    <div className="flex items-center space-x-1 text-yellow-500">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="text-sm font-semibold">{branch.rating}</span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4 text-sm text-gray-700">
                    <div className="flex items-start space-x-2">
                      <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5 text-ruby-600" />
                      <span>{branch.address}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-ruby-600" />
                      <span>{branch.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-ruby-600" />
                      <span>{branch.timing}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">{branch.reviews} reviews</span>
                    <a
                      href={branch.googleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm bg-ruby-600 hover:bg-ruby-700 text-white px-3 py-1.5 rounded-lg font-semibold"
                    >
                      View on Google
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default BranchesSection;
