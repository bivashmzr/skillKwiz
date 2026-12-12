// import React from 'react'

import Testimonials from "../component/Testimonials";
import Footer from "../component/Footer";
import Herosection from "../component/Herosection";
import LoginCard from "../component/Logincard";
import Navbar from "../component/Navbar";

const Home = () => {
  return (
    <div>
      <Navbar />
     
      <Herosection />
      <Testimonials />
      <LoginCard />
      <Footer />
    </div>
  );
};

export default Home;
