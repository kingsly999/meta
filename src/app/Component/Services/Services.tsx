"use client";
import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
export default function Services() {
  const container = useRef<HTMLDivElement | null>(null);
  const [imagevalue, setimagevalue] = useState(1);

  const [key, setKey] = useState(0);

  useEffect(() => {
    setKey((prev) => prev + 1);
  }, [imagevalue]);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  const opacity1 = useTransform(scrollYProgress, [0, 0.33], [1, 0]);
  const opacity2 = useTransform(scrollYProgress, [0.33, 0.66, 0.67], [0, 1, 0]);
  const opacity3 = useTransform(scrollYProgress, [0.66, 1], [0, 1]);
  const content = useTransform(scrollYProgress, [0, 0.43, 0.76], [1, 2, 3]);

  const xFirst = useTransform(scrollYProgress, [0.33, 0.5], [100, 0]);

  const text = useTransform(
    scrollYProgress,
    [0, 0.33, 0.66],
    ["ailearning", "customize learning", "1-1 training"]
  );
  content.onChange((value) => {
    setimagevalue(Math.round(value));
  });
  return (
    <div className="h-[300vh] relative" ref={container}>
      <div className="p-10 sticky h-screen top-10 ">
        <h1 className="w-full text-white text-center text-4xl font-bold">
          SERVICES
        </h1>

        <div className="flex flex-row  justify-center items-center h-full ">
          <div className="basis-5/12 flex justify-center ">
            {imagevalue == 1 ? (
              <motion.div
                key={key}
                initial={{ scale: 0.5 }}
                whileInView={{ scale: 1 }}
                transition={{ type: "spring" }}
                style={{
                  position: "relative",
                  width: "300px", // Adjust size as needed
                  height: "300px",
                  background: "#4c90ff", // Main circle background color
                  borderRadius: "50%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  boxShadow: "0 0 0 10px #ffffff, 0 0 0 10px #3b82f6", // White and blue border effect
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "260px", // Inner circle size
                    height: "260px",
                    background: "#ffffff",
                    borderRadius: "50%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexDirection: "column",
                    boxShadow: "inset 0 0 5px rgba(0, 0, 0, 0.2)", // Optional inner shadow
                  }}
                >
                  <motion.img
                    key={key}
                    initial={{ scale: 0.5 }}
                    whileInView={{ scale: 1 }}
                    transition={{ type: "spring" }}
                    src="./ailearning.jpg"
                    className="border h-full  "
                    style={{ clipPath: " circle(36% at 50% 50%)" }}
                  />
                </div>
                <div className=" bg-[#4c90ff] absolute rounded-[50%] p-5 -top-10 -left-10 z-10">
                  <motion.img
                    key={key}
                    initial={{ scale: 0.5 }}
                    whileInView={{ scale: 1 }}
                    transition={{ type: "spring" }}
                    src="./ai-brain.png"
                    className="h-24  "
                  />
                </div>
              </motion.div>
            ) : imagevalue == 2 ? (
              <motion.div
                key={key}
                initial={{ scale: 0.5 }}
                whileInView={{ scale: 1 }}
                transition={{ type: "spring" }}
                style={{
                  position: "relative",
                  width: "300px", // Adjust size as needed
                  height: "300px",
                  background: "#59b165", // Main circle background color
                  borderRadius: "50%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  boxShadow: "0 0 0 10px #ffffff, 0 0 0 10px #59b165", // White and blue border effect
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "260px", // Inner circle size
                    height: "260px",
                    background: "#ffffff",
                    borderRadius: "50%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexDirection: "column",
                    boxShadow: "inset 0 0 10px rgba(0, 0, 0, 0.2)", // Optional inner shadow
                  }}
                >
                  <motion.img
                    key={key}
                    initial={{ scale: 0.5 }}
                    whileInView={{ scale: 1 }}
                    transition={{ type: "spring" }}
                    src="./customize1.png"
                    className="border h-full object-cover"
                    style={{ clipPath: " circle(40% at 50% 50%)" }}
                  />
                </div>
                <div className=" bg-[#59b165] absolute rounded-[50%] p-5 -top-10 -left-10 z-10">
                  <motion.img
                    key={key}
                    initial={{ scale: 0.5 }}
                    whileInView={{ scale: 1 }}
                    transition={{ type: "spring" }}
                    src="./creativity.png"
                    className="h-24  "
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={key}
                initial={{ scale: 0.5 }}
                whileInView={{ scale: 1 }}
                transition={{ type: "spring" }}
                style={{
                  position: "relative",
                  width: "300px", // Adjust size as needed
                  height: "300px",
                  background: "#9725ff", // Main circle background color
                  borderRadius: "50%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  boxShadow: "0 0 0 10px #ffffff, 0 0 0 10px #711cbf", // White and blue border effect
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "260px", // Inner circle size
                    height: "260px",
                    background: "#ffffff",
                    borderRadius: "50%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexDirection: "column",
                    boxShadow: "inset 0 0 10px rgba(0, 0, 0, 0.2)", // Optional inner shadow
                  }}
                >
                  <motion.img
                    key={key}
                    initial={{ scale: 0.5 }}
                    whileInView={{ scale: 1 }}
                    transition={{ type: "spring" }}
                    src="./1to1.jpg"
                    className="border h-full object-fill"
                    style={{ clipPath: " circle(40% at 50% 50%)" }}
                  />
                </div>
                <div className=" bg-[#9725ff] absolute rounded-[50%] p-5 -top-10 -left-10 z-10">
                  <motion.img
                    key={key}
                    initial={{ scale: 0.5 }}
                    whileInView={{ scale: 1 }}
                    transition={{ type: "spring" }}
                    src="./learning.png"
                    className="h-24  "
                  />
                </div>
              </motion.div>
            )}
          </div>
          <div className="basis-6/12  text-white flex flex-col items-start justify-start">
            {imagevalue == 1 ? (
              <motion.div
                key={key}
                initial={{ scale: 0.5 }}
                whileInView={{ scale: 1 }}
                transition={{ type: "spring" }}
                className=" w-[100%] top-[200px] bg-white text-black p-5 rounded-xl "
              >
                <motion.h1
                  className="text-[#4c90ff] text-start w-[90%] py-5 top-0  font-bold text-3xl"
                  style={{ opacity: 1 }}
                >
                  AI Learning
                </motion.h1>

                <h1  className="text-justify">
                  AI Learning refers to the process of acquiring knowledge and
                  skills related to artificial intelligence (AI). It encompasses
                  understanding key concepts such as machine learning, neural
                  networks, natural language processing, and computer vision.
                </h1>
                <button
                  className="text-white bg-gradient-to-r from-blue-500 mt-3 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-2"
                  type="button"
                >
                  Know More
                </button>
              </motion.div>
            ) : imagevalue == 2 ? (
              <motion.div
                key={key}
                initial={{ scale: 0.5 }}
                whileInView={{ scale: 1 }}
                transition={{ type: "spring" }}
                className=" w-[100%] top-[200px]  bg-white text-black p-5 rounded-xl "
              >
                <motion.h1
                  className="text-[#59b165] text-start w-[90%] py-5  font-bold text-3xl"
                  style={{ opacity: 1 }}
                >
                  Customize Learning
                </motion.h1>
                <h1 className="text-justify">
                  Discover a personalized and interactive way to learn with our
                  platform. Whether you're advancing your career, diving into a
                  new hobby, or brushing up on your skills, our tailored
                  resources and tools ensure a seamless and engaging learning
                  experience. Start building your knowledge today!
                </h1>
                <button
                  className="text-white bg-gradient-to-r from-emerald-500 mt-3 via-emerald-600 to-emerald-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-emerald-300 dark:focus:ring-emerald-800 shadow-lg shadow-emerald-500/50 dark:shadow-lg dark:shadow-emerald-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-2"
                  type="button"
                >
                  Know More
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={key}
                initial={{ scale: 0.5 }}
                whileInView={{ scale: 1 }}
                transition={{ type: "spring" }}
                className="  w-[100%] top-[200px]  bg-white text-black p-5 rounded-xl "
              >
                <motion.h1
                  className="text-[#9725ff] text-start w-[90%] py-5  font-bold text-3xl"
                  style={{ opacity: 1 }}
                >
                  1 to 1 Training
                </motion.h1>

                <h1 className="text-justify">
                  Unlock your full potential with dedicated 1-to-1 training
                  tailored to your unique goals and pace. Work closely with
                  expert instructors who provide personalized guidance, hands-on
                  support, and focused feedback to help you achieve measurable
                  results. Your success starts here!
                </h1>
                <button
                  className="text-white bg-gradient-to-r from-purple-500 mt-3 via-purple-600 to-purple-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-purple-300 dark:focus:ring-purple-800 shadow-lg shadow-purple-500/50 dark:shadow-lg dark:shadow-purple-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-2"
                  type="button"
                >
                  Know More
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
