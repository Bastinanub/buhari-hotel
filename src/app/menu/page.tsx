'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

const Menu = () => {
    const [visibleItems, setVisibleItems] = useState<number[]>([]);
    const [searchQuery, setSearchQuery] = useState('');

    const menuItems = [
        { id: 1, name: 'Chicken 65', image: '/images/c 65.jpg', alt: 'chicken 65' },
        { id: 2, name: 'Chicken Biryani', image: '/images/chicken biriyani 2.jpg', alt: 'chicken biryani' },
        { id: 3, name: 'Buhari Special Mutton biriyani', image: '/images/mutton biriyani.jpg', alt: 'mutton biriyani' },
        { id: 4, name: 'Idiyapam biriyani', image: '/images/idiyappam biriyani.jpg', alt: 'idiyappam biriyani' },
        { id: 5, name: 'Family pack mutton biriyani', image: '/images/family pack mb.jpg', alt: 'family pack mutton biriyani' },
        { id: 6, name: 'Ceylon Parotta', image: '/images/cylon parotta.jpg', alt: 'ceylon parotta' },
        { id: 7, name: 'Kothu parotta', image: '/images/kothu parotta.jpg', alt: 'kothu parotta' },
        { id: 8, name: 'Curry Dosa', image: '/images/kari dosa.jpg', alt: 'curry dosa' },
        { id: 9, name: 'Tandoori non-veg platter', image: '/images/tandoori non veg platter.jpg', alt: 'tandoori non-veg platter' },
        { id: 10, name: 'Vegetable Biryani', image: 'https://images.pexels.com/photos/8103877/pexels-photo-8103877.jpeg?auto=compress&cs=tinysrgb&w=400', alt: 'vegetable biryani' },
    ];

    const filteredItems = menuItems.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    useEffect(() => {
        setVisibleItems([]);
        const timer = setInterval(() => {
            setVisibleItems(prev => {
                if (prev.length < filteredItems.length) {
                    return [...prev, prev.length];
                }
                return prev;
            });
        }, 200);
        return () => clearInterval(timer);
    }, [filteredItems.length, searchQuery]);

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-[#F8F5E2]">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl sm:text-5xl md:text-6xl text-center text-transparent bg-clip-text bg-gradient-to-r from-ruby-900 to-ruby-600 mb-8 drop-shadow-sm font-serif">
                    Our Royal Menu
                </h1>

                {/* Search Bar */}
                <div className="flex justify-center mb-12">
                    <div className="relative w-full max-w-lg">
                        <input
                            type="text"
                            placeholder="Search for royal dishes..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full py-3 px-6 pl-12 rounded-full border-2 border-gold-300 focus:border-gold-500 focus:outline-none bg-white/80 backdrop-blur-sm shadow-md text-ruby-900 placeholder-ruby-900/50 transition-all duration-300"
                        />
                        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gold-500">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
                    {filteredItems.map((item, index) => (
                        <div
                            key={item.id}
                            className={`transition-all duration-700 ease-out transform ${visibleItems.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                                }`}
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            <div className="group relative bg-white rounded-2xl shadow-xl hover:shadow-2xl overflow-hidden cursor-pointer border border-gold-100 transition-all duration-500 hover:-translate-y-2">

                                {/* Image Container with Overlay */}
                                <div className="relative h-64 overflow-hidden">
                                    <Image
                                        src={item.image}
                                        alt={item.name || item.alt || 'menu item'}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>

                                {/* Content */}
                                <div className="p-6 text-center">
                                    <h3 className="text-xl font-bold text-ruby-900 font-serif mb-2 group-hover:text-gold-600 transition-colors duration-300">
                                        {item.name}
                                    </h3>
                                    <div className="w-12 h-1 bg-gradient-to-r from-gold-300 to-gold-500 mx-auto rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-500" />
                                </div>

                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Menu;
