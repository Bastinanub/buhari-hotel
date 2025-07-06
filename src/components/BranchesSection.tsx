import React from "react";
import { MapPin, Clock, Phone, Star, ExternalLink } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const BranchesSection = () => {
  const branches = [
    {
      name: "Anna Nagar (Main Branch)",
      address: "2nd Avenue, Anna Nagar, Chennai - 600040",
      phone: "+91-44-2615-2627",
      timing: "11:00 AM - 11:00 PM",
      rating: "4.5",
      reviews: "1,200+",
      googleUrl: "https://maps.google.com",
      image: "/images/branches/anna-nagar.jpg",
      isMain: true,
    },
    {
      name: "T. Nagar Branch",
      address: "Ranganathan Street, T. Nagar, Chennai - 600017",
      phone: "+91-44-2815-3456",
      timing: "11:00 AM - 11:00 PM",
      rating: "4.4",
      reviews: "890+",
      googleUrl: "https://maps.google.com",
      image: "/images/branches/t-nagar.jpg",
      isMain: false,
    },
    {
      name: "Adyar Branch",
      address: "Lattice Bridge Road, Adyar, Chennai - 600020",
      phone: "+91-44-2441-7890",
      timing: "11:00 AM - 11:00 PM",
      rating: "4.3",
      reviews: "750+",
      googleUrl: "https://maps.google.com",
      image: "/images/branches/adyar.jpg",
      isMain: false,
    },
    {
      name: "Velachery Branch",
      address: "Velachery Main Road, Chennai - 600042",
      phone: "+91-44-2247-5678",
      timing: "11:00 AM - 11:00 PM",
      rating: "4.4",
      reviews: "650+",
      googleUrl: "https://maps.google.com",
      image: "/images/branches/velachery.jpg",
      isMain: false,
    },
    {
      name: "Porur Branch",
      address: "Trunk Road, Porur, Chennai - 600116",
      phone: "+91-44-2678-9012",
      timing: "11:00 AM - 11:00 PM",
      rating: "4.2",
      reviews: "520+",
      googleUrl: "https://maps.google.com",
      image: "/images/branches/porur.jpg",
      isMain: false,
    },
    {
      name: "Tambaram Branch",
      address: "GST Road, Tambaram, Chennai - 600045",
      phone: "+91-44-2226-3456",
      timing: "11:00 AM - 11:00 PM",
      rating: "4.3",
      reviews: "480+",
      googleUrl: "https://maps.google.com",
      image: "/images/branches/tambaram.jpg",
      isMain: false,
    },
  ];

  return (
    <section id="branches" className="py-20 bg-gradient-to-br from-gold-50 to-gold-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-xl md:text-5xl font-serif text-ruby-800 mb-6">
            Our Branches Across Chennai
          </h2>
           <div className="w-12 sm:w-20 h-1 bg-gradient-to-r from-amber-500 to-rose-500 mx-auto mb-4 rounded-full"></div>
          <p className="text-m font-medium text-gray-700 max-w-3xl mx-auto">
            Experience the royal taste of Buhari Hotel at any of our 6 conveniently located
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
                className={`relative rounded-xl shadow-lg overflow-hidden border-2 transform hover:scale-105 transition duration-300 ${
                  branch.isMain ? "border-yellow-400 ring-2 ring-yellow-200" : "border-gray-200"
                }`}
              >
                {/* Background Image */}
                <div
                  className="h-64 sm:h-72 md:h-80 bg-cover bg-center relative"
                  style={{
                    backgroundImage: `url(${branch.image})`,
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10 z-0" />
                </div>

                {/* Info */}
                <div className="p-5 bg-white relative z-10">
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

        {/* Call-to-action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-ruby-700 to-ruby-800 text-white p-8 rounded-lg shadow-xl">
            <h3 className="text-2xl font-bold mb-4">Visit Any Branch</h3>
            <p className="text-lg mb-6">
              All our branches serve the same authentic recipes and maintain the royal dining experience
              that Buhari Hotel is famous for across Chennai.
            </p>
            <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 rounded-lg font-semibold transform hover:scale-105 transition-all duration-200">
              Get Directions
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BranchesSection;
