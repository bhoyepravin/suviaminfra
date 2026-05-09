// import { star } from "../../../public/assets/icons";

// const ReviewCard = ({ imgURL, customerName, rating, feedback }) => {
//   return (
//     <div className="flex flex-col justify-center items-center my-10 ">
//       {/* <img
//         src={imgURL}
//         alt={customerName}
//         className=" w-[80px] h-[80px] md:w-[120px] md:h-[120px] rounded-full object-cover  "
//       /> */}
//       <h3 className="mt-4 font-palanquin text-xl md:text-2xl text-center font-bold ">
//         {customerName}
//       </h3>
//       <p className="info-text text-center mt-2 max-w-sm text-md">{feedback}</p>
//       <div className="mt-3 flex justify-center items-center gap-2.5 ">
//         <img
//           src={star}
//           alt="star"
//           width={24}
//           height={24}
//           className="object-contain m-0"
//         />
//         <p className="text-lg md:text-xl font-montserrat text-slate-gray">
//           {" "}
//           ({rating}){" "}
//         </p>
//       </div>
//     </div>
//   );
// };

// export default ReviewCard;

import { FaQuoteLeft } from "react-icons/fa";

const ReviewCard = ({ name, title, message }) => {
  return (
    <div className="p-8 relative">
      <FaQuoteLeft className="text-blue-400 opacity-30 text-3xl absolute top-4 left-4" />
      <p className="text-gray-700 mb-6 pl-8">"{message}"</p>
      <div className="border-t border-gray-200 pt-4">
        <h4 className="font-bold text-gray-900">{name}</h4>
        <p className="text-blue-600 text-sm mt-1">{title}</p>
      </div>
    </div>
  );
};

export default ReviewCard;
