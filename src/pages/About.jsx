
import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

import { MdHealthAndSafety } from "react-icons/md";
import { FaHandHoldingWater, FaEye } from "react-icons/fa";
// imGES 
import aboutImage from '../assets/AboutImages/imageBOXES.png'
import logo from '../assets/images/logo.png'

function About() {
  return (
    <div>
      <Header />

      {/* Hero Section */}
      <section className="bg-[#0a3854] text-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">About Us</h1>
          <p className="text-cyan-300 mt-4 text-lg">Home / About</p>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0a3854]">Our Company Was Founded In 2000</h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition">
            <MdHealthAndSafety className="text-6xl text-cyan-500 mx-auto mb-4" />
            <h4 className="font-semibold text-xl">Healthy Composition</h4>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition">
            <MdHealthAndSafety className="text-6xl text-cyan-500 mx-auto mb-4" />
            <h4 className="font-semibold text-xl">100% Maximum Purity</h4>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition">
            <MdHealthAndSafety className="text-6xl text-cyan-500 mx-auto mb-4" />
            <h4 className="font-semibold text-xl">24/7 Support</h4>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition">
            <MdHealthAndSafety className="text-6xl text-cyan-500 mx-auto mb-4" />
            <h4 className="font-semibold text-xl">Free Delivery</h4>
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
              className="w-full rounded-3xl shadow-xl"
            />
          </div>

          <div className="flex-1">
            <h4 className="text-cyan-500 font-semibold mb-3">ABOUT COMPANY</h4>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0a3854] mb-6">Fresh Water For Healthy Life</h1>

            <p className="text-gray-600 leading-8 text-lg">
              AL-RAHMA Water Company waa shirkad hormuud ka ah
              soo saarista iyo qaybinta biyaha nadiifka ah.
              Waxaan adeegsaneynaa farsamooyin casri ah si aan
              bulshada ugu gaarsiino biyo tayo sare leh oo
              caafimaad qaba.
            </p>

            <p className="text-gray-600 leading-8 text-lg mt-5">
              Himiladeennu waa inaan noqono shirkadda ugu
              kalsoonida badan ee biyaha nadiifka ah gudaha
              Soomaaliya iyo guud ahaan gobolka.
            </p>

          </div>

        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#dbf2fd] py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="bg-white p-8 rounded-3xl shadow-lg hover:-translate-y-2 transition">
            <FaHandHoldingWater className="text-6xl text-cyan-500 mb-5" />
            <h2 className="text-3xl font-bold text-[#0a3854]">Our Mission</h2>

            <div className="w-20 h-1 bg-cyan-500 my-5"></div>
            <p className="text-gray-600 leading-8">
              Hadafkeennu waa inaan bulshada gaarsiino
              biyo nadiif ah oo tayo sare leh annagoo
              mudnaanta siinayna caafimaadka, kalsoonida
              macaamiisha iyo ilaalinta deegaanka.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:-translate-y-2 transition">
            <FaEye className="text-6xl text-cyan-500 mb-5" />
            <h2 className="text-3xl font-bold text-[#0a3854]">Our Vision</h2>

            <div className="w-20 h-1 bg-cyan-500 my-5"></div>
            <p className="text-gray-600 leading-8">
              Himiladeennu waa inaan noqono shirkadda ugu
              kalsoonida badan ee biyaha nadiifka ah gudaha
              Soomaaliya iyo guud ahaan gobolka.
            </p>
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-[#0C304D] py-20 mb-50">
        <div className="max-w-5xl mx-auto px-6 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold">WHY CHOOSE AL-RAHMA WATER</h1>

          <p className="mt-8 text-lg leading-8 text-gray-300">
            Waxaan bixinnaa biyo nadiif ah oo tayo sare leh,
            adeeg degdeg ah, iyo kalsooni ay macaamiishu ku
            qabeen muddo dheer. Tayada biyaha iyo
            qanacsanaanta macaamiisha ayaa ah mudnaantayada.
          </p>
          <img
            src={logo}
            alt="AL-RAHMA"
            className="w-32 md:w-40 mx-auto my-10 bg-white p-3 rounded-3xl"
          />
          <h2 className="text-3xl font-bold">AL-RAHMA WATER</h2>
          <h4 className="text-cyan-400 text-xl mt-3">Premium Table Water</h4>

        </div>
      </section>

      <Footer />
    </div>
  );
}

export default About;
