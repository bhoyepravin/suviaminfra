// import React from "react";
// import { Input, Button, Form, Card } from "antd";
// import { IoCallOutline } from "react-icons/io5";
// import { TfiEmail } from "react-icons/tfi";
// import {
//   PhoneOutlined,
//   MailOutlined,
//   EnvironmentOutlined,
// } from "@ant-design/icons";
// import { motion } from "framer-motion";

// const { TextArea } = Input;

// const Contact = () => {
//   const onFinish = (values) => {
//     console.log("Form Values:", values);
//   };

//   const contactDetails = [
//     {
//       icon: <PhoneOutlined className="text-blue-600 text-2xl mr-4" />,
//       info: "+91 9403455116",
//     },
//     {
//       icon: <MailOutlined className="text-blue-600 text-2xl mr-4" />,
//       info: "suviaminfra@gmail.com",
//     },
//     {
//       icon: <EnvironmentOutlined className="text-blue-600 text-2xl mr-4" />,
//       info: "Gat No. 211, At post: Savaki(Lo), Tal-Deola, Dist-Nashik.",
//     },
//   ];

//   const navbarData = { caEmailid: "demo@gmail.com" };

//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       transition={{ duration: 0.8 }}
//       className="bg-gradient-to-r from-blue-100 via-blue-200 to-blue-400 mt-30"
//     >
//       <div className="p-4 md:p-8 w-full">
//         <motion.h1
//           initial={{ y: -20, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ duration: 0.6 }}
//           className="text-3xl text-blue-800 font-bold text-center mb-6"
//         >
//           Contact Us
//         </motion.h1>
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
//           {/* Location and Contact Details */}
//           <div className="flex flex-col w-full">
//             <motion.div
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//               className="w-full flex flex-col lg:flex-row justify-center items-center gap-6"
//             >
//               <div className="w-full">
//                 <iframe
//                   title="Google Map"
//                   className="w-full h-72 text-2xl rounded-md border border-gray-300 shadow-sm"
//                   src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3795.3397927308296!2d73.9549263749955!3d20.76456478074188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddea3e79b15e27%3A0x30e792c6a7cbcb3e!2sGat%20No.%20211%2C%20At%20Post%3A%20Savaki(Lo)%2C%20Tal-Deola%2C%20Dist-Nashik!5e0!3m2!1sen!2sin!4v1707568399102!5m2!1sen!2sin"
//                   allowFullScreen=""
//                   loading="lazy"
//                 />
//               </div>

//               {/* Dynamic Contact Details */}
//               <div className="grid gap-4 w-full">
//                 {contactDetails.map((detail, index) => (
//                   <motion.div
//                     key={index}
//                     initial={{ opacity: 0, scale: 0.8 }}
//                     animate={{ opacity: 1, scale: 1 }}
//                     transition={{ duration: 0.5, delay: index * 0.2 }}
//                   >
//                     <Card className="shadow-md flex items-center p-4">
//                       {detail.icon}
//                       <span>{detail.info}</span>
//                     </Card>
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>
//             <br />

//             {/* Call Us & Leave a Message */}
//             <motion.div
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8 }}
//               className="w-full bg-blue-800 flex flex-col gap-3 justify-center items-start text-xs md:flex-row md:justify-around md:items-center p-2 py-4 rounded-2xl text-transparent bg-clip-text"
//             >
//               <div className="flex space-x-4">
//                 <motion.div
//                   whileHover={{ scale: 1.1 }}
//                   className="text-blue-900 text-lg md:text-2xl border border-[#00afe9] rounded-full flex justify-center items-center p-4 cursor-pointer transition-all duration-300 hover:shadow-[0_0_10px] hover:shadow-blue-500 hover:text-blue-500"
//                 >
//                   <IoCallOutline />
//                 </motion.div>
//                 <div>
//                   <p className="text-blue-900 text-md md:text-lg">Call Us On</p>
//                   <p className="text-gray-700">9403455116 | 9403455280</p>
//                 </div>
//               </div>
//               <div className="flex space-x-4">
//                 <motion.div
//                   whileHover={{ scale: 1.1 }}
//                   className="text-blue-900 text-lg md:text-2xl border border-[#00afe9] rounded-full flex justify-center items-center p-4 cursor-pointer transition-all duration-300 hover:shadow-[0_0_10px] hover:shadow-blue-500 hover:text-blue-500"
//                 >
//                   <TfiEmail />
//                 </motion.div>
//                 <div>
//                   <p className="text-[#274584] text-md md:text-lg">
//                     Leave a message
//                   </p>
//                   <p className="text-gray-700">{navbarData?.caEmailid}</p>
//                 </div>
//               </div>
//             </motion.div>
//           </div>

//           {/* Contact Form */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.8 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.6 }}
//             className="w-full"
//           >
//             <Card className="shadow-md">
//               <Form onFinish={onFinish} layout="vertical">
//                 <Form.Item
//                   name="name"
//                   label="Name"
//                   rules={[
//                     { required: true, message: "Please enter your name!" },
//                   ]}
//                 >
//                   {" "}
//                   <Input placeholder="Enter your name" />{" "}
//                 </Form.Item>
//                 <Form.Item
//                   name="email"
//                   label="Email"
//                   rules={[
//                     {
//                       required: true,
//                       type: "email",
//                       message: "Please enter a valid email!",
//                     },
//                   ]}
//                 >
//                   {" "}
//                   <Input placeholder="Enter your email" />{" "}
//                 </Form.Item>
//                 <Form.Item
//                   name="message"
//                   label="Message"
//                   rules={[
//                     { required: true, message: "Please enter your message!" },
//                   ]}
//                 >
//                   {" "}
//                   <TextArea
//                     rows={4}
//                     placeholder="Write your message here..."
//                   />{" "}
//                 </Form.Item>
//                 <div className="flex justify-between">
//                   <Button type="primary" htmlType="submit">
//                     Submit
//                   </Button>
//                   <Button htmlType="reset" danger>
//                     Reset
//                   </Button>
//                 </div>
//               </Form>
//             </Card>
//           </motion.div>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default Contact;

import React from "react";
import { Input, Button, Form, Card } from "antd";
import { IoCallOutline } from "react-icons/io5";
import { TfiEmail } from "react-icons/tfi";
import {
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
} from "@ant-design/icons";
import { motion } from "framer-motion";

const { TextArea } = Input;

const Contact = () => {
  const onFinish = (values) => {
    console.log("Form Values:", values);
  };

  const factoryAddress =
    "Gat No. 211, At post: Savaki(Lo), Tal-Deola, Dist-Nashik.";
  const corporateAddress =
    "SUVIAM INFRA PRIVATE LIMITED is FLAT NO D-17, 5TH FLOOR, BHAGWANT APPT, NR KAMGAR NAGAR, ANANDWALLI SHIWAR , NASHIK, Maharashtra, India - 422007";

  const navbarData = { caEmailid: "info@suviaminfra.com" };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="bg-gradient-to-r from-blue-100 via-blue-200 to-blue-400 mt-30"
    >
      <div className="p-4 md:p-8 w-full">
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl text-blue-500 font-bold text-center mb-6"
        >
          Contact Us
        </motion.h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
          <div className="flex flex-col w-full">
            {/* Factory Address Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full flex flex-col lg:flex-row justify-center items-center gap-6"
            >
              <div className="w-full">
                <iframe
                  title="Factory Location"
                  className="w-full h-135 text-2xl rounded-md border border-gray-300 shadow-sm"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3795.3397927308296!2d73.9549263749955!3d20.76456478074188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddea3e79b15e27%3A0x30e792c6a7cbcb3e!2sGat%20No.%20211%2C%20At%20Post%3A%20Savaki(Lo)%2C%20Tal-Deola%2C%20Dist-Nashik!5e0!3m2!1sen!2sin!4v1707568399102!5m2!1sen!2sin"
                  allowFullScreen=""
                  loading="lazy"
                />
              </div>

              {/* Contact Info Cards */}
              <div className="flex flex-col gap-6 w-full">
                {/* Phone & Email */}
                <div className="grid gap-4 w-full">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Card className="shadow-md flex items-center p-4">
                      <PhoneOutlined className="text-blue-600 text-2xl mr-4" />
                      <a
                        href="tel:+919403455116"
                        className="text-blue-800 hover:underline"
                      >
                        +91 9403455116
                      </a>
                    </Card>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7 }}
                  >
                    <Card className="shadow-md flex items-center p-4">
                      <MailOutlined className="text-blue-600 text-2xl mr-4" />
                      <a
                        href="mailto:info@suviaminfra.com "
                        className="text-blue-800 hover:underline"
                      >
                        info@suviaminfra.com
                      </a>
                    </Card>
                  </motion.div>
                </div>

                {/* Factory Address */}
                <div className="w-full">
                  <h2 className="text-xl h-10 font-semibold text-white bg-blue-800 py-2 px-4 rounded-t-md shadow">
                    Factory Address
                  </h2>
                  <div className="grid gap-4 w-full bg-white rounded-b-md shadow-md">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Card className="shadow-md flex items-center p-4">
                        <EnvironmentOutlined className="text-blue-600 text-2xl mr-4" />
                        <a
                          href={`https://www.google.com/maps/search/?q=${encodeURIComponent(
                            factoryAddress
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-800 hover:underline"
                        >
                          {factoryAddress}
                        </a>
                      </Card>
                    </motion.div>
                  </div>
                </div>

                {/* Corporate Office */}
                <div className="w-full">
                  <h2 className="text-xl h-10 font-semibold text-white bg-blue-800 py-2 px-4 rounded-t-md shadow">
                    Corporate Office
                  </h2>
                  <div className="grid gap-3 w-full bg-white rounded-b-md shadow-md">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.7 }}
                    >
                      <Card className="shadow-md flex items-center p-4">
                        <EnvironmentOutlined className="text-blue-600 text-2xl mr-4" />
                        <a
                          href={`https://www.google.com/maps/search/?q=${encodeURIComponent(
                            corporateAddress
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-800 hover:underline"
                        >
                          {corporateAddress}
                        </a>
                      </Card>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Call Us Now */}
            <div className="p-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="w-full bg-blue-800 flex flex-col gap-3 justify-center items-start text-xs md:flex-row md:justify-around md:items-center p-2 py-4 rounded-2xl text-transparent bg-clip-text"
              >
                <div className="flex space-x-4">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="text-blue-900 text-lg md:text-2xl border border-[#00afe9] rounded-full flex justify-center items-center p-4 cursor-pointer transition-all duration-300 hover:shadow-[0_0_10px] hover:shadow-blue-500 hover:text-blue-500"
                  >
                    <IoCallOutline />
                  </motion.div>
                  <div>
                    <p className="text-blue-900 text-md md:text-lg">
                      Call Us On
                    </p>
                    <p className="text-gray-700">
                      <a href="tel:9403455116" className="hover:underline">
                        9403455116
                      </a>{" "}
                      |{" "}
                      <a href="tel:9403455280" className="hover:underline">
                        9403455280
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex space-x-4">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="text-blue-900 text-lg md:text-2xl border border-[#00afe9] rounded-full flex justify-center items-center p-4 cursor-pointer transition-all duration-300 hover:shadow-[0_0_10px] hover:shadow-blue-500 hover:text-blue-500"
                  >
                    <TfiEmail />
                  </motion.div>
                  <div>
                    <p className="text-[#274584] text-md md:text-lg">
                      Leave a message
                    </p>
                    <p className="text-gray-700">
                      <a
                        href={`mailto:${navbarData?.caEmailid}`}
                        className="hover:underline"
                      >
                        {navbarData?.caEmailid}
                      </a>
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="w-full"
          >
            <Card className="shadow-md h-[540px] p-0">
              <Form
                onFinish={(values) => {
                  // Format message with proper WhatsApp formatting
                  const whatsappMessage =
                    `*New Inquiry from Website*%0A%0A` +
                    `*Name:* ${values.name}%0A` +
                    `*Email:* ${values.email}%0A` +
                    `*Message:*%0A${values.message}%0A%0A` +
                    `_Sent via Website Contact Form_`;

                  // Open WhatsApp with pre-filled message
                  window.open(
                    `https://wa.me/919403455116?text=${whatsappMessage}`,
                    "_blank"
                  );
                }}
                layout="vertical"
                className="h-full flex flex-col justify-between px-4 py-6 gap-4"
              >
                <div className="flex flex-col gap-4">
                  <Form.Item
                    name="name"
                    label="Name"
                    rules={[
                      { required: true, message: "Please enter your name!" },
                      { min: 2, message: "Name must be at least 2 characters" },
                    ]}
                  >
                    <Input
                      placeholder="Enter your name"
                      className="focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                  </Form.Item>

                  <Form.Item
                    name="email"
                    label="Email"
                    rules={[
                      {
                        required: true,
                        type: "email",
                        message: "Please enter a valid email!",
                      },
                    ]}
                  >
                    <Input
                      placeholder="Enter your email"
                      className="focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                  </Form.Item>

                  <Form.Item
                    name="phone"
                    label="Phone Number"
                    rules={[
                      {
                        required: true,
                        message: "Please enter your phone number!",
                      },
                      {
                        pattern: /^[0-9]{10}$/,
                        message: "Please enter a 10-digit number",
                      },
                    ]}
                  >
                    <Input
                      placeholder="Enter your phone number"
                      className="focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                  </Form.Item>

                  <Form.Item
                    name="message"
                    label="Message"
                    rules={[
                      { required: true, message: "Please enter your message!" },
                      {
                        min: 10,
                        message: "Message must be at least 10 characters",
                      },
                    ]}
                  >
                    <TextArea
                      rows={4}
                      placeholder="Write your message here..."
                      className="focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      showCount
                      maxLength={500}
                    />
                  </Form.Item>
                </div>

                <div className="flex justify-between">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-6 rounded-lg shadow-md transition"
                  >
                    Send via WhatsApp
                  </motion.button>

                  <Button
                    htmlType="reset"
                    danger
                    className="hover:scale-[1.02] active:scale-[0.98] transition-transform"
                  >
                    Reset
                  </Button>
                </div>
              </Form>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
