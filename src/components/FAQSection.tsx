import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Who first created Chicken 65?",
      answer: "Buhari Hotel in Chennai created Chicken 65 in 1965. The dish was invented by our founder and named after the year of its creation. It has since become Chennai's most iconic dish."
    },
    {
      question: "What makes Buhari Hotel's Chicken 65 authentic?",
      answer: "Our Chicken 65 is made using the original recipe from 1965 with the same secret blend of spices. We use traditional cooking methods and maintain the authentic taste that made this dish famous worldwide."
    },
    {
      question: "How many branches does Buhari Hotel have in Chennai?",
      answer: "Buhari Hotel has 6 branches across Chennai - Anna Nagar (Main Branch), T. Nagar, Adyar, Velachery, Porur, and Tambaram. Each branch maintains the same quality and authentic recipes."
    },
    {
      question: "What are the operating hours for Buhari Hotel branches?",
      answer: "All Buhari Hotel branches operate from 11:00 AM to 11:00 PM, seven days a week. We serve lunch and dinner with the same dedication to quality throughout the day."
    },
    {
      question: "Does Buhari Hotel serve only non-vegetarian food?",
      answer: "While we're famous for Chicken 65, Buhari Hotel serves a comprehensive menu including vegetarian dishes, traditional South Indian cuisine, biryanis, and various regional specialties."
    },
    {
      question: "Is Buhari Hotel available for online ordering and delivery?",
      answer: "Yes, Buhari Hotel offers online ordering and delivery services through popular food delivery platforms. You can enjoy our authentic dishes from the comfort of your home."
    },
    {
      question: "What makes Buhari Hotel the best restaurant in Chennai?",
      answer: "Our 73+ years of culinary excellence, creation of the iconic Chicken 65, consistent quality across all branches, royal dining experience, and commitment to authentic South Indian flavors make us Chennai's top restaurant choice."
    },
    {
      question: "Does Buhari Hotel cater to special dietary requirements?",
      answer: "Yes, we accommodate various dietary requirements including vegetarian, Jain food, and can adjust spice levels according to your preference. Please inform our staff about any specific requirements."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gold-100 to-gold-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-ruby-800 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-700">
            Everything you need to know about Buhari Hotel and our legendary Chicken 65
          </p>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gold-50 transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-ruby-800 pr-4">
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-ruby-600 flex-shrink-0" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-ruby-600 flex-shrink-0" />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-4 border-t border-gray-100">
                  <p className="text-gray-700 leading-relaxed pt-4">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-ruby-700 text-white p-8 rounded-lg shadow-xl">
            <h3 className="text-2xl font-bold mb-4">Still Have Questions?</h3>
            <p className="text-lg mb-6">
              Contact us directly for more information about our restaurants, menu, or catering services.
            </p>
            <button className="bg-gold-500 hover:bg-gold-600 text-white px-8 py-3 rounded-lg font-semibold transform hover:scale-105 transition-all duration-200">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;