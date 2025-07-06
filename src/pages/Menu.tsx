import React, { useState, useEffect } from 'react';
import { Filter } from 'lucide-react';

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'starters', name: 'Starters' },
    { id: 'chicken', name: 'Chicken' },
    { id: 'biryani', name: 'Biryani' },
    { id: 'vegetarian', name: 'Vegetarian' },
    { id: 'seafood', name: 'Seafood' },
    { id: 'desserts', name: 'Desserts' }
  ];

  const menuItems = [
    {
      id: 1,
      name: 'Chicken 65',
      description: 'The legendary dish created in 1965. Tender chicken pieces marinated in our secret spice blend, deep-fried to perfection and tossed with curry leaves and green chilies.',
      category: 'chicken',
      image: 'https://images.pexels.com/photos/8103662/pexels-photo-8103662.jpeg?auto=compress&cs=tinysrgb&w=400',
      isSpecial: true,
      priority: 1
    },
    {
      id: 2,
      name: 'Royal Chicken Biryani',
      description: 'Fragrant basmati rice layered with tender chicken pieces, cooked with aromatic spices, saffron, and traditional herbs. A royal feast in every grain.',
      category: 'biryani',
      image: 'https://images.pexels.com/photos/8103877/pexels-photo-8103877.jpeg?auto=compress&cs=tinysrgb&w=400',
      isSpecial: true,
      priority: 2
    },
    {
      id: 3,
      name: 'Buhari Special Mutton',
      description: 'Rich and flavorful mutton curry with slow-cooked tender meat pieces, aromatic spices, and traditional cooking methods that create a symphony of flavors.',
      category: 'chicken',
      image: 'https://images.pexels.com/photos/8103877/pexels-photo-8103877.jpeg?auto=compress&cs=tinysrgb&w=400',
      isSpecial: true,
      priority: 3
    },
    {
      id: 4,
      name: 'Chicken Tikka',
      description: 'Succulent chicken pieces marinated in yogurt and traditional spices, grilled to perfection in our tandoor oven for an authentic smoky flavor.',
      category: 'starters',
      image: 'https://images.pexels.com/photos/8103662/pexels-photo-8103662.jpeg?auto=compress&cs=tinysrgb&w=400',
      isSpecial: false,
      priority: 4
    },
    {
      id: 5,
      name: 'Fish Curry',
      description: 'Traditional South Indian fish curry prepared with fresh catch of the day, coconut milk, aromatic spices, and curry leaves for an authentic coastal flavor.',
      category: 'seafood',
      image: 'https://images.pexels.com/photos/8103880/pexels-photo-8103880.jpeg?auto=compress&cs=tinysrgb&w=400',
      isSpecial: false,
      priority: 5
    },
    {
      id: 6,
      name: 'Paneer Butter Masala',
      description: 'Creamy tomato-based curry with soft paneer cubes, rich cashew gravy, and aromatic spices. A vegetarian delight that melts in your mouth.',
      category: 'vegetarian',
      image: 'https://images.pexels.com/photos/8103880/pexels-photo-8103880.jpeg?auto=compress&cs=tinysrgb&w=400',
      isSpecial: false,
      priority: 6
    },
    {
      id: 7,
      name: 'Prawn Fry',
      description: 'Crispy fried prawns seasoned with South Indian spices, curry leaves, and green chilies. A perfect appetizer that captures the essence of coastal cuisine.',
      category: 'seafood',
      image: 'https://images.pexels.com/photos/8103880/pexels-photo-8103880.jpeg?auto=compress&cs=tinysrgb&w=400',
      isSpecial: false,
      priority: 7
    },
    {
      id: 8,
      name: 'Gulab Jamun',
      description: 'Traditional Indian dessert featuring soft milk dumplings soaked in rose-flavored sugar syrup. A sweet ending to your royal dining experience.',
      category: 'desserts',
      image: 'https://images.pexels.com/photos/8103880/pexels-photo-8103880.jpeg?auto=compress&cs=tinysrgb&w=400',
      isSpecial: false,
      priority: 8
    },
    {
      id: 9,
      name: 'Chicken Chettinad',
      description: 'Spicy and aromatic chicken curry from the Chettinad region, prepared with freshly ground spices and traditional cooking methods.',
      category: 'chicken',
      image: 'https://images.pexels.com/photos/8103662/pexels-photo-8103662.jpeg?auto=compress&cs=tinysrgb&w=400',
      isSpecial: false,
      priority: 9
    },
    {
      id: 10,
      name: 'Vegetable Biryani',
      description: 'Aromatic basmati rice cooked with fresh vegetables, saffron, and traditional spices. A vegetarian masterpiece that rivals any meat dish.',
      category: 'vegetarian',
      image: 'https://images.pexels.com/photos/8103877/pexels-photo-8103877.jpeg?auto=compress&cs=tinysrgb&w=400',
      isSpecial: false,
      priority: 10
    }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? menuItems.sort((a, b) => a.priority - b.priority)
    : menuItems.filter(item => item.category === selectedCategory).sort((a, b) => a.priority - b.priority);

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
  }, [selectedCategory, filteredItems.length]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gold-100 to-gold-200">
      <div className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-ruby-800 mb-6">
              Our Royal Menu
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Discover the authentic flavors of South India with our carefully curated menu featuring 
              the legendary Chicken 65 and traditional regional specialties.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="flex items-center text-ruby-700 mb-2">
              <Filter className="h-5 w-5 mr-2" />
              <span className="font-semibold">Filter by Category:</span>
            </div>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-ruby-700 text-white shadow-lg'
                    : 'bg-white text-ruby-700 hover:bg-ruby-50 shadow-md'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Menu Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className={`transform transition-all duration-500 ${
                  visibleItems.includes(index)
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 translate-x-8'
                } ${item.isSpecial ? 'ring-2 ring-gold-400' : ''}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="bg-white rounded-lg shadow-xl overflow-hidden hover:scale-105 transition-transform duration-300">
                  {item.isSpecial && (
                    <div className="bg-gradient-to-r from-gold-500 to-gold-600 text-white text-center py-2 font-semibold">
                      ⭐ Signature Dish
                    </div>
                  )}
                  
                  <div className="relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-ruby-800 mb-3">{item.name}</h3>
                    <p className="text-gray-700 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-ruby-700 to-ruby-800 text-white p-8 rounded-lg shadow-xl">
              <h3 className="text-2xl font-bold mb-4">Ready to Order?</h3>
              <p className="text-lg mb-6">
                Experience the royal taste of Buhari Hotel. Available for dine-in, takeaway, and delivery 
                at all our Chennai branches.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
                <button className="bg-gold-500 hover:bg-gold-600 text-white px-8 py-3 rounded-lg font-semibold transform hover:scale-105 transition-all duration-200">
                  Order Online
                </button>
                <button className="bg-transparent border-2 border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-white px-8 py-3 rounded-lg font-semibold transform hover:scale-105 transition-all duration-200">
                  Find Nearest Branch
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;