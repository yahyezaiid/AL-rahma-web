


import {FaFacebook,FaInstagram,FaTwitter,FaPhone,FaEnvelope,FaLocationDot} from "react-icons/fa6";


function Footer() {
  return (
    <footer className="bg-[#0a3854] text-white py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

        {/* Company Info */}
        <div>
          <h2 className="text-3xl font-bold mb-4">AL-RAHMA Water</h2>
          <p className="text-gray-300 leading-relaxed">
            Waxaan bixinnaa biyo nadiif ah oo tayo sare leh,
            kuwaas oo si casri ah loo sifeeyay si loo ilaaliyo
            caafimaadka bulshada.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Quick Links</h2>

          <ul className="space-y-3 text-gray-300">
            <li>
              <a to="/" className="hover:text-cyan-400">Home</a>
            </li>

            <li>
              <a to="/about" className="hover:text-cyan-400">About Us</a>
            </li>

            <li>
              <a to="/facilities" className="hover:text-cyan-400">Facilities</a>
            </li>

            <li>
              <a to="/products" className="hover:text-cyan-400">Products</a>
            </li>

            <li>
              <a to="/contact" className="hover:text-cyan-400">Contact Us</a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>

          <div className="space-y-4 text-gray-300">
            <div className="flex items-center gap-3">
              <FaPhone />
              <span>+252 612100534 </span>
            </div>

            <div className="flex items-center gap-3">
              <FaEnvelope />
              <span>info@alrahmawater.com</span>
            </div>

            <div className="flex items-center gap-3">
              <FaLocationDot />
              <span>Mogadishu, Somalia</span>
            </div>

          </div>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6 text-2xl">
            <FaFacebook className="cursor-pointer hover:text-cyan-400 transition" />
            <FaInstagram className="cursor-pointer hover:text-cyan-400 transition" />
            <FaTwitter className="cursor-pointer hover:text-cyan-400 transition" />
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-600 mt-10 pt-6 text-center text-gray-400 text-sm">© 2026 AL-RAHMA Water Company. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;