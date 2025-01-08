'use client'
import React, { useRef } from "react";
import {
    motion,
    useScroll,
    useTransform
  } from "framer-motion";
import CountUp from "react-countup";
const Why_us = () => {
    const container = useRef<HTMLDivElement | null>(null);

    const items = [
        {
          image: "/mentor.png",
          title: 20,
          desc: "Mentors",
        },
        {
          image: "/year.png",
          title: 25,
          desc: "Years",
        },
        {
          image: "/book.png",
    
          title: 50000,
          desc: "Courses",
        },
        {
          image: "/students.png",
          title: 15000,
          desc: "Students",
        },
      ];
      const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start start", "end end"],
      });
      const opacity1 = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);

  return (
    <div className="w-full">
      <main className="flex flex-col justify-center items-center gap-14 mt-24 w-full ">
        <motion.h1 className="text-black text-4xl font-bold ">WHY US</motion.h1>
        <section className=" w-full  lg:px-14  grid grid-cols-2 lg:grid-cols-4 gap-2  items-start justify-around">
          {items.map((e, index) => {
            return (
              <motion.div
                key={e.title}
                className="flex flex-col justify-around w-full items-center"
                style={{ opacity: opacity1 }}
              >
                <motion.div>
                  <div className="w-32 h-32 mb-3 rounded-full bg-gray-300 flex items-center justify-center">
                    <img alt={e.desc} className="h-14 w-auto" src={e.image} />
                  </div>
                </motion.div>
                <motion.div>
                  <div className="text-4xl font-bold text-center text-black">
                    <CountUp enableScrollSpy end={e.title} /> <span>+</span>
                  </div>

                  <p className="text-lg text-black font-medium text-center mb-10">
                    {e.desc}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </section>
      </main>
    </div>
  );
};

export default Why_us;
