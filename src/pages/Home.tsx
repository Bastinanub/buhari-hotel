import React from 'react';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import SignatureDishesSection from '../components/SignatureDishesSection';
import Chicken65Section from '../components/Chicken65Section';
import BranchesSection from '../components/BranchesSection';
import FAQSection from '../components/FAQSection';

const Home = () => {
  return (
    <div>
      <Hero />
      <AboutSection />
      <SignatureDishesSection />
      <Chicken65Section />
      <BranchesSection />
      <FAQSection />
    </div>
  );
};

export default Home;