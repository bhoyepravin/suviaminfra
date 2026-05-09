import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";

function Card() {
  return (
    <div>
      <div className="min-h-200 bg-gradient-to-r from-purple-900 to-blue-900 flex justify-center items-center">
        <div className="bg-white rounded-3xl p-6 w-[100%] h-[600px] max-w-md text-center shadow-2xl">
          {/* Logo */}
          <div className="mb-4">
            <h2 className="text-blue-700 font-bold text-lg">
              SUVIAM INFRA PVT LTD
            </h2>
            <p className="text-sm text-gray-500">Empowring Innovation</p>
          </div>
          {/* Title */}
          <h1 className="text-2xl font-bold text-blue-900">
            Suviam <span className="text-blue-700">Infra</span>
          </h1>
          <p className="text-sm text-gray-600 mb-6"></p>
          {/* Action Buttons */}
          <div className="flex flex-col space-y-3">
            <a
              href="/visitor-form"
              className="bg-blue-900 text-white rounded-full py-2 px-4"
            >
              👤 VISITOR FORM
            </a>
            <a
              href="https://maps.google.com?q=Shourya+Motors+Nashik"
              target="_blank"
              className="bg-blue-900 text-white rounded-full py-2 px-4"
            >
              📍 DIRECTIONS
            </a>
            <a
              href="tel:+919403455116"
              className="bg-blue-900 text-white rounded-full py-2 px-4"
            >
              📞 CALL US
            </a>
            <a
              href="https://shouryamotors.com"
              target="_blank"
              className="bg-blue-900 text-white rounded-full py-2 px-4"
            >
              🌐 WEBSITE
            </a>
            <a
              href="/submit-review"
              className="bg-blue-900 text-white rounded-full py-2 px-4"
            >
              ⭐ SUBMIT REVIEW
            </a>
          </div>
          {/* Social Icons */}

          <div className="flex justify-center gap-6 mt-6 text-blue-800 text-2xl">
            <a
              href="https://www.facebook.com/suviaminfra/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 transition-colors"
            >
              <FaFacebookF />
            </a>
            <a
              href="http://www.instagram.com/suviam_infra/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-600 transition-colors"
            >
              <FaInstagram />
            </a>
            <a
              href="https://youtube.com/shouryamotors"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-600 transition-colors"
            >
              <FaYoutube />
            </a>
            <a
              href="https://wa.me/911234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-green-600 transition-colors"
            >
              <FaWhatsapp />
            </a>
          </div>
          {/* Address */}
          <p className="text-xs text-gray-500 mt-4">
            Gat No. 211, At Post: Savaki(Lo), Tal-Deola, Dist-Nashik,
            Maharashtra 422102
          </p>
        </div>
      </div>
    </div>
  );
}

export default Card;
