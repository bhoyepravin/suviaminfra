// import React, { useEffect } from "react";
// import {
//   Pipe2,
//   Pipe3,
//   Pipe4,
//   Pipe5,
//   Pipe6,
//   Pipe7,
//   Pipe8,
//   Pipe9,
//   //Pipe10,
//   Pipe11,
//   Pipe12,
//   Pipe13,
//   Pipe14,
//   Pipe15,
//   Pipe16,
//   Pipe17,
//   Pipe18,
//   Pipe19,
//   Pipe20,
//   Pipe21,
//   Pipe22,
//   Pipe23,
//   Pipe24,
//   Pipe25,
//   Pipe26,
//   Pipe27,
//   Pipe28,
//   Pipe29,
//   Pipe30,
//   Pipe31,
//   Pipe32,
//   Pipe33,
//   Pipe34,
//   Pipe35,
//   Pipe36,
//   Pipe37,
//   Pipe38,
//   Pipe39,
//   Pipe40,
//   Pipe41,
//   Pipe42,
//   Pipe43,
//   Pipe44,
//   Pipe45,
//   Pipe46,
//   Pipe47,
//   Pipe48,
//   Pipe49,
//   Pipe50,
// } from "../../../../public/index";
// import Pipe1 from "../../../../public/assets/pipes/img1.png";
// import Pipe10 from "../../../../public/assets/pipes/img2.png";
// import ContentWrapper from "../../../components/ContentWrapper/ContentWrapper";
// import Img from "../../../components/LazyLoadImage/Img";
// import { motion } from "framer-motion";

// const ProjectImg = () => {
//   const projectImages = [
//     {
//       src: Pipe1,
//       title: "Industrial Pipe Installation",
//       description: "Large diameter pipes for industrial wastewater management",
//     },
//     {
//       src: Pipe10,
//       title: "Municipal Water Supply",
//       description: "Durable piping system for urban water distribution",
//     },
//     {
//       src: Pipe3,
//       title: "Underground Drainage",
//       description: "Corrosion-resistant pipes for underground drainage systems",
//     },
//     {
//       src: Pipe4,
//       title: "HVAC Piping",
//       description: "Specialized pipes for heating and cooling systems",
//     },
//     {
//       src: Pipe5,
//       title: "Chemical Resistant Pipes",
//       description: "High-grade pipes for chemical processing plants",
//     },
//     {
//       src: Pipe6,
//       title: "Agricultural Irrigation",
//       description: "Efficient piping solutions for farm irrigation",
//     },
//     {
//       src: Pipe7,
//       title: "Fire Protection System",
//       description: "Reliable piping for building fire safety systems",
//     },
//     {
//       src: Pipe8,
//       title: "Oil & Gas Pipeline",
//       description: "High-pressure pipes for oil and gas transportation",
//     },
//     {
//       src: Pipe9,
//       title: "Sewage Treatment Plant",
//       description: "Custom pipes for wastewater treatment facilities",
//     },
//     {
//       src: Pipe10,
//       title: "Industrial Complex Piping",
//       description: "Comprehensive piping network for manufacturing plants",
//     },
//     // Continue with similar descriptions for remaining images
//     {
//       src: Pipe11,
//       title: "Project 11",
//       description: "Description for project 11",
//     },
//     {
//       src: Pipe12,
//       title: "Project 12",
//       description: "Description for project 12",
//     },
//     {
//       src: Pipe13,
//       title: "Project 13",
//       description: "Description for project 13",
//     },
//     {
//       src: Pipe14,
//       title: "Project 14",
//       description: "Description for project 14",
//     },
//     {
//       src: Pipe15,
//       title: "Project 15",
//       description: "Description for project 15",
//     },
//     {
//       src: Pipe16,
//       title: "Project 16",
//       description: "Description for project 16",
//     },
//     {
//       src: Pipe17,
//       title: "Project 17",
//       description: "Description for project 17",
//     },
//     {
//       src: Pipe18,
//       title: "Project 18",
//       description: "Description for project 18",
//     },
//     {
//       src: Pipe19,
//       title: "Project 19",
//       description: "Description for project 19",
//     },
//     {
//       src: Pipe20,
//       title: "Project 20",
//       description: "Description for project 20",
//     },
//     {
//       src: Pipe21,
//       title: "Project 21",
//       description: "Description for project 21",
//     },
//     {
//       src: Pipe22,
//       title: "Project 22",
//       description: "Description for project 22",
//     },
//     {
//       src: Pipe23,
//       title: "Project 23",
//       description: "Description for project 23",
//     },
//     {
//       src: Pipe24,
//       title: "Project 24",
//       description: "Description for project 24",
//     },
//     {
//       src: Pipe25,
//       title: "Project 25",
//       description: "Description for project 25",
//     },
//     {
//       src: Pipe26,
//       title: "Project 26",
//       description: "Description for project 26",
//     },
//     {
//       src: Pipe27,
//       title: "Project 27",
//       description: "Description for project 27",
//     },
//     {
//       src: Pipe28,
//       title: "Project 28",
//       description: "Description for project 28",
//     },
//     {
//       src: Pipe29,
//       title: "Project 29",
//       description: "Description for project 29",
//     },
//     {
//       src: Pipe30,
//       title: "Project 30",
//       description: "Description for project 30",
//     },
//     {
//       src: Pipe31,
//       title: "Project 31",
//       description: "Description for project 31",
//     },
//     {
//       src: Pipe32,
//       title: "Project 32",
//       description: "Description for project 32",
//     },
//     {
//       src: Pipe33,
//       title: "Project 33",
//       description: "Description for project 33",
//     },
//     {
//       src: Pipe34,
//       title: "Project 34",
//       description: "Description for project 34",
//     },
//     {
//       src: Pipe35,
//       title: "Project 35",
//       description: "Description for project 35",
//     },
//     {
//       src: Pipe36,
//       title: "Project 36",
//       description: "Description for project 36",
//     },
//     {
//       src: Pipe37,
//       title: "Project 37",
//       description: "Description for project 37",
//     },
//     {
//       src: Pipe38,
//       title: "Project 38",
//       description: "Description for project 38",
//     },
//     {
//       src: Pipe39,
//       title: "Project 39",
//       description: "Description for project 39",
//     },
//     {
//       src: Pipe40,
//       title: "Project 40",
//       description: "Description for project 40",
//     },
//     {
//       src: Pipe41,
//       title: "Project 41",
//       description: "Description for project 41",
//     },
//     {
//       src: Pipe42,
//       title: "Project 42",
//       description: "Description for project 42",
//     },
//     {
//       src: Pipe43,
//       title: "Project 43",
//       description: "Description for project 43",
//     },
//     {
//       src: Pipe44,
//       title: "Project 44",
//       description: "Description for project 44",
//     },
//     {
//       src: Pipe45,
//       title: "Project 45",
//       description: "Description for project 45",
//     },
//     {
//       src: Pipe46,
//       title: "Project 46",
//       description: "Description for project 46",
//     },
//     {
//       src: Pipe47,
//       title: "Project 47",
//       description: "Description for project 47",
//     },
//     {
//       src: Pipe48,
//       title: "Project 48",
//       description: "Description for project 48",
//     },
//     {
//       src: Pipe49,
//       title: "Project 49",
//       description: "Description for project 49",
//     },
//     {
//       src: Pipe50,
//       title: "Project 50",
//       description: "Description for project 50",
//     },
//   ];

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
//           {/* Page Header */}
//           <motion.section
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//             className="mb-12 text-center"
//           >
//             <motion.p
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.2 }}
//               className="text-blue-600 font-semibold mb-2"
//             >
//               Precision Pipe Engineering
//             </motion.p>

//             <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
//               SUVIAM <span className="text-blue-500">Pipe Solutions</span>
//             </h1>

//             <motion.div
//               initial={{ scaleX: 0 }}
//               animate={{ scaleX: 1 }}
//               transition={{ duration: 0.8 }}
//               className="w-24 h-1 bg-blue-500 mx-auto origin-left"
//             ></motion.div>

//             <motion.p
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.4 }}
//               className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg"
//             >
//               With expertise in pipe manufacturing and infrastructure, our
//               portfolio showcases
//               <span className="font-medium text-gray-800">
//                 {" "}
//                 50+ successful projects{" "}
//               </span>
//               delivering reliable piping solutions across industries.
//             </motion.p>

//             <motion.p
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.6 }}
//               className="text-gray-500 mt-6 max-w-3xl mx-auto"
//             >
//               From municipal water supply to industrial piping systems, each
//               project reflects our commitment to quality engineering and
//               infrastructure excellence.
//             </motion.p>
//           </motion.section>

//           {/* Project Gallery Section */}
//           <motion.section
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//             className="mb-16"
//           >
//             <h2 className="text-center font-bold text-blue-800 text-xl md:text-2xl uppercase p-1 mb-2">
//               Our Pipe Projects Gallery
//             </h2>
//             <p className="text-center text-md md:text-lg mx-2 md:mx-5 mb-8">
//               Explore our completed pipe manufacturing and infrastructure
//               projects
//             </p>

//             <motion.div
//               className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mx-2 md:mx-5"
//               initial="hidden"
//               whileInView="visible"
//               transition={{ staggerChildren: 0.1 }}
//               viewport={{ once: true }}
//             >
//               {projectImages.map((project, index) => (
//                 <motion.div
//                   key={index}
//                   variants={{
//                     hidden: { opacity: 0, y: 20 },
//                     visible: { opacity: 1, y: 0 },
//                   }}
//                   transition={{ duration: 0.5 }}
//                   className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
//                 >
//                   <div className="h-48 overflow-hidden">
//                     <Img
//                       src={project.src}
//                       className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
//                     />
//                   </div>
//                   <div className="p-4">
//                     <h3 className="font-semibold text-lg text-gray-800 mb-1">
//                       {project.title}
//                     </h3>
//                     <p className="text-gray-600 text-sm">
//                       {project.description}
//                     </p>
//                   </div>
//                 </motion.div>
//               ))}
//             </motion.div>
//           </motion.section>

//           {/* Company Expertise Section */}
//           <motion.section
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//             className="bg-gray-50 rounded-xl p-8 mb-16"
//           >
//             <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">
//               Our Pipe Manufacturing Expertise
//             </h2>
//             <div className="grid md:grid-cols-3 gap-8">
//               <div className="bg-white p-6 rounded-lg shadow">
//                 <h3 className="text-xl font-semibold mb-3 text-blue-700">
//                   Material Innovation
//                 </h3>
//                 <p className="text-gray-600">
//                   We specialize in manufacturing pipes from various materials
//                   including HDPE, PVC, ductile iron, and stainless steel for
//                   diverse industrial applications.
//                 </p>
//               </div>
//               <div className="bg-white p-6 rounded-lg shadow">
//                 <h3 className="text-xl font-semibold mb-3 text-blue-700">
//                   Custom Solutions
//                 </h3>
//                 <p className="text-gray-600">
//                   Our engineering team designs custom piping solutions tailored
//                   to specific project requirements, ensuring optimal performance
//                   and longevity.
//                 </p>
//               </div>
//               <div className="bg-white p-6 rounded-lg shadow">
//                 <h3 className="text-xl font-semibold mb-3 text-blue-700">
//                   Quality Assurance
//                 </h3>
//                 <p className="text-gray-600">
//                   Every pipe undergoes rigorous quality testing to meet
//                   international standards for pressure resistance, durability,
//                   and corrosion protection.
//                 </p>
//               </div>
//             </div>
//           </motion.section>

//           {/* Infrastructure Capabilities */}
//           <motion.section
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//             className="mb-16"
//           >
//             <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">
//               Infrastructure Capabilities
//             </h2>
//             <div className="grid md:grid-cols-2 gap-8">
//               <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
//                 <h3 className="text-xl font-semibold mb-3">
//                   Urban Water Infrastructure
//                 </h3>
//                 <p className="text-gray-600 mb-4">
//                   Comprehensive solutions for municipal water supply and
//                   distribution networks, including pipe laying, jointing, and
//                   pressure testing.
//                 </p>
//                 <ul className="text-gray-600 space-y-2">
//                   <li className="flex items-start">
//                     <span className="text-blue-500 mr-2">•</span>
//                     Water transmission mains
//                   </li>
//                   <li className="flex items-start">
//                     <span className="text-blue-500 mr-2">•</span>
//                     Distribution network piping
//                   </li>
//                   <li className="flex items-start">
//                     <span className="text-blue-500 mr-2">•</span>
//                     Pumping station pipelines
//                   </li>
//                 </ul>
//               </div>
//               <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
//                 <h3 className="text-xl font-semibold mb-3">
//                   Industrial Piping Systems
//                 </h3>
//                 <p className="text-gray-600 mb-4">
//                   Specialized piping solutions for industrial plants including
//                   chemical processing, power generation, and manufacturing
//                   facilities.
//                 </p>
//                 <ul className="text-gray-600 space-y-2">
//                   <li className="flex items-start">
//                     <span className="text-blue-500 mr-2">•</span>
//                     Process piping systems
//                   </li>
//                   <li className="flex items-start">
//                     <span className="text-blue-500 mr-2">•</span>
//                     High-pressure pipelines
//                   </li>
//                   <li className="flex items-start">
//                     <span className="text-blue-500 mr-2">•</span>
//                     Corrosion-resistant installations
//                   </li>
//                 </ul>
//               </div>
//             </div>
//           </motion.section>
//         </div>
//       </motion.div>
//     </ContentWrapper>
//   );
// };

// export default ProjectImg;
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, Row, Col, Typography } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";
import {
  Pipe1,
  Pipe12,
  Pipe2,
  Pipe3,
  Pipe7,
  Pipe74,
  Pipe8,
} from "../../../../public/index";

const { Title, Paragraph } = Typography;

const ProjectImg = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Industrial Pipe Installation",
      description: "Large diameter pipes for industrial wastewater management",
      image: Pipe1, // Replace with your image path
    },
    {
      id: 2,
      title: "Municipal Water Supply",
      description: "Durable piping system for urban water distribution",
      image: Pipe2, // Replace with your image path
    },
    {
      id: 3,
      title: "Underground Drainage",
      description: "Corrosion-resistant pipes for underground drainage systems",
      image: Pipe3, // Replace with your image path
    },
    {
      id: 4,
      title: "HVAC Piping",
      description: "Specialized pipes for heating and cooling systems",
      image: Pipe7, // Replace with your image path
    },
    {
      id: 5,
      title: "Chemical Resistant Pipes",
      description: "High-performance pipes for chemical transport",
      image: Pipe8, // Replace with your image path
    },
    {
      id: 6,
      title: "Agricultural Irrigation",
      description: "Efficient piping solutions for farm irrigation",
      image: Pipe12, // Replace with your image path
    },
    {
      id: 7,
      title: "Agricultural Irrigation",
      description: "Efficient piping solutions for farm irrigation",
      image: Pipe74, // Replace with your image path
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
    <div className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          {/* <h2 level={1} className="text-4xl font-bold text-gray-900 mb-4">
            Precision Pipe Engineering
          </h2> */}
          <h2 level={2} className="text-4xl font-bold text-blue-600 mb-6 mt-25">
            SUVIAM PROJECT GALLERY
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            With expertise in pipe manufacturing and infrastructure, our
            portfolio showcases 50+ successful projects delivering reliable
            piping solutions across industries.
          </p>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From municipal water supply to industrial piping systems, each
            project reflects our commitment to quality engineering and
            infrastructure excellence.
          </p>
        </motion.div>

        <h2
          level={3}
          className="text-3xl font-bold text-center mb-12 text-gray-800"
        >
          OUR PIPE PROJECTS GALLERY
        </h2>
        <p className="text-lg text-center mb-12 text-gray-600">
          Explore our completed pipe manufacturing and infrastructure projects
        </p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <Row gutter={[24, 24]} justify="center">
            {projects.map((project) => (
              <Col xs={24} sm={12} md={8} lg={8} key={project.id}>
                <motion.div
                  variants={itemVariants}
                  whileHover={hoverEffect}
                  onHoverStart={() => setHoveredCard(project.id)}
                  onHoverEnd={() => setHoveredCard(null)}
                >
                  <Card
                    hoverable
                    cover={
                      <div className="relative h-48 overflow-hidden">
                        <motion.img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover"
                          initial={{ scale: 1 }}
                          animate={{
                            scale: hoveredCard === project.id ? 1.1 : 1,
                          }}
                          transition={{ duration: 0.5 }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      </div>
                    }
                    className="shadow-md rounded-lg overflow-hidden border-0"
                    bodyStyle={{ padding: "16px" }}
                  >
                    <Title
                      level={4}
                      className="text-xl font-bold mb-2 text-gray-800"
                    >
                      {project.title}
                    </Title>
                    <Paragraph className="text-gray-600 mb-4">
                      {project.description}
                    </Paragraph>
                    <motion.div
                      animate={{
                        x: hoveredCard === project.id ? 5 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="flex items-center text-blue-600 font-medium"
                    ></motion.div>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>
      </div>
    </div>
  );
};

export default ProjectImg;
