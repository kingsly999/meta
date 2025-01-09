"use client"
import { useEffect, useState,useRef  } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
interface CardProps {
  image: string;
  video?: string;
  icon: string;
  title: string;
  content: string;
  highlight: string;
  onClick: () => void;
  onHover:()=>void;
  active: boolean;
  index: number;
}


const cardsData = [
  {
    image: "/images/DT.png",
    video: "/videos/bg.mp4",
    icon: "/course_icon/college.png",
    title: "College",
    highlight: "college",
    content:
      "Elevate your tech and AI career with our cutting-edge Multi-platform Prompt Engineering Boot Camp program. Discover the limitless potential of prompt engineering and redefine your expertise in working with large language models.",
  },
  {
    image: "/images/bgcourse2.jpg",
    video: "/videos/bg.mp4",
    icon: "/course_icon/school.png",
    title: "School",
    highlight: "school",
    content:
      "The Google Associate Cloud Engineer (ACE) certification is a valuable credential that demonstrates your skills and knowledge in Google Cloud Platform (GCP). It is designed for individuals who have experience working with public clouds and on-premises solutions, and who are able to use the Google Cloud Console and the command-line interface to perform common platform-based tasks.",
  },
  {
    image: "/images/inf.png",
    video: "/videos/bg.mp4",
    icon: "/course_icon/work.png",
    title: "Work",
    highlight: "work",
    content:
      "Cloud computing is one of the most transformative technologies of our time. It is revolutionizing the way businesses operate and is creating new opportunities for professionals in every field. If you are interested in a career in cloud computing, the best way to get started is by enrolling in a cloud computing program. A cloud computing program will teach you the skills and knowledge you need to be successful in this exciting field.",
  },
  {
    image: "/images/cs.png",
    video: "/videos/bg.mp4",
    icon: "/course_icon/certificate.png",
    title: "Google Cloud Certification",
    highlight: "cloud",
    content:
      "Tableau Desktop is a powerful data visualization software that helps you create interactive dashboards and reports. It is a popular tool for business intelligence (BI) and data analytics professionals, and the demand for Tableau-skilled professionals is growing rapidly.",
  },

];
const Card = ({
    image,
    video,
    icon,
    title,
    highlight,
    content,
    onClick,
    onHover,
    active,
    index,
  }: CardProps) => {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-cover bg-center rounded-2xl p-2 transition-all duration-300 ease-in-out cursor-pointer overflow-hidden shadow-lg ${
          active
            ? "sm:w-[90%] md:w-[700px] h-[300px] justify-end gap-6 border-2 border-purple-500"
            : "w-[80px] sm:w-[100px] h-[250px] sm:h-[300px] gap-2"
        }`}
        style={{ backgroundImage: active ? "none" : `url(${image})` }}
        onClick={onClick}
      >
        {active && video && (
          <div className="">
            <video
              className="absolute top-0 left-0 w-full h-full object-cover z-10"
              src={'/video/bg3.mp4'}
              autoPlay
              loop
              muted
              playsInline
            >
              Your browser does not support the video tag.
            </video>
          </div>
        )}
        <div className="absolute top-0 left-0 w-full h-full bg-black opacity-30"></div>
        <div className="relative z-10 flex flex-col items-start justify-end w-full h-full">
          {!active && (
            <div className="w-16 sm:w-20 flex justify-center items-center mb-4 ">
              <div className="bg-white p-2 rounded-2xl">
              <img src={cardsData[index].icon} alt="Icon" className="w-8 sm:w-10 h-8 sm:h-10" />
              </div>
            </div>
          )}
 
          {active && (
            <>
              <div className="text-white space-x-2 flex ml-4">
                <div className="bg-white p-2 rounded-2xl">
                <img src={cardsData[index].icon} alt="Icon" className="w-8 sm:w-10 h-8 sm:h-10" />

                </div>
 
                <h3 className="text-white font-bold text-lg sm:text-xl md:text-2xl flex space-x-1 mt-2">
                  {title.split(" ").map((word, i) =>
                    word.toLowerCase() === highlight ? (
                      <span key={i} className="text-blue-400">
                        {word}
                      </span>
                    ) : (
                      <span key={i}>{word}</span>
                    )
                  )}
                </h3>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-white p-2 sm:p-4 text-justify">
                {content}
              </p>
            </>
          )}
        </div>
      </div>
    );
  };
 
  const Popular_courses = () => {
    const [activeCard, setActiveCard] = useState(0);
    const container = useRef<HTMLDivElement | null>(null);
    const { scrollYProgress } = useScroll({
      target: container,
      offset: ["start start", "end end"],
    });
     
    const scrollnum = useTransform(scrollYProgress, [0.2, 0.4,0.6,0.8], [0, 1,2,3]);

    useEffect(()=>{
      scrollnum.onChange((value) => {
        setActiveCard(Math.round(value)); // Round to the nearest integer to match card indices
      });
  

    },[scrollnum])
    const handleCardClick = (index: number) => {
      setActiveCard(index);
    };
 
    return (
      <div className=" w-full  h-[400vh]  relative" ref={container}>
    <div className="flex flex-col w-full sticky top-14 ">
            <h1 className="text-white text-center text-4xl font-bold">POPULAR COURSES</h1>
      <div className="flex flex-row justify-center w-full items-center gap-4 md:gap-6 lg:gap-8 pt-16 sm:pt-24 pb-8 mx-auto px-4 sm:px-6">
        {cardsData.map((card, index) => (
          <Card
            key={index}
            image={card.image}
            video={card.video}
            icon={card.icon}
            title={card.title}
            highlight={card.highlight}
            content={card.content}
            onClick={() => handleCardClick(index)}
            onHover={() => handleCardClick(index)}
            active={activeCard === index}
            index={index}
          />
        ))}
      </div>
      </div>
      </div>
    

    );
  };
 
  export default Popular_courses;