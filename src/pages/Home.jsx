// import React from 'react'

import ClientTestimonials from "../component/ClientTestimonials";
import Footer from "../component/Footer";
import HeroCarousel from "../component/HeroCarousel";
import Herosection from "../component/Herosection";
import LoginCard from "../component/Logincard";
import Navbar from "../component/Navbar";

const Home = () => {
  return (
    <div>
      <Navbar />
      <HeroCarousel />
      <Herosection />
      <ClientTestimonials />
      <LoginCard />
      <Footer />
    </div>
  );
};

export default Home;
