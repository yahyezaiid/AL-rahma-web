import React from 'react'
import Header from '../components/Header'
import BOX01 from '../assets/ProductsImages/BOX1.jpg'
import imgBOX2 from '../assets/ProductsImages/imgBOX2.png'
import omgBOx3 from '../assets/ProductsImages/boxIMG03.png'
import imgBOX04 from '../assets/ProductsImages/boxIMG04.jpg'
import imgBOX5 from '../assets/ProductsImages/boxIMG05.png'
import imgBOX6 from '../assets/ProductsImages/imgbox06.jpg'
import logo from '../assets/ProductsImages/logo.png'
import Footer from '../components/Footer'

function Products() {
  return (
    <div className="overflow-x-hidden">
      <Header />

      {/* HERO */}
      <section className="bg-[#0a3854] text-white py-20 text-center px-4">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">Our Products</h1>
        <p className="text-cyan-300 text-sm md:text-lg">
          Facilities / Products
        </p>
      </section>

      {/* MAIN SECTION */}
      <div className="bg-[#f0f9ff] py-16 px-4 md:px-10 lg:px-20">

        {/* TITLE */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-bold">Our Premium Range</h1>
          <hr className="w-20 border-2 border-cyan-500 mx-auto my-4" />
          <p className="text-gray-600">Pure hydration for every lifestyle</p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* BOX 1 */}
          <div className="bg-white rounded-2xl p-5 shadow hover:-translate-y-2 transition">
            <img src={BOX01} className="w-full h-52 object-cover rounded-xl mb-4" />
            <span className="text-blue-600 bg-blue-100 px-2 py-1 text-xs rounded">BEST SELLER</span>
            <h2 className="font-bold text-xl md:text-2xl mt-2">50cl Sachets</h2>
            <p className="text-sm text-gray-600">Biyo nadiif ah oo tayo sare leh.</p>
          </div>

          {/* BOX 2 */}
          <div className="bg-white rounded-2xl p-5 shadow hover:-translate-y-2 transition">
            <img src={imgBOX2} className="w-full h-52 object-cover rounded-xl mb-4" />
            <span className="text-blue-600 bg-blue-100 px-2 py-1 text-xs rounded">POPULAR</span>
            <h2 className="font-bold text-xl md:text-2xl mt-2">330ml Bottle</h2>
            <p className="text-sm text-gray-600">Ku habboon safarada.</p>
          </div>

          {/* BOX 3 */}
          <div className="bg-white rounded-2xl p-5 shadow hover:-translate-y-2 transition">
            <img src={omgBOx3} className="w-full h-52 object-cover rounded-xl mb-4" />
            <span className="text-blue-600 bg-blue-100 px-2 py-1 text-xs rounded">TOP QUALITY</span>
            <h2 className="font-bold text-xl md:text-2xl mt-2">600ml Bottle</h2>
            <p className="text-sm text-gray-600">Tayada sare leh.</p>
          </div>

          {/* BOX 4 */}
          <div className="bg-white rounded-2xl p-5 shadow hover:-translate-y-2 transition">
            <img src={imgBOX04} className="w-full h-52 object-cover rounded-xl mb-4" />
            <span className="text-blue-600 bg-blue-100 px-2 py-1 text-xs rounded">FAVORITE</span>
            <h2 className="font-bold text-xl md:text-2xl mt-2">1.5L Bottle</h2>
            <p className="text-sm text-gray-600">Ku habboon qoyska.</p>
          </div>

          {/* BOX 5 */}
          <div className="bg-white rounded-2xl p-5 shadow hover:-translate-y-2 transition">
            <img src={imgBOX5} className="w-full h-52 object-cover rounded-xl mb-4" />
            <span className="text-blue-600 bg-blue-100 px-2 py-1 text-xs rounded">PREMIUM</span>
            <h2 className="font-bold text-xl md:text-2xl mt-2">5L Bottle</h2>
            <p className="text-sm text-gray-600">Xulasho dhaqaale leh.</p>
          </div>

          {/* BOX 6 */}
          <div className="bg-white rounded-2xl p-5 shadow hover:-translate-y-2 transition">
            <img src={imgBOX6} className="w-full h-52 object-cover rounded-xl mb-4" />
            <span className="text-blue-600 bg-blue-100 px-2 py-1 text-xs rounded">OFFICE USE</span>
            <h2 className="font-bold text-xl md:text-2xl mt-2">19L Gallon</h2>
            <p className="text-sm text-gray-600">Ku habboon xafiisyada.</p>
          </div>

        </div>
      </div>

      {/* CTA SECTION */}
      <section className="py-16 text-center bg-[#0C304D] px-4 mb-50">
        <div className="max-w-3xl mx-auto text-white">

          <h1 className="text-2xl md:text-4xl font-bold">WHY CHOOSE AL-RAHMA WATER</h1>
          <p className="mt-6 text-sm md:text-base text-gray-200">Waxaan bixinnaa biyo nadiif ah oo tayo sare leh iyo adeeg degdeg ah.</p>
          <img
            src={logo}
            className="w-32 mx-auto my-6 bg-white p-2 rounded-xl"
          />
          <h2 className="text-xl md:text-3xl font-bold">AL-RAHMA WATER</h2>
          <h4 className="text-cyan-400 mt-2">Premium Table Water</h4>
        </div>
      </section>

      <Footer />

    </div>
  )
}

export default Products