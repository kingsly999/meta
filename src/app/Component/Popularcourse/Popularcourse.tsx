"use client";
import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRouter } from "next/navigation";
import { FaRedhat } from "react-icons/fa";
import { SiGooglecloud } from "react-icons/si";
import { toast } from "react-toastify";
import axiosPublic from "../Constant/Api";
import { basepath } from "@/app/common/constants";

interface partnerimg {
  img: string;
 id:number;
}
interface CardProps {
  image: string;
  video?: string;
  icon: string;
  title: string;
  content: string;
  highlight: string;
  listofpartner:partnerimg[];
  onClick: () => void;
  onHover: () => void;
  active: boolean;
  index: number;
}

const useMediaQuery = (query: string): boolean => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    setMatches(media.matches);
    const listener = () => setMatches(media.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [query]);

  return matches;
};



const cardsData = [
  {
    image: `${basepath}/images/DT.png`,
    video: `${basepath}/video/bg3.mp4`,
    icon: `${basepath}/course_icon/college.png`,
    title: "Academic Hub",
    highlight: "Academic Hub",
    listofpartner:[],
    content:
      "Elevate your tech and AI career with our cutting-edge Multi-platform Prompt Engineering Boot Camp program. Discover the limitless potential of prompt engineering and redefine your expertise in working with large language models.",
  },
  {
    image: `${basepath}/images/bgcourse2.jpg`,
    video: `${basepath}/video/bg3.mp4`,
    icon: `${basepath}/course_icon/school.png`,
    title: "Education/Student Hub",
    highlight: "Education/Student Hub",
    listofpartner:[],
    content:
      "The Google Associate Cloud Engineer (ACE) certification is a valuable credential that demonstrates your skills and knowledge in Google Cloud Platform (GCP). It is designed for individuals who have experience working with public clouds and on-premises solutions, and who are able to use the Google Cloud Console and the command-line interface to perform common platform-based tasks.",
  },
  {
    image: `${basepath}/images/inf.png`,
    video: `${basepath}/video/bg3.mp4`,
    icon: `${basepath}/course_icon/work.png`,
    title: "Corporate Hub",
    highlight: "Corporate Hub",
    listofpartner:[],
    content:
      "Cloud computing is one of the most transformative technologies of our time. It is revolutionizing the way businesses operate and is creating new opportunities for professionals in every field. If you are interested in a career in cloud computing, the best way to get started is by enrolling in a cloud computing program.",
  },
  {
    image: `${basepath}/images/cs.png`,
    video: `${basepath}/video/bg3.mp4`,
    icon: `${basepath}/course_icon/certificate.png`,
    title: "OEM Hub",
    highlight: "OEM Hub",
    listofpartner:[
      { img: `${basepath}/redhat.png`,id:2 },
      { img: `${basepath}/google_cloud.png`,id:3 },
      { img: `${basepath}/ibm.png`,id:5 },
      { img: `${basepath}/microsoft.png`,id:4 },

    ],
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
  listofpartner,
  content,
  onClick,
  onHover,
  active,
  index,
}: CardProps) => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const router=useRouter();



  return (
    <div
      className={`relative flex flex-col md:flex-row items-center justify-center bg-cover bg-center rounded-2xl p-2 transition-all duration-300 ease-in-out cursor-pointer overflow-hidden shadow-lg w-full ${
        active
          ? isMobile
            ? "h-[50%] w-[350px] justify-end gap-4 border-2 border-purple-500"
            : "md:w-[700px] h-[300px] justify-end gap-6 border-2 border-purple-500"
          : "w-[80px] md:w-[100px] sm:w-[400px] h-[100px] md:h-[300px] sm:h-[10px] gap-2 justify-start"
      }`}
      style={{ backgroundImage: active ? "none" : `url(${image})` }}
      onClick={onClick}
    >
      {active && video && (
        <div>
          <video
            className="absolute top-0 left-0 w-full h-full object-cover opacity-40 z-10"
            src={video}
            autoPlay
            loop
            muted
            playsInline
          />
        </div>
      )}
      <div className="absolute top-0 left-0 w-full h-full bg-black opacity-30"></div>
      <div className="relative z-10 flex flex-col items-start justify-around w-full h-full p-4">
        {!active && (
          <div className="flex justify-center items-center mb-4">
            <div className="bg-white p-2 rounded-2xl">
              <img src={icon} alt="Icon" className="w-8 sm:w-10 h-8 sm:h-10" />
            </div>
          </div>
        )}

        {active && (
          <>
            <div className="flex items-center space-x-2">
              <div className="bg-white p-2 rounded-2xl">
                <img src={icon} alt="Icon" className="w-8 sm:w-10 h-8 sm:h-10" />
              </div>
              <h3 className="text-white font-bold text-lg sm:text-xl md:text-2xl">
              <span  className="text-[#ACFCE8]">
                      {title}
                    </span>
              </h3>
            </div>
            <p className="text-white text-sm sm:text-base p-2 text-justify">
              {content}
            </p>
            <div className="flex gap-10  items-center">

           
            <button
              type="button"
              className="flex items-center gap-2 px-4 py-2 bg-white rounded-full text-lg font-medium shadow hover:bg-emerald-500 hover:text-white transition-all"
              onClick={() => router.push(`/Courses?HUB=${index+1}`)}
              >
              Explore Now
            </button>
            {listofpartner?.length>0?

            listofpartner.map((img,index)=>(
              < div key={index} onClick={() =>router.push(`/Courses?filter=${img.id}`)} >
              {img.img==`${basepath}/redhat.png`?
              <FaRedhat style={{fill:"red",fontSize:"40px"}} className="hover:scale-125"/>:
              img.img==`${basepath}/microsoft.png`?
              <img src={img.img} className="h-8 hover:scale-125"/>:
              <img src={img.img} className="h-14 hover:scale-125"/>}

  </div>
            ))
           
:null}

            </div>
          </>
        )}
      </div>
    </div>
  );
};

const Popular_courses = () => {
  const [activeCard, setActiveCard] = useState(0);
  const container = useRef<HTMLDivElement | null>(null);
  const isMobile = useMediaQuery("(max-width: 768px)");
const [carddata,setcarddata]=useState([])
  useEffect(()=>{

    const fetchacademics=async()=>{
          try{

          const result = await axiosPublic.get("/lms/academics");
          setcarddata(result.data.academics)
                        toast.success(result.data.message)
    

        } catch (error: any) {
          console.log(error);
          
       
          toast.error(error.response.data.error);
    
      }
    }
    fetchacademics();
  },[])

  const { scrollYProgress } = useScroll({
    target: container,
    offset: isMobile ? ["start start", "end end"] : ["start center", "end start"],
  });

  const scrollnum = useTransform(
    scrollYProgress,
    isMobile ? [0.1, 0.3, 0.5, 0.7] : [0.2, 0.4, 0.6, 0.8],
    [0, 1, 2, 3]
  );



  const handleCardClick = (index: number) => {
    setActiveCard(index);
  };

  return (
    <div className={`w-full  relative`} ref={container}>
      <div className="flex flex-col w-full sticky top-20">
        <h1 className="text-white text-center text-3xl sm:text-4xl font-bold mb-8">
          POPULAR COURSES
        </h1>
        <div
          className={`flex ${isMobile ? "flex-col gap-8" : "flex-row gap-4"} justify-center px-4`}
        >
          {cardsData.map((card, index) => (
            <Card
              key={index}
              {...card}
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
