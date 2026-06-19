

import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Contact () {
  return (
    <div className="bg-white text-gray-800">
      <Header />

      {/* HERO */}
      <div className="text-center py-12 sm:py-16 bg-blue-50 px-4">
        <h4 className="text-xs sm:text-sm uppercase tracking-widest text-blue-600">Get in Touch</h4>
        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold mt-3">Contact Our Team</h1>
        <p className="text-gray-500 mt-3 text-sm sm:text-base">We are here to help you anytime. Send us a message.</p>
      </div>

      {/* CONTACT SECTION */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* FORM */}
        <div className="bg-gray-50 p-5 sm:p-6 rounded-lg shadow">
          <h2 className="text-xl sm:text-2xl font-bold mb-4">Send a Message</h2>

          <form className="space-y-4">
            <input type="text" placeholder="Your Name" className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"/>
            <input type="email" placeholder="Your Email" className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input type="text" placeholder="Subject" className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"/>
            <textarea rows="5" placeholder="Your Message" className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"/>
            <button type="submit" className="w-full bg-[#0C304D] text-white py-3 rounded font-semibold hover:bg-blue-700 transition">Send Message</button>
          </form>
        </div>

        {/* CONTACT INFO */}
        <div className="space-y-5">
          <div className="bg-[#0C304D] text-white p-5 sm:p-6 rounded-lg shadow">
            <h2 className="text-lg sm:text-xl font-bold">Office Address</h2>
            <p className="mt-2 text-sm sm:text-base">
              Mogadishu, Somalia <br />
              AL-RAHMA Water Company HQ
            </p>
          </div>

          <div className="bg-white border p-5 sm:p-6 rounded-lg shadow">
            <h2 className="text-lg sm:text-xl font-bold text-[#0C304D]">Phone</h2>
            <p className="mt-2 text-sm sm:text-base">+252 61 2345678</p>
          </div>

          <div className="bg-white border p-5 sm:p-6 rounded-lg shadow">
            <h2 className="text-lg sm:text-xl font-bold text-[#0C304D]">Email</h2>
            <p className="mt-2 text-sm sm:text-base">info@alrahma.com</p>
          </div>

          <div className="bg-white border p-5 sm:p-6 rounded-lg shadow">
            <h2 className="text-lg sm:text-xl font-bold text-[#0C304D]">Working Hours</h2>
            <p className="mt-2 text-sm sm:text-base">
              Saturday - Thursday <br />
              8:00 AM - 6:00 PM
            </p>
          </div>
        </div>
      </div>

      {/* MAP */}
    <div className="px-4 sm:px-6 pb-12 sm:pb-16 max-w-6xl mx-auto">
      <iframe
      className="w-full h-64 sm:h-80 rounded-lg shadow-lg"
      src="https://www.google.com/maps/embed?pb=YOUR_GOOGLE_MAP_LINK"
      loading="lazy"
      allowFullScreen>
      </iframe>
</div>
      <Footer />
    </div>
  );
}

export default Contact ;