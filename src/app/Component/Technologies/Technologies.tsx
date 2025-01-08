'use client'
import { useEffect, useState,useRef  } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import WhyUs from "../Why-us/Why-us";
const Technologies = () => {
    const container = useRef<HTMLDivElement | null>(null);
    const { scrollYProgress } = useScroll({
      target: container,
      offset: ["start start", "end end"],
    });
  const height = useTransform(scrollYProgress, [0.1, 0.3], ["0vh", "100vh"]);
  const opacity = useTransform(scrollYProgress, [0.1, 0.23], [0, 1]);
      const clip = useTransform(
        scrollYProgress,
        [0.03, 0.2, 0.5],
        ["circle(1% at 50% 50%)", "circle(1% at 50% 50%)", "circle(80% at 50% 50%)"]
      );
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isRotating, setIsRotating] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
 
  const logos = [
    "/Techimages/ai.png",
    "/Techimages/azure.png",
    "/Techimages/azureinfrastructure.png",
    "/Techimages/cloud-computing.png",
    "/Techimages/infrastructure.png",
    "/Techimages/management.png",
    "/Techimages/security.png",
    "/Techimages/server.png",
  ];
 
  const data = [
    {
      title: "Cloud",
      avatarSrc: "/user/ps1.jpeg",
      description:
        "Elevate your tech and AI career with our cutting-edge Multi-platform Prompt Engineering Boot Camp program. Discover the limitless potential of prompt engineering and redefine your expertise in working with large language models.",
      highlight: "bootcamp",
    },
    {
      title: "AI",
      avatarSrc: "/user/ps1.jpeg",
      description:
        "The Google Associate Cloud Engineer (ACE) certification is a valuable credential that demonstrates your skills and knowledge in Google Cloud Platform (GCP). It is designed for individuals who have experience working with public clouds and on-premises solutions, and who are able to use the Google Cloud Console and the command-line interface to perform common platform-based tasks.",
      highlight: "cloud",
    },
    {
      title: "Azure",
      avatarSrc: "/user/ps1.jpeg",
      description:
        "Cloud computing is one of the mostg program will teach you the skills and knowledge you need to be successful in this exciting field.",
      highlight: "cloud",
    },
    {
      title: "Azure Infrastructure",
      avatarSrc: "/user/ps1.jpeg",
      description:
        "Tableau Desktop is a powerful data visualization software that helps you create interactive dashboards and reports. It is a popular tool for business intelligence (BI) and data analytics professionals, and the demand for Tableau-skilled professionals is growing rapidly.",
      highlight: "desktop",
    },
    {
      title: "Cloud-Computing",
      avatarSrc: "/user/ps1.jpeg",
      description:
        "Elevate your tech and AI career with our cutting-edge Multi-platform Prompt Engineering Boot Camp program. Discover the limitless potential of prompt engineering and redefine your expertise in working with large language models.",
      highlight: "bootcamp",
    },
    {
      title: "Infrastructure",
      avatarSrc: "/user/ps1.jpeg",
      description:
        "The Google Associate Cloud Engineer (ACE) certification is a valuable credential that demonstrates your skills and knowledge in Google Cloud Platform (GCP). It is designed for individuals who have experience working with public clouds and on-premises solutions, and who are able to use the Google Cloud Console and the command-line interface to perform common platform-based tasks.",
      highlight: "cloud",
    },
    {
      title: "Business Automation",
      avatarSrc: "/user/ps1.jpeg",
      description:
        "Cloud computing is one of the mostg program will teach you the skills and knowledge you need to be successful in this exciting field.",
      highlight: "cloud",
    },
    {
      title: "Security",
      avatarSrc: "/user/ps1.jpeg",
      description:
        "Tableau Desktop is a powerful data visualization software that helps you create interactive dashboards and reports. It is a popular tool for business intelligence (BI) and data analytics professionals, and the demand for Tableau-skilled professionals is growing rapidly.",
      highlight: "desktop",
    },
  ];
 
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsRotating(true);
    }, 2000);
 
    return () => clearTimeout(timer);
  }, []);
 
  useEffect(() => {
    let interval: NodeJS.Timeout;
   
    if (isRotating && !isPaused) {
      interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % logos.length);
      }, 2000);
    }
 
    return () => clearInterval(interval);
  }, [isRotating, isPaused, logos.length]);
 
  const ReadMoreButton = () => (
    <button
      type="submit"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="flex justify-center gap-2 items-center ml-2 shadow-xl text-lg bg-purple-400 backdrop-blur-md lg:font-normal isolation-auto  before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-emerald-500 hover:text-gray-50 before:-z-10 before:aspect-square before:hover:scale-150 before:hover:duration-700 relative z-10 px-1 py-0.5 overflow-hidden  rounded-full group"
    >
      Read More
      <svg
        className="w-8 h-8 justify-end group-hover:rotate-90 bg-gray-50 text-gray-50 ease-linear duration-300 rounded-full border border-gray-700 group-hover:border-none p-2 rotate-45"
        viewBox="0 0 16 19"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M7 18C7 18.5523 7.44772 19 8 19C8.55228 19 9 18.5523 9 18H7ZM8.70711 0.292893C8.31658 -0.0976311 7.68342 -0.0976311 7.29289 0.292893L0.928932 6.65685C0.538408 7.04738 0.538408 7.68054 0.928932 8.07107C1.31946 8.46159 1.95262 8.46159 2.34315 8.07107L8 2.41421L13.6569 8.07107C14.0474 8.46159 14.6805 8.46159 15.0711 8.07107C15.4616 7.68054 15.4616 7.04738 15.0711 6.65685L8.70711 0.292893ZM9 18L9 1H7L7 18H9Z"
          className="fill-gray-800 group-hover:fill-gray-800"
        ></path>
      </svg>
    </button>
  );
 
  const InfoCard = ({ title, description }: { title: string; description: string }) => (
<<<<<<< HEAD
    <div 
=======
    <div
>>>>>>> 1bb2cc53dc99703ac103f36a3b084943bfba09f6
      className="bg-gradient-to-bl from-gray-800 to-black opacity-100 rounded-lg space-y-2 p-2 w-80 mt-8 "
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <h2 className="text-2xl font-bold text-white ml-3">{title}</h2>
      <p className="text-base text-white opacity-80 m-3 line-clamp-3 text-justify ">{description}</p>
      <div className="w-full flex justify-start">
        <ReadMoreButton />
      </div>
    </div>
  );
 
  return (
    <div className=" w-full  h-[300vh]  relative" ref={container}>
        <div className="sticky top-0  flex items-center justify-center min-h-screen bg-black  overflow-hidden">
      <div className="absolute w-[8rem] h-[8rem] bg-white rounded-full shadow-md flex items-center justify-center z-30">
        <h1 className="text-lg font-semibold text-gray-800">Technologies</h1>
      </div>
      <div className="absolute inset-0 flex items-center justify-center  ">
        {logos.map((logo, idx) => {
          const angle = ((idx - currentIndex + logos.length) % logos.length) * (360 / logos.length);
          const x = Math.cos((angle * Math.PI) / 180) * 150;
          const y = Math.sin((angle * Math.PI) / 180) * 150;
          const isEvenPosition = ((idx - currentIndex + logos.length) % logos.length) % 2 === 0;
          const bgColorClass = isEvenPosition ? "bg-white" : "bg-purple-400";
 
          return (
            <div
              key={`logo-${idx}`}
              className={`absolute w-16 h-16 ${bgColorClass} rounded-full shadow-lg flex items-center justify-center border-2 border-gray-200 transition-transform duration-1000 ease-in-out cursor-pointer hover:scale-110`}
              style={{
                transform: `translate(${x}px, ${y}px)`,
              }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <img src={logo} alt={`Logo ${idx + 1}`} className="w-12 h-12 object-contain" />
            </div>
          );
        })}
      </div>
 
      <div className="absolute inset-0 flex flex-col justify-between py-10">
        <div className="flex justify-center items-center gap-72">
          <div className="flex items-center gap-4 ">
            <InfoCard
              title={data[(currentIndex + 6) % data.length].title}
              description={data[(currentIndex + 6) % data.length].description}
            />
            <img src="/arrow/Arrow_Left.png" alt="left arrow" className="w-24 h-24 object-contain" />
          </div>
          <div className="flex items-center gap-4">
            <img src="/arrow/Arrow_Right.png" alt="right arrow" className="w-24 h-24 object-contain" />
            <InfoCard
              title={data[currentIndex].title}
              description={data[currentIndex].description}
            />
          </div>
        </div>
<<<<<<< HEAD

=======
 
>>>>>>> 1bb2cc53dc99703ac103f36a3b084943bfba09f6
        <div className="flex justify-center items-center gap-72">
          <div className="flex items-center gap-4">
            <InfoCard
              title={data[(currentIndex + 4) % data.length].title}
              description={data[(currentIndex + 4) % data.length].description}
            />
            <img src="/arrow/Arrow_D_Left.png" alt="down left arrow" className="w-24 h-24 object-contain" />
          </div>
          <div className="flex items-center gap-4">
            <img src="/arrow/Arrow_D_Right.png" alt="down right arrow" className="w-24 h-24 object-contain" />
            <InfoCard
              title={data[(currentIndex + 2) % data.length].title}
              description={data[(currentIndex + 2) % data.length].description}
            />
          </div>
        </div>
      </div>
      <motion.div
                   className="z-40 text-black font-bold text-xl w-full bg-white   flex justify-center items-center absolute"
                   style={{ height: height, opacity, clipPath: clip }}
                 >
                   {/* <main className="flex flex-col justify-center items-center gap-14 mt-24 w-full ">
                     <motion.h1 className="text-black text-4xl font-bold ">
                       WHY US
                     </motion.h1>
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
                                 <img
                                   alt={e.desc}
                                   className="h-14 w-auto"
                                   src={e.image}
                                 />
                               </div>
                             </motion.div>
                             <motion.div>
                               <div className="text-4xl font-bold text-center text-black">
                                 <CountUp enableScrollSpy end={e.title} />{" "}
                                 <span>+</span>
                               </div>
     
                               <p className="text-lg text-black font-medium text-center mb-10">
                                 {e.desc}
                               </p>
                             </motion.div>
                           </motion.div>
                         );
                       })}
                     </section>
                   </main> */}
     
                   <WhyUs/>
                 </motion.div>
    </div>
 
    </div>
 
  );
};
 
export default Technologies;
 