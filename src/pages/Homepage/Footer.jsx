// import React from "react";
// import { useNavigate } from "react-router-dom";

// import {
//   FaFacebookF,
//   FaTwitter,
//   FaLinkedinIn,
//   FaRss,
//   FaYoutube,
//   FaInstagram,
// } from "react-icons/fa";
// import { MdOutlineEmail } from "react-icons/md";
// import { IoLocationOutline, IoCallOutline } from "react-icons/io5";
// import ContentWrapper from "../../components/ContentWrapper/ContentWrapper";

// const Footer = () => {
//   const navigate = useNavigate();

//   return (
//     <footer className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-900 text-white py-12 w-full px-8">
//       <ContentWrapper>
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
//           {/* About Suviam Infra */}
//           <div>
//             <h3 className="text-lg font-bold mb-4 text-yellow-500">
//               ABOUT SUVIAM INFRA
//             </h3>

//             <p className="text-sm text-gray-300">
//               Innovating Infrastructure, Strengthening Tomorrow. With over a
//               decade of expertise, we specialize in RCC pipe manufacturing and
//               large-scale infrastructure projects.
//             </p>
//             {/* Useful Links */}
//             <div className="my-2">
//               <h3 className="text-xl font-bold my-2 text-yellow-500">
//                 USEFUL LINKS
//               </h3>
//               <div className="flex flex-col justify-start items-start text-sm space-y-2">
//                 {[
//                   "ABOUT US",
//                   "PRODUCT",
//                   "PROJECTS",
//                   "GALLERY",
//                   "BLOG",
//                   "CONTACT US",
//                 ].map((link) => (
//                   <button
//                     key={link}
//                     onClick={() =>
//                       navigate(`/${link.toLowerCase().replace(" ", "")}`)
//                     }
//                     className="hover:text-yellow-500 cursor-pointer"
//                   >
//                     &gt; {link}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Our Services */}
//           <div className="flex flex-col gap-5">
//             <div>
//               <h3 className="text-lg font-bold mb-4 text-yellow-500">
//                 OUR SERVICES
//               </h3>
//               <ul className="text-sm space-y-2">
//                 {[
//                   "RCC Pipe Manufacturing",
//                   "Infrastructure Development",
//                   "Water Management Solutions",
//                   "Sustainable Engineering",
//                 ].map((service) => (
//                   <li
//                     key={service}
//                     className="hover:text-yellow-500 cursor-pointer"
//                   >
//                     &gt; {service}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//             <div>
//               <h3 className="text-lg font-bold mb-4 text-yellow-500">
//                 CUSTOMER SUPPORT
//               </h3>
//               <ul className="text-sm space-y-2">
//                 {[
//                   "How to Guide",
//                   "Terms & Conditions",
//                   "Privacy Policy",
//                   "Contact Us",
//                 ].map((item) => (
//                   <li
//                     key={item}
//                     className="hover:text-yellow-500 cursor-pointer"
//                   >
//                     &gt; {item}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>

//           {/* Blog Section */}
//           <div>
//             <h3 className="text-lg font-bold mb-4 text-yellow-500">
//               LATEST BLOGS
//             </h3>
//             {[20, 30, 31].map((date) => (
//               <div className="mb-4" key={date}>
//                 <div className="flex space-x-4">
//                   <div className="bg-gray-800 p-3 text-center w-12 rounded-md">
//                     <span className="block font-bold text-yellow-500">
//                       {date}
//                     </span>
//                     <span className="block text-sm text-gray-400">MAR</span>
//                   </div>
//                   <div>
//                     <p className="text-white font-medium">Blog title first</p>
//                     <span className="text-sm text-gray-400">By Admin / 28</span>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Social Media & Contact */}
//           <div className="text-center">
//             <div>
//               <h3 className="text-lg font-bold mb-4 text-yellow-500">
//                 CONTACT DETAILS
//               </h3>
//               <div className="w-full">
//                 <iframe
//                   title="Google Map"
//                   className="w-full h-62 text-2xl rounded-md border border-gray-300 shadow-sm"
//                   src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3795.3397927308296!2d73.9549263749955!3d20.76456478074188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddea3e79b15e27%3A0x30e792c6a7cbcb3e!2sGat%20No.%20211%2C%20At%20Post%3A%20Savaki(Lo)%2C%20Tal-Deola%2C%20Dist-Nashik!5e0!3m2!1sen!2sin!4v1707568399102!5m2!1sen!2sin"
//                   allowFullScreen=""
//                   loading="lazy"
//                 />
//               </div>{" "}
//               <div className="flex items-center">
//                 <IoLocationOutline size={60} className="text-yellow-500" />
//                 <span className="m-4 text-md ">
//                   Gat No. 211, At Post: Savaki(Lo), Tal-Deola, Dist-Nashik,
//                   Maharashtra.
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>{" "}
//         {/* Contact Info */}
//         <div className="flex flex-col md:flex-row justify-center items-center gap-2 md:gap-8 md:mt-10 text-gray-300 border-t border-gray-600 pt-6">
//           <div className="text-lg font-bold md:mb-4 text-yellow-500">
//             CONNECT WITH US
//           </div>

//           <div className="flex items-center">
//             <IoCallOutline size={24} className="text-yellow-500" />
//             <a href="tel:+919403455116" className="ml-4 hover:underline">
//               +91 9403455116
//             </a>
//             <a href="tel:+919403455116" className="ml-4 hover:underline">
//               +91 9403455280
//             </a>
//           </div>

//           <div className="flex items-center">
//             <MdOutlineEmail size={24} className="text-yellow-500" />
//             <a
//               href="mailto:suviaminfra@gmail.com"
//               className="ml-4 hover:underline"
//             >
//               suviaminfra@gmail.com
//             </a>
//           </div>

//           <div>
//             <div className="flex justify-center space-x-3 text-gray-300 mb-4">
//               <a
//                 href="https://facebook.com"
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 <FaFacebookF className="hover:text-yellow-500 cursor-pointer" />
//               </a>
//               <a
//                 href="https://twitter.com"
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 <FaTwitter className="hover:text-yellow-500 cursor-pointer" />
//               </a>
//               <a
//                 href="https://linkedin.com"
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 <FaLinkedinIn className="hover:text-yellow-500 cursor-pointer" />
//               </a>
//               <a
//                 href="https://rss.com"
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 <FaRss className="hover:text-yellow-500 cursor-pointer" />
//               </a>
//               <a
//                 href="https://youtube.com"
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 <FaYoutube className="hover:text-yellow-500 cursor-pointer" />
//               </a>
//               <a
//                 href="https://instagram.com"
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 <FaInstagram className="hover:text-yellow-500 cursor-pointer" />
//               </a>
//             </div>
//           </div>
//         </div>
//         {/* Copyright & Developer Credit */}
//         <div className="text-center text-md text-gray-400 mt-6 border-t border-gray-700 pt-4">
//           Copyright © 2025. All rights reserved.
//           <br />
//           Developed by{" "}
//           <a
//             href="https://www.richsol.com/"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="text-yellow-500 font-semibold hover:underline"
//           >
//             RICH System Solutions Pvt. Ltd.
//           </a>
//         </div>
//       </ContentWrapper>
//     </footer>
//   );
// };

// export default Footer;
// -------------------------------------------------------------------------------
import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { IoLocationOutline, IoCallOutline } from "react-icons/io5";
import ContentWrapper from "../../components/ContentWrapper/ContentWrapper";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-900 text-white py-8 md:py-12 w-full px-4 sm:px-8">
      <ContentWrapper>
        {/* Desktop Layout - Grid */}
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* 1. ABOUT SUVIAM INFRA */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold mb-4 text-yellow-500">
              ABOUT SUVIAM INFRA
            </h3>
            <p className="text-gray-300 mb-4">
              Innovating Infrastructure, Strengthening Tomorrow. With over a
              decade of expertise in RCC pipe manufacturing.
            </p>
            <div className="bg-gray-700 p-3 rounded-md">
              <p className="text-lg font-bold text-yellow-500">
                CIN No: U45201MH2023PTC397675
              </p>
            </div>
          </div>

          {/* 2. USEFUL LINKS */}
          <div className="lg:col-span-1 ml-12">
            <h3 className="text-xl font-bold mb-4 text-yellow-500">
              USEFUL LINKS
            </h3>
            <ul className="space-y-3">
              {[
                { name: "About Us", path: "/aboutus" },
                { name: "Products", path: "/product" },
                { name: "Projects", path: "/projects" },
                { name: "Gallery", path: "/gallery" },
                { name: "Contact Us", path: "/contactus" },
              ].map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => navigate(item.path)}
                    className="hover:text-yellow-500 cursor-pointer flex items-center text-base"
                  >
                    <span className="mr-2">•</span>
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. CONTACT DETAILS */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold mb-4 text-yellow-500">
              CONTACT DETAILS
            </h3>
            <div className="space-y-4">
              <div className="flex">
                <IoCallOutline className="text-yellow-500 mr-3 text-xl mt-1" />
                <div>
                  <a href="tel:+919403455116" className="hover:underline block">
                    +91 9403455116 (Office)
                  </a>
                  <a href="tel:+919403455280" className="hover:underline block">
                    +91 9403455280 (Factory)
                  </a>
                </div>
              </div>

              <div className="flex">
                <MdOutlineEmail className="text-yellow-500 mr-3 text-xl mt-1" />
                <a
                  href="mailto:info@suviaminfra.com"
                  className="hover:underline"
                >
                  info@suviaminfra.com
                </a>
              </div>
            </div>
          </div>

          {/* 4. ADDRESS */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold mb-4 text-yellow-500">ADDRESS</h3>
            <div className="space-y-4">
              {/* Factory Address */}
              <div>
                <h4 className="font-semibold text-yellow-400 mb-2">
                  Factory Address:
                </h4>
                <div className="flex">
                  <IoLocationOutline className="text-yellow-500 mr-3 mt-1 text-xl flex-shrink-0" />
                  <a
                    href="https://www.google.com/maps?q=Gat+No.+211,+At+Post:+Savaki(Lo),+Tal-Deola,+Dist-Nashik,+Maharashtra+422102"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline text-sm"
                  >
                    Gat No. 211, At Post: Savaki(Lo), Tal-Deola, Dist-Nashik,
                    Maharashtra 422102
                  </a>
                </div>
              </div>

              {/* Office Address */}
              <div>
                <h4 className="font-semibold text-yellow-400 mb-2">
                  Office Address:
                </h4>
                <div className="flex">
                  <IoLocationOutline className="text-yellow-500 mr-3 mt-1 text-xl flex-shrink-0" />
                  <a
                    href="https://www.google.com/maps?q=FLAT+NO+D-17,+5TH+FLOOR,+BHAGWANT+APPT,+NR+KAMGAR+NAGAR,+ANANDWALLI+SHIWAR,+NASHIK,+Maharashtra,+India+-+422007"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline text-sm"
                  >
                    FLAT NO D-17, 5TH FLOOR, BHAGWANT APPT, NR KAMGAR NAGAR,
                    ANANDWALLI SHIWAR, NASHIK, Maharashtra, India - 422007
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 5. FOLLOW US & MAP */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold mb-4 text-yellow-500">
              FOLLOW US
            </h3>
            <div className="flex space-x-5 mb-6">
              {[
                {
                  icon: <FaFacebookF size={20} />,
                  url: "https://www.facebook.com/suviaminfra/",
                },
                {
                  icon: <FaTwitter size={20} />,
                  url: "https://twitter.com",
                },
                {
                  icon: <FaLinkedinIn size={20} />,
                  url: "https://linkedin.com",
                },
                {
                  icon: <FaYoutube size={20} />,
                  url: "https://youtube.com",
                },
                {
                  icon: <FaInstagram size={20} />,
                  url: "http://www.instagram.com/suviam_infra/?hl=en",
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-yellow-500"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* <h3 className="text-xl font-bold mb-4 text-yellow-500">MAP</h3> */}
            <div className="w-full h-48 rounded-md overflow-hidden">
              <iframe
                title="Google Map"
                className="w-full h-full"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3795.3397927308296!2d73.9549263749955!3d20.76456478074188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddea3e79b15e27%3A0x30e792c6a7cbcb3e!2sGat%20No.%20211%2C%20At%20Post%3A%20Savaki(Lo)%2C%20Tal-Deola%2C%20Dist-Nashik!5e0!3m2!1sen!2sin!4v1707568399102!5m2!1sen!2sin"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Mobile Layout - Accordion */}
        <div className="md:hidden space-y-8">
          {/* Mobile - All Sections Visible */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-yellow-500">
              ABOUT SUVIAM INFRA
            </h3>
            <p className="text-gray-300 mb-4">
              Innovating Infrastructure, Strengthening Tomorrow. With over a
              decade of expertise in RCC pipe manufacturing.
            </p>
            <div className="bg-gray-700 p-3 rounded-md">
              <p className="text-lg font-bold text-yellow-500">
                CIN No: U45201MH2023PTC397675
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4 text-yellow-500">
              USEFUL LINKS
            </h3>
            <ul className="space-y-3">
              {[
                { name: "About Us", path: "/aboutus" },
                { name: "Products", path: "/product" },
                { name: "Projects", path: "/projects" },
                { name: "Gallery", path: "/gallery" },
                { name: "Contact Us", path: "/contactus" },
              ].map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => navigate(item.path)}
                    className="hover:text-yellow-500 cursor-pointer flex items-center text-base"
                  >
                    <span className="mr-2">•</span>
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4 text-yellow-500">
              CONTACT DETAILS
            </h3>
            <div className="space-y-4">
              <div className="flex">
                <IoCallOutline className="text-yellow-500 mr-3 text-xl mt-1" />
                <div>
                  <a href="tel:+919403455116" className="hover:underline block">
                    +91 9403455116 (Office)
                  </a>
                  <a href="tel:+919403455280" className="hover:underline block">
                    +91 9403455280 (Factory)
                  </a>
                </div>
              </div>

              <div className="flex">
                <MdOutlineEmail className="text-yellow-500 mr-3 text-xl mt-1" />
                <a
                  href="mailto:info@suviaminfra.com"
                  className="hover:underline"
                >
                  info@suviaminfra.com
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4 text-yellow-500">ADDRESS</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-yellow-400 mb-2">
                  Factory Address:
                </h4>
                <div className="flex">
                  <IoLocationOutline className="text-yellow-500 mr-3 mt-1 text-xl flex-shrink-0" />
                  <a
                    href="https://www.google.com/maps?q=Gat+No.+211,+At+Post:+Savaki(Lo),+Tal-Deola,+Dist-Nashik,+Maharashtra+422102"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline text-sm"
                  >
                    Gat No. 211, At Post: Savaki(Lo), Tal-Deola, Dist-Nashik,
                    Maharashtra 422102
                  </a>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-yellow-400 mb-2">
                  Office Address:
                </h4>
                <div className="flex">
                  <IoLocationOutline className="text-yellow-500 mr-3 mt-1 text-xl flex-shrink-0" />
                  <a
                    href="https://www.google.com/maps?q=FLAT+NO+D-17,+5TH+FLOOR,+BHAGWANT+APPT,+NR+KAMGAR+NAGAR,+ANANDWALLI+SHIWAR,+NASHIK,+Maharashtra,+India+-+422007"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline text-sm"
                  >
                    FLAT NO D-17, 5TH FLOOR, BHAGWANT APPT, NR KAMGAR NAGAR,
                    ANANDWALLI SHIWAR, NASHIK, Maharashtra, India - 422007
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4 text-yellow-500">
              FOLLOW US & MAP
            </h3>
            <div className="flex space-x-5 mb-6">
              {[
                {
                  icon: <FaFacebookF size={20} />,
                  url: "https://www.facebook.com/suviaminfra/",
                },
                {
                  icon: <FaTwitter size={20} />,
                  url: "https://twitter.com",
                },
                {
                  icon: <FaLinkedinIn size={20} />,
                  url: "https://linkedin.com",
                },
                {
                  icon: <FaYoutube size={20} />,
                  url: "https://youtube.com",
                },
                {
                  icon: <FaInstagram size={20} />,
                  url: "http://www.instagram.com/suviam_infra/?hl=en",
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-yellow-500"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            <div className="w-full h-48 rounded-md overflow-hidden">
              <iframe
                title="Google Map"
                className="w-full h-full"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3795.3397927308296!2d73.9549263749955!3d20.76456478074188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddea3e79b15e27%3A0x30e792c6a7cbcb3e!2sGat%20No.%20211%2C%20At%20Post%3A%20Savaki(Lo)%2C%20Tal-Deola%2C%20Dist-Nashik!5e0!3m2!1sen!2sin!4v1707568399102!5m2!1sen!2sin"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-base md:text-lg font-bold text-gray-400 mt-12 border-t border-gray-700 pt-6">
          <p>Copyright © 2025 Suviam Infra. All rights reserved.</p>
          <p className="mt-2 text-sm md:text-base">
            Developed by{" "}
            <a
              href="https://www.richsol.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-500 hover:underline"
            >
              RICH System Solutions Pvt. Ltd.
            </a>
          </p>
        </div>
      </ContentWrapper>
    </footer>
  );
};

export default Footer;
