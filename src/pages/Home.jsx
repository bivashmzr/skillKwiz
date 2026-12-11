// import React from 'react'

import Testimonials from "../component/Testimonials";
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
      <Testimonials />
      <LoginCard />
      <Footer />
    </div>
  );
};

export default Home;
