// import React, { useEffect } from "react";
// import {
//   Pipe51,
//   Pipe52,
//   Pipe53,
//   Pipe58,
//   Pipe59,
//   Pipe60,
//   Pipe61,
//   Pipe62,
//   Pipe63,
//   Pipe64,
//   Pipe65,
//   Pipe66,
//   Pipe67,
//   Pipe68,
//   Pipe69,
//   Pipe70,
//   Pipe71,
//   Pipe72,
//   Pipe73,
//   Pipe74,
//   Pipe75,
//   Pipe76,
//   Pipe77,
//   Pipe78,
//   Pipe79,
//   Pipe80,
//   Pipe81,
//   Pipe82,
//   Pipe83,
//   Pipe84,
// } from "../../../../public/index";
// import ContentWrapper from "../../../components/ContentWrapper/ContentWrapper";
// import Img from "../../../components/LazyLoadImage/Img";
// import { motion } from "framer-motion";

// const productImages = [
//   Pipe51,
//   Pipe52,
//   Pipe53,

//   Pipe58,
//   Pipe59,
//   Pipe60,
//   Pipe61,
//   Pipe62,
//   Pipe63,
//   Pipe64,
//   Pipe65,
//   Pipe66,
//   Pipe67,
//   Pipe68,
//   Pipe69,
//   Pipe70,
//   Pipe71,
//   Pipe72,
//   Pipe73,
//   Pipe74,
//   Pipe75,
//   Pipe76,
//   Pipe77,
//   Pipe78,
//   Pipe79,
//   Pipe80,
//   Pipe81,
//   Pipe82,
//   Pipe83,
//   Pipe84,
// ];

// const ProductImg = () => {
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   return (
//     <ContentWrapper>
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="mt-40"
//       >
//         <div className="mx-auto pb-8 px-4">
//           <motion.section
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//             className="mb-8"
//           >
//             <h2 className="text-center font-bold text-blue-800 text-md md:text-xl uppercase p-1">
//               Product Gallery
//             </h2>
//             <p className="text-center text-md md:text-lg mx-2 md:mx-5 mb-4">
//               Explore our range of high-quality products
//             </p>

//             <motion.div
//               className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 mx-2 md:mx-5"
//               initial="hidden"
//               whileInView="visible"
//               transition={{ staggerChildren: 0.2 }}
//               viewport={{ once: true }}
//             >
//               {productImages.map((image, index) => (
//                 <motion.div
//                   key={index}
//                   variants={{
//                     hidden: { opacity: 0, scale: 0.8 },
//                     visible: { opacity: 1, scale: 1 },
//                   }}
//                   transition={{ duration: 0.6 }}
//                   className="w-40 md:w-48 h-36 md:h-48 flex justify-center items-center overflow-hidden rounded-lg shadow-lg my-2"
//                 >
//                   <Img src={image} className="rounded-lg shadow-lg" />
//                 </motion.div>
//               ))}
//             </motion.div>
//           </motion.section>
//         </div>
//       </motion.div>
//     </ContentWrapper>
//   );
// };

// export default ProductImg;

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, Row, Col, Typography, Tag } from "antd";
import ContentWrapper from "../../../components/ContentWrapper/ContentWrapper";
import { ArrowRightOutlined, CheckOutlined } from "@ant-design/icons";
import { Pipe1 } from "../../../assets/index";
import {
  Pipe19,
  Pipe20,
  Pipe40,
  Pipe49,
  Pipe5,
  Pipe50,
  Pipe54,
  Pipe55,
  Pipe62,
  Pipe75,
  Pipe77,
} from "../../../../public";

const { Title, Paragraph } = Typography;

const ProductImg = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const products = [
    {
      id: 1,
      name: "Industrial Grade Pipes",
      description:
        "High-strength, large diameter pipes for industrial applications",
      features: [],
      image: Pipe5,
      category: "Industrial",
    },
    {
      id: 2,
      name: "Municipal Water Pipes",
      description: "Durable piping for urban water distribution systems",
      features: [],
      image: Pipe19,
      category: "Municipal",
    },
    {
      id: 3,
      name: "Underground Drainage Pipes",
      description: "Corrosion-resistant pipes for efficient drainage",
      features: [],
      image: Pipe20,
      category: "Infrastructure",
    },
    {
      id: 4,
      name: "HVAC Piping Systems",
      description: "Specialized pipes for heating and cooling applications",
      features: [],
      image: Pipe75,
      category: "HVAC",
    },
    {
      id: 5,
      name: "Chemical Resistant Pipes",
      description: "Engineered for aggressive chemical environments",
      features: [],
      image: Pipe40,
      category: "Industrial",
    },
    {
      id: 6,
      name: "Agricultural Irrigation Pipes",
      description: "Efficient water delivery for farming applications",
      features: [],
      image: Pipe49,
      category: "Agriculture",
    },
    {
      id: 6,
      name: "Agricultural Irrigation Pipes",
      description: "Efficient water delivery for farming applications",
      features: [],
      image: Pipe50,
      category: "Agriculture",
    },
    {
      id: 6,
      name: "Agricultural Irrigation Pipes",
      description: "Efficient water delivery for farming applications",
      features: [],
      image: Pipe54,
      category: "Agriculture",
    },
    {
      id: 6,
      name: "Agricultural Irrigation Pipes",
      description: "Efficient water delivery for farming applications",
      features: [],
      image: Pipe55,
      category: "Agriculture",
    },
    {
      id: 6,
      name: "Agricultural Irrigation Pipes",
      description: "Efficient water delivery for farming applications",
      features: [],
      image: Pipe62,
      category: "Agriculture",
    },
    {
      id: 6,
      name: "Agricultural Irrigation Pipes",
      description: "Efficient water delivery for farming applications",
      features: [],
      image: Pipe77,
      category: "Agriculture",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  const hoverEffect = {
    scale: 1.03,
    boxShadow:
      "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    transition: {
      duration: 0.3,
    },
  };

  return (
    <ContentWrapper>
      <div className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2
              level={2}
              className="text-4xl font-bold text-blue-600 mb-6 mt-25"
            >
              SUVIAM PRODUCT GALLERY
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive range of high-quality piping products serves
              diverse industries with reliable solutions for every application.
            </p>
          </motion.div>

          <h2
            level={3}
            className="text-3xl font-bold text-center mb-12 text-gray-800"
          >
            OUR PIPE PRODUCTS CATALOG
          </h2>
          <p className="text-lg text-center mb-12 text-gray-600">
            Explore our premium pipe products engineered for performance and
            durability
          </p>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <Row gutter={[24, 24]} justify="center">
              {products.map((product) => (
                <Col xs={24} sm={12} md={8} lg={8} key={product.id}>
                  <motion.div
                    variants={itemVariants}
                    whileHover={hoverEffect}
                    onHoverStart={() => setHoveredCard(product.id)}
                    onHoverEnd={() => setHoveredCard(null)}
                  >
                    <Card
                      hoverable
                      cover={
                        <div className="relative h-48 overflow-hidden">
                          <motion.img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                            initial={{ scale: 1 }}
                            animate={{
                              scale: hoveredCard === product.id ? 1.1 : 1,
                            }}
                            transition={{ duration: 0.5 }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                          <Tag color="blue" className="absolute top-4 right-4">
                            {product.category}
                          </Tag>
                        </div>
                      }
                      className="shadow-md rounded-lg overflow-hidden border-0 h-full flex flex-col"
                      bodyStyle={{ padding: "16px", flexGrow: 1 }}
                    >
                      <div className="flex-grow">
                        <Title
                          level={4}
                          className="text-xl font-bold mb-2 text-gray-800"
                        >
                          {product.name}
                        </Title>
                        <Paragraph className="text-gray-600 mb-4">
                          {product.description}
                        </Paragraph>
                        <div className="mb-4">
                          {product.features.map((feature, index) => (
                            <div key={index} className="flex items-start mb-2">
                              <CheckOutlined className="text-green-500 mt-1 mr-2" />
                              <span className="text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <motion.div
                        animate={{
                          x: hoveredCard === product.id ? 5 : 0,
                        }}
                        transition={{ duration: 0.3 }}
                        className="flex items-center text-blue-600 font-medium mt-auto"
                      ></motion.div>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </div>
      </div>
    </ContentWrapper>
  );
};

export default ProductImg;
