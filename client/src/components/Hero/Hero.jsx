import React from 'react';
import { Link } from 'react-router-dom';
import homeHero from "../../asset/homeHero.jpg";

function Hero() {
  return (
    <div className="hero min-h-screen flex flex-col justify-center items-center relative">
      <div className="bg-cover bg-center bg-no-repeat w-full h-full absolute top-0 left-0" style={{ backgroundImage: `url(${homeHero})` }}></div>
      <div className="bg-black opacity-50 w-full h-full absolute top-0 left-0"></div>
      <div className="hero-content flex flex-col w-full lg:w-2/5 text-center text-white relative">
        <h1 className="text-5xl font-bold mb-6">Hello there</h1>
        <p className="mb-8 font-sans font-semibold">
         Welcome to our Full-Stack Authentication System! We provide reliable and secure authentication solutions to protect your data and ensure a smooth user experience. Our goal is to make login, registration, and account management fast, safe, and user-friendly.
        </p>
        <div className="flex gap-4">
          <Link to="/login" className="btn btn-primary">Get Started</Link>
          <Link to="/about" className="btn btn-secondary">Learn More</Link>
        </div>
      </div>
    </div>
  );
}

export default Hero;