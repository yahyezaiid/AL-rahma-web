
// jsx
import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";

// images 
import coverHomeImage from '../assets/images/coverHome.jpg'
import aboutImage from '../assets/AboutImages/aboutHome.png'
import icon1Image01 from '../assets/images/mineralWATER.jpg'
import iconImge02 from '../assets/images/rain_water.jpg'


import Footer from "../components/Footer";

function Home() {
  return (
    <div>
      <Header />

      {/* Hero Section */}
     


<section
  className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center"
  style={{
    backgroundImage: `url(${coverHomeImage})`,
  }}
>
  {/* Overlay */}
  <div className="w-full min-h-screen bg-black/50 flex items-center">
    <div className="max-w-7xl mx-auto px-6 text-white">
      <h4 className="text-cyan-400 font-semibold mb-4">PURE  SAFE HEALTHY</h4>
      <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold leading-tight">AL-RAHMA <br /> Mineral Water</h1>

      <p className="mt-6 text-gray-300 text-lg max-w-xl">
        AL-RAHMA Water Company waxay bixisaa biyo nadiif ah
        oo tayo sare leh kuwaas oo si casri ah loo sifeeyay
        si loo ilaaliyo caafimaadka bulshada.
      </p>

      <button className="mt-8 bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-semibold transition">Explore More</button>

    </div>
  </div>
</section>

      {/* About Section */}
      <section className="bg-[#f0f9ff] py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12">

          <div className="flex-1">
            <img
              src={aboutImage}
              alt="About"
              className="rounded-3xl shadow-xl w-full"
            />
          </div>

          <div className="flex-1">
            <h4 className="text-cyan-500 font-semibold">ABOUT COMPANY</h4>

            <h1 className="text-4xl md:text-5xl font-bold text-[#0a3854] mt-3">Fresh Water For Healthy Life</h1>

            <p className="text-gray-600 mt-6 leading-8">
              Waxaan adeegsaneynaa farsamooyin casri ah si aan
              bulshada ugu gaarsiino biyo nadiif ah oo tayo sare leh.
              Tayada iyo kalsoonida macaamiisha ayaa ah mudnaantayada.
            </p>

            <button className="mt-8 bg-[#0a3854] text-white px-8 py-4 rounded-xl hover:bg-[#082a40] transition">Learn More</button>
          </div>

        </div>
      </section>

      {/* Statistics */}
      <section className="bg-[#dbf2fd] py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="bg-white p-8 rounded-2xl shadow text-center">
            <h1 className="text-5xl font-bold text-cyan-500">20+</h1>
            <p className="mt-3 text-gray-600">Years Experience</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow text-center">
            <h1 className="text-5xl font-bold text-cyan-500">50K+</h1>
            <p className="mt-3 text-gray-600">Happy Customers</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow text-center">
            <h1 className="text-5xl font-bold text-cyan-500">100%</h1>
            <p className="mt-3 text-gray-600">Pure Water</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow text-center">
            <h1 className="text-5xl font-bold text-cyan-500">24/7</h1>
            <p className="mt-3 text-gray-600">Customer Support</p>
          </div>

        </div>
      </section>

      {/* Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <h4 className="text-cyan-500 font-semibold">OUR PRODUCTS</h4>

            <h1 className="text-4xl md:text-5xl font-bold text-[#0a3854] mt-3">Premium Water Products</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

              <div className="bg-[#f8fafc] rounded-3xl p-8 shadow hover:shadow-xl transition">
                <img
                  src={icon1Image01}
                  alt="Product"
                  className="w-52 mx-auto"
                />

                <h2 className="text-2xl font-bold text-center mt-6 text-[#0a3854]">
                  Mineral Water
                </h2>

                <p className="text-center text-gray-600 mt-3">
                  Pure, safe and healthy drinking water.
                </p>
              </div>


              <div className="bg-[#f8fafc] rounded-3xl p-8 shadow hover:shadow-xl transition">
                <img
                  src={iconImge02}
                  alt="Product"
                  className="w-52 mx-auto"
                />
                <h2 className="text-2xl font-bold text-center mt-6 text-[#0a3854]">Mineral Water</h2>
                <p className="text-center text-gray-600 mt-3">Pure, safe and healthy drinking water.</p>
              </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0a3854] text-white py-20 mb-50">
        <div className="max-w-4xl mx-auto text-center px-6">

          <h1 className="text-4xl md:text-5xl font-bold">Stay Healthy With Pure Water</h1>

          <p className="mt-6 text-gray-300">
            AL-RAHMA Water Company waxay diyaar u tahay inay ku
            gaarsiiso biyo nadiif ah meel kasta oo aad joogto.
          </p>
          <button className="mt-8 bg-cyan-500 px-8 py-4 rounded-xl hover:bg-cyan-600 transition">Contact Us</button>
        </div>
      </section>

      <Footer/>     
    </div>
  );
}

export default Home
