// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { Menu, X } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import ContentWrapper from "../../components/ContentWrapper/ContentWrapper";

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [hideTopBar, setHideTopBar] = useState(false);
//   const [mobileMargin, setMobileMargin] = useState(120);

//   const navigate = useNavigate();

//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen);
//   };

//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 50) {
//         setHideTopBar(true);
//         setMobileMargin(70);
//       } else {
//         setHideTopBar(false);
//         setMobileMargin(120);
//       }
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <header className="text-white relative">
//       {/* Top Bar - Animated Disappearance on Scroll */}
//       <div
//         className={`bg-gradient-to-r from-blue-700 to-blue-800 text-transparent bg-clip-text flex flex-wrap justify-between items-center px-4 md:px-10 py-2 text-sm transition-transform duration-500 ${
//           hideTopBar ? "-translate-y-full" : "translate-y-0"
//         } fixed top-0 left-0 w-full z-50`}
//       >
//         <ContentWrapper>
//           <div className="flex space-x-4">
//             <a href="mailto:mail@startuprr.com" className="hover:underline">
//               suviaminfra@gmail.com
//             </a>
//             <span className="hidden md:block mx-4">|</span>
//             <a href="tel:9403455280" className="hover:underline">
//               9403455116
//             </a>
//           </div>
//         </ContentWrapper>
//       </div>

//       {/* Main Navbar */}
//       <nav>
//         <div
//           style={{ top: hideTopBar ? "0" : "40px" }}
//           className={`fixed top-0 left-0 w-full bg-gradient-to-r from-white via-blue-100 to-blue-200 text-blue-900 text-md shadow-md px-4 md:px-10 py-3 flex justify-between items-center transition-all duration-500 z-40`}
//         >
//           <div
//             className="flex items-center space-x-4 cursor-pointer max-w-[1440px]"
//             onClick={() => navigate(`/`)}
//           >
//             <div className="bg-blue-900 p-2 rounded-full">
//               <img
//                 className="w-10 h-10 object-cover"
//                 src="src/assets/logo3.png"
//                 alt="Suviam Logo"
//               />
//             </div>
//             <div className="flex flex-col">
//               <span className="font-bold text-lg leading-none">SUVIAM</span>
//               <span className="text-sm text-gray-600">
//                 Empowering Innovation
//               </span>
//             </div>
//           </div>

//           {/* Desktop Navigation Links */}
//           <div className="hidden md:flex space-x-8 text-md font-semibold">
//             {[
//               "HOME",
//               "ABOUT US",
//               "PRODUCT",
//               "GALLERY",
//               "PROJECTS",
//               "BLOG",
//               "CONTACT US",
//             ].map((item, index) => (
//               <button
//                 key={index}
//                 onClick={() =>
//                   navigate(`/${item.toLowerCase().replace(" ", "")}`)
//                 }
//                 className="hover:text-blue-700 cursor-pointer transition duration-300"
//               >
//                 {item}
//               </button>
//             ))}
//           </div>

//           {/* Mobile Menu Toggle */}
//           <div className="md:hidden">
//             <button onClick={toggleMenu} className="text-blue-700 px-3 py-2">
//               {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//             </button>
//           </div>
//         </div>
//       </nav>

//       {/* Mobile Menu - Framer Motion for Smooth Transition */}
//       <AnimatePresence>
//         {isMenuOpen && (
//           <motion.div
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             transition={{ duration: 0.4 }}
//             className="fixed z-20 top-0 left-0 w-full shadow-md rounded-b-xl bg-gradient-to-b from-white via-blue-100 to-blue-200 px-4 py-4 md:hidden space-y-4"
//             style={{ marginTop: `${mobileMargin}px` }}
//           >
//             {[
//               "HOME",
//               "ABOUT US",
//               "PRODUCT",
//               "GALLERY",
//               "PROJECTS",
//               "BLOG",
//               "CONTACT US",
//             ].map((item, index) => (
//               <motion.button
//                 key={index}
//                 onClick={() => {
//                   navigate(`/${item.toLowerCase().replace(" ", "")}`);
//                   toggleMenu();
//                 }}
//                 className="block w-full text-left text-blue-900 font-semibold p-2 hover:bg-blue-200 rounded transition duration-300"
//                 whileHover={{ scale: 1.05 }}
//               >
//                 {item}
//               </motion.button>
//             ))}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// };

// export default Navbar;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ContentWrapper from "../../components/ContentWrapper/ContentWrapper";
import { logo } from "../../../public";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hideTopBar, setHideTopBar] = useState(false);
  const [mobileMargin, setMobileMargin] = useState(120);
  const [galleryDropdown, setGalleryDropdown] = useState(false);
  const [galleryDropdownMobile, setGalleryDropdownMobile] = useState(false);

  const navigate = useNavigate();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setHideTopBar(true);
        setMobileMargin(70);
      } else {
        setHideTopBar(false);
        setMobileMargin(120);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && !event.target.closest(".mobile-menu-container")) {
        setIsMenuOpen(false);
        setGalleryDropdownMobile(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  const handleNavigation = (path) => {
    navigate(path);
    setIsMenuOpen(false);
    setGalleryDropdownMobile(false);
  };

  // Delayed dropdown close function for better UX
  const delayedDropdownClose = () => {
    setTimeout(() => setGalleryDropdown(false), 1000);
  };

  return (
    <header className="text-white relative">
      {/* Top Bar */}
      <div
        className={`bg-gradient-to-r from-blue-700 to-blue-800 text-transparent bg-clip-text flex justify-between items-center px-4 md:px-10 py-2 text-sm transition-transform duration-500 ${
          hideTopBar ? "-translate-y-full" : "translate-y-0"
        } fixed top-0 left-0 w-full z-50`}
      >
        <ContentWrapper>
          <div className="flex space-x-4">
            <a href="mailto:info@suviaminfra.com" className="hover:underline">
              info@suviaminfra.com
            </a>
            <span className="hidden md:block mx-4">|</span>
            <a href="tel:9403455116" className="hover:underline">
              9403455116
            </a>
          </div>
        </ContentWrapper>
      </div>

      {/* Navbar */}
      <nav>
        <div
          style={{ top: hideTopBar ? "0" : "40px" }}
          className={`fixed top-0 left-0 w-full bg-gradient-to-r from-white via-blue-100 to-blue-200 text-blue-900 text-md shadow-md px-4 md:px-10 py-3 flex justify-between items-center transition-all duration-500 z-40`}
        >
          <div
            className="flex items-center space-x-4 cursor-pointer max-w-[1440px]"
            onClick={() => navigate(`/`)}
          >
            <div className="">
              <img className="w-35 h-15" src={logo} alt="Suviam Logo" />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 text-md font-semibold relative">
            {["HOME", "ABOUT US", "PRODUCT"].map((item, index) => (
              <button
                key={index}
                onClick={() =>
                  navigate(`/${item.toLowerCase().replace(" ", "")}`)
                }
                className="hover:text-blue-700 transition duration-300"
              >
                {item}
              </button>
            ))}

            {/* GALLERY Dropdown with enhanced animation */}
            <div
              className="relative"
              onMouseEnter={() => setGalleryDropdown(true)}
              onMouseLeave={delayedDropdownClose}
            >
              <button className="hover:text-blue-700 flex items-center gap-1 transition duration-300">
                GALLERY{" "}
                <ChevronDown
                  size={16}
                  className={`transition-transform ${
                    galleryDropdown ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {galleryDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="absolute top-8 left-0 w-40 bg-white shadow-lg text-blue-900 rounded-md overflow-hidden z-50 border border-gray-100"
                    onMouseEnter={() => clearTimeout(closeTimeout)} // Cancel closing when mouse enters
                    onMouseLeave={delayedDropdownClose} // Close when mouse leaves
                  >
                    <motion.button
                      whileHover={{ backgroundColor: "#bfdbfe" }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        navigate("/gallery/projectimg");
                        // Removed the automatic close after navigation
                      }}
                      className="w-full text-left px-4 py-2 transition-colors duration-200 border-b border-gray-100"
                    >
                      Projects
                    </motion.button>
                    <motion.button
                      whileHover={{ backgroundColor: "#bfdbfe" }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        navigate("/gallery/productimg");
                        // Removed the automatic close after navigation
                      }}
                      className="w-full text-left px-4 py-2 transition-colors duration-200"
                    >
                      Products
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {["PROJECTS", "BLOG", "CONTACT US"].map((item, index) => (
              <button
                key={index}
                onClick={() =>
                  navigate(`/${item.toLowerCase().replace(" ", "")}`)
                }
                className="hover:text-blue-700 transition duration-300"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-blue-700 px-3 py-2"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Dropdown with enhanced animations */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed z-20 top-0 left-0 w-full shadow-md rounded-b-xl bg-gradient-to-b from-white via-blue-100 to-blue-200 px-4 py-4 md:hidden space-y-4 mobile-menu-container"
            style={{ marginTop: `${mobileMargin}px` }}
          >
            {["HOME", "ABOUT US", "PRODUCT"].map((item, index) => (
              <motion.button
                key={index}
                onClick={() =>
                  handleNavigation(`/${item.toLowerCase().replace(" ", "")}`)
                }
                className="block w-full text-left text-blue-900 font-semibold p-2 hover:bg-blue-200 rounded transition duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                {item}
              </motion.button>
            ))}

            {/* GALLERY Section - Mobile Toggle with animation */}
            <div className="space-y-2">
              <motion.button
                onClick={() => setGalleryDropdownMobile((prev) => !prev)}
                className="w-full text-left flex justify-between items-center text-blue-900 font-semibold px-2 py-2 hover:bg-blue-200 rounded"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                GALLERY
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${
                    galleryDropdownMobile ? "rotate-180" : ""
                  }`}
                />
              </motion.button>

              <AnimatePresence>
                {galleryDropdownMobile && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="ml-4 space-y-1 overflow-hidden"
                  >
                    <motion.button
                      onClick={() => handleNavigation("/gallery/projectimg")}
                      className="block w-full text-left text-blue-900 hover:bg-blue-100 p-2 rounded"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 17,
                      }}
                    >
                      Projects
                    </motion.button>
                    <motion.button
                      onClick={() => handleNavigation("/gallery/productimg")}
                      className="block w-full text-left text-blue-900 hover:bg-blue-100 p-2 rounded"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 17,
                      }}
                    >
                      Products
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {["PROJECTS", "BLOG", "CONTACT US"].map((item, index) => (
              <motion.button
                key={index}
                onClick={() =>
                  handleNavigation(`/${item.toLowerCase().replace(" ", "")}`)
                }
                className="block w-full text-left text-blue-900 font-semibold p-2 hover:bg-blue-200 rounded transition duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                {item}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
