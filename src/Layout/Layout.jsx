// import React from "react";
// import { Outlet } from "react-router-dom";

// import Navbar from "../pages/Homepage/Navbar";
// import Footer from "../pages/Homepage/Footer";
// import Whatsapppop from "../components/Popup/Whatsapppop";
// import ScrollTop from "../components/ScrollTop/ScrollTop";

// function Layout() {
//   return (
//     <>
//       <ScrollTop />
//       <Navbar />
//       <div className="relative ">
//         <Outlet />
//         <div className="fixed z-50 bottom-8 right-0">
//           <Whatsapppop />
//         </div>
//       </div>

//       <Footer />
//     </>
//   );
// }

// export default Layout;

import React from "react";
import { Outlet, useLocation } from "react-router-dom";

import Navbar from "../pages/Homepage/Navbar";
import Footer from "../pages/Homepage/Footer";
import Whatsapppop from "../components/Popup/Whatsapppop";
import ScrollTop from "../components/ScrollTop/ScrollTop";

function Layout() {
  const location = useLocation();

  // List of routes where header, footer, and WhatsApp button should be hidden
  const noLayoutRoutes = ["/card"]; // add more paths if needed

  const hideLayout = noLayoutRoutes.includes(location.pathname);

  return (
    <>
      <ScrollTop />
      {!hideLayout && <Navbar />}

      <div className="relative">
        <Outlet />
        {!hideLayout && (
          <div className="fixed z-50 bottom-8 right-0">
            <Whatsapppop />
          </div>
        )}
      </div>

      {!hideLayout && <Footer />}
    </>
  );
}

export default Layout;
