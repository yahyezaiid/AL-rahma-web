

import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Facilities() {
    return (
        <div className="bg-white text-gray-800">
            <Header />

            {/* HERO SECTION */}
            <div className="text-center py-12 sm:py-16 px-4 sm:px-6 bg-[#0a3854] text-white">
                <h4 className="text-xs sm:text-sm tracking-widest text-white uppercase">Home / Our Facilities</h4>

                <p className="mt-2 text-white text-sm sm:text-base">WORLD-CLASS INFRASTRUCTURE</p>
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold mt-4 leading-snug sm:leading-tight">Where Purity <br /> Meets Precision</h1>
            </div>

            {/* ABOUT SECTION */}
            <div className="bg-blue-100 py-12 sm:py-16 px-4 sm:px-6">
                <div className="max-w-5xl mx-auto text-center">
                    <h4 className="text-blue-700 font-semibold uppercase text-sm sm:text-base">About Our Complex</h4>
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mt-3">A Manufacturing Landmark Built for Excellence</h1>
                </div>

                
            </div>

            {/* TECHNOLOGY SECTION */}
            <div className="py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto">
                <p className="text-blue-600 font-semibold uppercase text-center text-sm sm:text-base">Technology & Innovation</p>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mt-3">Powered by World-Class Equipment</h1>

                {/* SCADA */}
                <div className="mt-10 bg-gray-50 p-5 sm:p-6 rounded-lg shadow">
                    <h2 className="text-lg sm:text-xl font-bold text-center sm:text-left">SCADA Control System</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 text-center">
                     
                    </div>
                </div>
            </div>

            {/* CTA SECTION */}
            <div className="bg-[#0a2c48] text-white text-center py-12 sm:py-16 px-4 sm:px-6">
                <p className="uppercase tracking-widest text-xs sm:text-sm">
                    Ready to Partner?
                </p>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mt-3">
                    Experience the AL-RAHMA Difference
                </h1>

                <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
                    <button className="bg-white text-blue-600 px-6 py-2 rounded font-semibold">
                        Contact Team
                    </button>

                    <button className="border border-white px-6 py-2 rounded font-semibold">
                        Learn More
                    </button>
                </div>
            </div>

            {/* CERTIFICATIONS */}
            <div className="py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-center">
                    <div  className="p-5 border rounded-lg">
                        <h2 className="font-bold text-sm sm:text-base">grow</h2>
                        <p className="text-gray-500 text-sm mt-2">
                            Certified quality assurance and compliance.
                        </p>
                    </div>

                     <div  className="p-5 border rounded-lg">
                        <h2 className="font-bold text-sm sm:text-base">Pure water</h2>
                        <p className="text-gray-500 text-sm mt-2">
                            Certified quality assurance and compliance.
                        </p>
                    </div>

                     <div  className="p-5 border rounded-lg">
                        <h2 className="font-bold text-sm sm:text-base">mineral water</h2>
                        <p className="text-gray-500 text-sm mt-2">
                            Certified quality assurance and compliance.
                        </p>
                    </div>

                     <div  className="p-5 border rounded-lg">
                        <h2 className="font-bold text-sm sm:text-base">grow</h2>
                        <p className="text-gray-500 text-sm mt-2">
                            Certified quality assurance and compliance.
                        </p>
                    </div>
            </div>
            <Footer />
        </div>
    );
}

export default Facilities;