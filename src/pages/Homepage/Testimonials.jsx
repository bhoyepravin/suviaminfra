// import ReviewCard from "../../components/ReviewCard/ReviewCard";
// import { reviews } from "../../constants/index";
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import "swiper/css/pagination";
// import "swiper/css/autoplay";
// import { Autoplay, Pagination } from "swiper/modules";

// const Testimonials = () => {
//   return (
//     <section className="max-container bg-blue-50 py-24 w-full text-gray-700 transition-opacity duration-700 ease-in-out opacity-100 hover:opacity-90">
//       <h3 className="font-palanquin text-center text-2xl md:text-4xl font-bold">
//         What Our
//         <span className=" m-2 bg-gradient-to-r from-blue-500 to-blue-800 text-transparent bg-clip-text">
//           Customers
//         </span>
//         Say?
//       </h3>
//       <p className="info-text text-md md:text-lg text-center m-auto mt-4 max-w-lg">
//         Hear genuine stories from our satisfied customers about their
//         exceptional experiences with us.
//       </p>
//       <Swiper
//         autoplay={{ delay: 3000 }}
//         pagination={{ clickable: true }}
//         modules={[Autoplay, Pagination]}
//         className="w-full  max-w-xl mx-auto mb-12 mt-6"
//       >
//         {reviews.map((review, index) => (
//           <SwiperSlide
//             key={index}
//             className="w-full bg-gray-100 rounded-lg text-center"
//           >
//             <ReviewCard {...review} />
//           </SwiperSlide>
//         ))}
//       </Swiper>
//       <div className="flex mt-16 justify-center items-center flex-wrap gap-10"></div>
//     </section>
//   );
// };

// export default Testimonials;

import ReviewCard from "../../components/ReviewCard/ReviewCard";
import TESTIMONIALS from "../../constants/testimonials";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import { Autoplay, Pagination } from "swiper/modules";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const Testimonials = () => {
  return (
    <section className="max-container bg-blue-50 py-24 w-full text-gray-700 transition-opacity duration-700 ease-in-out opacity-100 hover:opacity-90">
      <div className="text-center">
        <h3 className="font-palanquin text-center text-2xl md:text-4xl font-bold">
          What Our
          <span className="m-2 bg-gradient-to-r from-blue-500 to-blue-800 text-transparent bg-clip-text">
            Customers
          </span>
          Say?
        </h3>
        <p className="info-text text-md md:text-lg text-center m-auto mt-4 max-w-lg">
          Hear genuine stories from our satisfied customers about their
          exceptional experiences with us.
        </p>
      </div>

      <div className="relative mt-12">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-8 text-blue-500 text-4xl opacity-20">
          <FaQuoteLeft />
        </div>

        <Swiper
          autoplay={{ delay: 3000 }}
          pagination={{ clickable: true }}
          modules={[Autoplay, Pagination]}
          className="w-full max-w-xl mx-auto"
        >
          {TESTIMONIALS.map((review, index) => (
            <SwiperSlide
              key={index}
              className="w-full bg-gray-100 rounded-lg text-center pb-12"
            >
              <ReviewCard {...review} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="flex justify-center mt-8">
        <div className="flex space-x-1 text-yellow-400">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className="text-xl" />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
